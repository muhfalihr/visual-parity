// Small Chrome DevTools Protocol driver for the QA of the replicas: opens a page in headless Edge
// (or Chrome), runs scripts, clicks, types and takes screenshots. It needs no npm dependency; the
// browser is the one installed on the machine (override with BROWSER_PATH).
//
//   import { openPage } from "./cdp.mjs";
//   const page = await openPage("http://localhost:4173/#/app-shell-1", { width: 1440, height: 900 });
//   await page.click('[aria-label="Workspace options"]');
//   await page.screenshot("qa/menu.png");
//   await page.close();
//
// Each page uses a throwaway browser profile, so localStorage and cookies never leak between runs.
// Close the page when done; a script that ends without closing it takes its browser down with it.
import { spawn } from "node:child_process";
import { createServer } from "node:net";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const CANDIDATES = [
  process.env.BROWSER_PATH,
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "C:/Program Files/Microsoft/Edge/Application/msedge.exe",
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Google/Chrome/Application/chrome.exe",
].filter(Boolean);

const findBrowser = () => CANDIDATES.find((file) => fs.existsSync(file));
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

/** The keys `page.key` names instead of typing: the key the page sees, its Windows virtual key
 * code, and the editing commands it carries. */
const NAMED_KEYS = {
  Enter: ["Enter", 13, []],
  Tab: ["Tab", 9, []],
  Space: [" ", 32, []],
  Escape: ["Escape", 27, []],
  Backspace: ["Backspace", 8, ["deleteBackward"]],
  Delete: ["Delete", 46, ["deleteForward"]],
  Home: ["Home", 36, []],
  End: ["End", 35, []],
  PageUp: ["PageUp", 33, []],
  PageDown: ["PageDown", 34, []],
  ArrowLeft: ["ArrowLeft", 37, []],
  ArrowUp: ["ArrowUp", 38, []],
  ArrowRight: ["ArrowRight", 39, []],
  ArrowDown: ["ArrowDown", 40, []],
};

/** The debugging socket of a target as this script reaches it: a browser attached to may name
 * another address in its answer than the one it was reached through. */
const socketUrl = (target, endpoint) => {
  const url = new URL(target.webSocketDebuggerUrl);
  const origin = new URL(endpoint);
  url.host = origin.host;
  url.protocol = origin.protocol === "https:" ? "wss:" : "ws:";
  return url.href;
};

/** A TCP port that was free a moment ago, for the browser's debugging endpoint. */
const freePort = () =>
  new Promise((resolve, reject) => {
    const server = createServer();
    server.once("error", reject);
    server.listen(0, "127.0.0.1", () => {
      const { port } = server.address();
      server.close(() => resolve(port));
    });
  });

/** Removes a folder, retrying while a scanner or the browser still holds a file open. */
async function remove(folder) {
  for (let attempt = 0; attempt < 20; attempt++) {
    try {
      fs.rmSync(folder, { recursive: true, force: true });
      return;
    } catch (error) {
      if (!["EPERM", "EBUSY", "ENOTEMPTY", "EACCES"].includes(error.code)) throw error;
      await sleep(250 * (attempt + 1));
    }
  }
}

/** One message channel of the protocol: sends commands and dispatches events. */
class Session {
  constructor(socket) {
    this.socket = socket;
    this.next = 0;
    this.pending = new Map();
    this.listeners = new Map();
    socket.addEventListener("message", (event) => {
      const message = JSON.parse(event.data);
      if (message.id) {
        const waiter = this.pending.get(message.id);
        this.pending.delete(message.id);
        if (message.error) waiter.reject(new Error(`${message.error.message} (${message.error.code})`));
        else waiter.resolve(message.result);
        return;
      }
      for (const listener of this.listeners.get(message.method) ?? []) listener(message.params);
    });
  }

  send(method, params = {}) {
    const id = ++this.next;
    return new Promise((resolve, reject) => {
      this.pending.set(id, { resolve, reject });
      this.socket.send(JSON.stringify({ id, method, params }));
    });
  }

  /** Resolves once `method` fires; `predicate` can reject events that are not the one wanted. */
  once(method, predicate = () => true) {
    return new Promise((resolve) => {
      const listeners = this.listeners.get(method) ?? [];
      const listener = (params) => {
        if (!predicate(params)) return;
        listeners.splice(listeners.indexOf(listener), 1);
        resolve(params);
      };
      listeners.push(listener);
      this.listeners.set(method, listeners);
    });
  }
}

/**
 * Opens `url` in a new headless browser and returns the page. Options: width, height, scale,
 * mobile (touch emulation and the mobile viewport meta), wait (ms of settling time before the
 * first screenshot is allowed).
 *
 * With VP_HEADED=1 the browser shows its window, to watch a script drive it. With CDP_URL (the
 * debugging address of a browser that is already running, as http://127.0.0.1:9222) no browser is
 * started: the page is opened in that one, which keeps running afterwards. That browser may render
 * text with another rasteriser (a Linux browser reached through a forwarded port, for instance).
 */
export async function openPage(url, { width = 1440, height = 900, scale = 1, mobile = false, wait = 400 } = {}) {
  const attach = process.env.CDP_URL?.replace(/\/$/, "");
  const browser = findBrowser();
  if (!browser && !attach) throw new Error("No Edge or Chrome found. Set BROWSER_PATH to the browser executable.");

  const profile = attach ? null : fs.mkdtempSync(path.join(os.tmpdir(), "vp-cdp-"));
  const port = attach ? null : await freePort();
  // Edge may hand the command over to a second process and exit at once, so the browser is not
  // waited on through this child but through its debugging endpoint; it is closed over the protocol.
  const child = attach
    ? { kill() {}, on() {} }
    : spawn(
        browser,
        [
          ...(process.env.VP_HEADED ? [] : ["--headless=new"]),
          "--disable-gpu",
          "--hide-scrollbars",
          "--no-first-run",
          "--disable-extensions",
          `--remote-debugging-port=${port}`,
          `--user-data-dir=${profile}`,
          "--window-size=1440,900",
          "about:blank",
        ],
        { stdio: "ignore" }
      );
  child.on("error", () => {});

  const endpoint = attach ?? `http://127.0.0.1:${port}`;
  let ready = false;
  for (let i = 0; i < 150 && !ready; i++) {
    await sleep(100);
    ready = await fetch(`${endpoint}/json/version`)
      .then((response) => response.ok)
      .catch(() => false);
  }
  if (!ready) {
    child.kill();
    if (profile) await remove(profile);
    throw new Error(attach ? `No browser answers on ${attach}.` : "The browser did not open its debugging port.");
  }

  const target = await fetch(`${endpoint}/json/new?about:blank`, { method: "PUT" }).then((r) => r.json());
  const socket = new WebSocket(socketUrl(target, endpoint));
  await new Promise((resolve, reject) => {
    socket.addEventListener("open", resolve, { once: true });
    socket.addEventListener("error", reject, { once: true });
  });
  const session = new Session(socket);
  const send = (method, params) => session.send(method, params);

  // A script that ends without closing the page (an error, Ctrl+C) must not leave its browser
  // running for the rest of the day: the browser's own process is noted and ended as this one exits.
  const version = await fetch(`${endpoint}/json/version`).then((r) => r.json());
  const browserSocket = new WebSocket(socketUrl(version, endpoint));
  await new Promise((resolve, reject) => {
    browserSocket.addEventListener("open", resolve, { once: true });
    browserSocket.addEventListener("error", reject, { once: true });
  });
  // (the process of a browser this script attached to is not this one's to end)
  const { processInfo } = attach
    ? { processInfo: [] }
    : await new Session(browserSocket).send("SystemInfo.getProcessInfo");
  browserSocket.close();
  const browserPid = processInfo.find((process) => process.type === "browser")?.id;
  const endBrowser = () => {
    try {
      if (browserPid) process.kill(browserPid);
    } catch {
      // Already gone.
    }
  };
  const onInterrupt = (signal) => {
    endBrowser();
    process.off("SIGINT", onInterrupt);
    process.off("SIGTERM", onInterrupt);
    // Raised again, the signal ends the script the way it would have without this handler.
    process.kill(process.pid, signal);
  };
  if (browserPid) {
    process.on("exit", endBrowser);
    process.on("SIGINT", onInterrupt);
    process.on("SIGTERM", onInterrupt);
  }

  await send("Page.enable");
  await send("Runtime.enable");
  const viewport = async (w, h, touch = mobile) => {
    await send("Emulation.setDeviceMetricsOverride", {
      width: w,
      height: h,
      deviceScaleFactor: scale,
      mobile: touch,
    });
    await send("Emulation.setTouchEmulationEnabled", { enabled: touch });
  };
  await viewport(width, height);

  const loaded = session.once("Page.loadEventFired");
  await send("Page.navigate", { url });
  await loaded;
  // Let React render and the fonts arrive before anything is measured.
  await send("Runtime.evaluate", { expression: "document.fonts.ready.then(() => true)", awaitPromise: true });
  await sleep(wait);

  const page = {
    send,
    session,

    /** Resizes the viewport; `mobile` switches touch emulation on or off. */
    setViewport: (w, h, touch = false) => viewport(w, h, touch),

    /** Runs a function or an expression in the page and returns its JSON result. */
    async evaluate(body, ...args) {
      const expression = typeof body === "function" ? `(${body})(${args.map((a) => JSON.stringify(a)).join(",")})` : body;
      const { result, exceptionDetails } = await send("Runtime.evaluate", {
        expression,
        awaitPromise: true,
        returnByValue: true,
      });
      if (exceptionDetails) throw new Error(exceptionDetails.exception?.description ?? exceptionDetails.text);
      return result.value;
    },

    /** Centre of the first element matching `selector`, in CSS pixels. */
    async center(selector) {
      return page.evaluate((s) => {
        const element = document.querySelector(s);
        if (!element) throw new Error(`no element matches ${s}`);
        const box = element.getBoundingClientRect();
        return { x: box.x + box.width / 2, y: box.y + box.height / 2 };
      }, selector);
    },

    /** Moves the mouse over the first element matching `selector`. */
    async hover(selector) {
      const { x, y } = await page.center(selector);
      await send("Input.dispatchMouseEvent", { type: "mouseMoved", x, y });
    },

    /** Clicks (pointer down, up) the first element matching `selector`, or a point. */
    async click(target) {
      const { x, y } = typeof target === "string" ? await page.center(target) : target;
      await send("Input.dispatchMouseEvent", { type: "mouseMoved", x, y });
      await send("Input.dispatchMouseEvent", { type: "mousePressed", x, y, button: "left", clickCount: 1 });
      await send("Input.dispatchMouseEvent", { type: "mouseReleased", x, y, button: "left", clickCount: 1 });
    },

    /** Double-clicks the first element matching `selector`, or a point. */
    async dblclick(target) {
      const { x, y } = typeof target === "string" ? await page.center(target) : target;
      for (const clickCount of [1, 2]) {
        await send("Input.dispatchMouseEvent", { type: "mousePressed", x, y, button: "left", clickCount });
        await send("Input.dispatchMouseEvent", { type: "mouseReleased", x, y, button: "left", clickCount });
      }
    },

    /** Drags from one point to another in steps, as a pointer drag of the resize handle would go. */
    async drag(from, to, steps = 8) {
      await send("Input.dispatchMouseEvent", { type: "mouseMoved", x: from.x, y: from.y });
      await send("Input.dispatchMouseEvent", { type: "mousePressed", x: from.x, y: from.y, button: "left", clickCount: 1 });
      for (let i = 1; i <= steps; i++) {
        const x = from.x + ((to.x - from.x) * i) / steps;
        const y = from.y + ((to.y - from.y) * i) / steps;
        await send("Input.dispatchMouseEvent", { type: "mouseMoved", x, y, button: "left", buttons: 1 });
      }
      await send("Input.dispatchMouseEvent", { type: "mouseReleased", x: to.x, y: to.y, button: "left", clickCount: 1 });
    },

    /** Presses a key with optional modifiers ("ctrl", "shift", "alt", "meta"). `key` is a single
     * character or one of Enter, Tab, Space, Escape, Backspace, Delete, Home, End, PageUp, PageDown,
     * ArrowLeft, ArrowUp, ArrowRight and ArrowDown. */
    async key(key, modifiers = []) {
      const codes = { ctrl: 2, shift: 8, alt: 1, meta: 4 };
      const modifierBit = modifiers.reduce((bits, m) => bits | (codes[m] ?? 0), 0);
      const [name, virtual, commands] = NAMED_KEYS[key] ?? [key, key.toUpperCase().charCodeAt(0), []];
      const base = { key: name, modifiers: modifierBit, windowsVirtualKeyCode: virtual, commands };
      await send("Input.dispatchKeyEvent", { type: "keyDown", ...base });
      await send("Input.dispatchKeyEvent", { type: "keyUp", ...base });
    },

    /** Scrolls the page under a point by `deltaY` pixels, as the mouse wheel would. */
    async wheel(deltaY, x = 0, y = 0) {
      await send("Input.dispatchMouseEvent", { type: "mouseWheel", x, y, deltaX: 0, deltaY });
    },

    /** Waits for `ms`. */
    wait: sleep,

    /** Saves a PNG screenshot of the viewport. */
    async screenshot(file) {
      const { data } = await send("Page.captureScreenshot", { format: "png" });
      fs.mkdirSync(path.dirname(path.resolve(file)), { recursive: true });
      fs.writeFileSync(file, Buffer.from(data, "base64"));
    },

    /** Closes the browser and removes its profile (only this page, in a browser attached to). */
    async close() {
      if (attach) {
        socket.close();
        await fetch(`${endpoint}/json/close/${target.id}`).catch(() => {});
        process.off("exit", endBrowser);
        process.off("SIGINT", onInterrupt);
        process.off("SIGTERM", onInterrupt);
        return;
      }
      try {
        await Promise.race([send("Browser.close"), sleep(2000)]);
      } catch {
        // The browser may close the socket before answering.
      }
      child.kill();
      if (profile) await remove(profile);
      process.off("exit", endBrowser);
      process.off("SIGINT", onInterrupt);
      process.off("SIGTERM", onInterrupt);
    },
  };
  return page;
}
