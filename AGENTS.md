# AGENTS.md — how to work on the Visual Parity project

Instructions for any agent that works in this repository (Codex, ZCode, or another). [`README.md`](README.md) holds what applies to the whole project: the clean-room rules, the QA tools, the limitations, and technical notes per library. This file holds **how to work**: the flow of one block from capturing the reference to the final report, how each kind of result is judged, the measurement discipline, and the pitfalls that are already known. Read both. Only the rules that must never be broken are repeated here.

## 1. Your role, and what "finished" means

- This project builds visual replicas of paid ("Pro") blocks from the ReUI catalogue with free technology, using public previews only. Finished blocks are listed in the Status table of the README; the next ones are in its "Antrean" section (the queue).
- Work on **one block per go-ahead**. A block is finished only when all six of these are true:
  1. `src/blocks/<id>/` exists and is registered in `src/gallery/registry.ts`.
  2. `docs/<id>.md` is written, and every number in it was measured on the final build.
  3. The README is updated (the Status row, and only what applies to the whole project).
  4. `npm run lint` and `npx tsc -b` are clean for the block's files.
  5. One commit that contains only this block has been proven to build on its own, and has been pushed.
  6. The final report has been delivered (§8.3).
- Language: answer the user in Indonesian. The README and `docs/` are written in Indonesian (short, plain sentences are fine). Code comments and commit messages are written in English, like the rest of the repository.
- The user wants to watch the result while it is being built: start the dev server first, and give its link in your first message.
- Pace: fix what is clearly wrong, stop at small residuals, and say at the top of the report where the time went.

## 2. Start of every session

    cd "D:/MyTools/reui/replica"
    git status --short && git log --oneline -5
    ls _research/previews | head -n 40; ls _research/qa
    curl -s -o /dev/null -w "%{http_code}\n" http://localhost:5173/   # 000 = the dev server is not running
    curl -s -o /dev/null -w "%{http_code}\n" http://localhost:4173/   # the build preview

1. Read `README.md` to the end. Its section titles are Indonesian: Status = the finished blocks, Antrean = the queue, Teknologi = the stack, Menjalankan = how to run it, Struktur = the layout of the repository, "Batas pengerjaan" = the clean-room rules, Keterbatasan = limitations, "QA visual" = the QA tools, Inventaris = the catalogue inventory, "Catatan teknis" = technical notes, Lisensi = licence.
2. Read the one `docs/<id>.md` that is closest to your block, and the matching `src/blocks/<id>/`: `dashboard-4` for a page with many states, a chart, and animation; `navbar-12` for navigation and button animation; `auth-19` for a form.
3. Files that `git status` shows as changed or uncommitted, and that are not yours, belong to another agent that works in the same tree. Do not change, delete, or commit them.
4. If `src/blocks/<block>/` or `_research/previews/<block>-*` already exists from an unfinished session, make sure that this is the work you are meant to continue. If in doubt, ask.
5. If captures behave strangely, count the browser processes that are still alive: `tasklist | grep -ci msedge`. A script that closes its page (§9) leaves none behind.

## 3. Rules that must never be broken

### 3.1 Clean room

- The reference is read as **pixels only**: screenshots, recorded screen frames, and interaction through mouse and key events on `https://reui.io/preview/base/<id>`, plus the public thumbnails `https://reui.io/thumbnails/blocks/<id>-light.webp` and `-dark.webp`.
- Never read the preview's DOM, HTML, JSX, class lists, stylesheets, or network requests. Never unpack its bundles. Never reconstruct or copy the paid code. Never use a ReUI class or ID name.
- The `reui-complete` skill holds no paid code, but its notes on paid blocks describe that code (file names, array names, props). For a paid block, use only the description, "Best for" and "Built with" that `node scripts/reui.mjs search "<label>" --type block` prints. Never run `show` on a paid block, and never open `references/items/blocks/`, `references/blocks/` or `data/blocks.json`. Do not install `@reui/*` items or copy their source, the free ones included, and do not use the ReUI MCP server.
- You may read: the DOM and computed styles of the replica itself, the source of the open-source libraries it uses (Recharts, Base UI), public documentation.
- Do not copy the ReUI logo or wordmark, Motion Icons, paid illustrations, sample names, or photos. Use a fictional name, initials for avatars, and Lucide icons. Third-party logos (OpenAI, Slack, sign-in providers) are replaced by Lucide icons of the same size. Generic labels that are visible may be kept as sample content.
- Free libraries and free assets only. The stack is fixed: React 19 + TypeScript + Vite + Tailwind 4 + shadcn/ui (preset `base-nova`) on Base UI + Lucide, plus Recharts and the Inter and Geist fonts when they are needed. Do not replace it. No plain HTML/CSS.

### 3.2 Secrets, and what is never committed

- `D:\MyTools\reui\.env` holds the user's ReUI token. Never print it, copy it, or bring it into the repository. The replicas do not need it.
- `_research/` (reference captures, scripts, QA output) is git-ignored and is never committed. `master-inventory.csv` and `.md` must not contain the catalogue's own description text.

### 3.3 Git

- One commit per block, with explicit paths (`git add <file>`; never `git add -A` or `commit -a`).
- Shared files (`README.md`, `src/gallery/registry.ts`, `package.json`, `package-lock.json`): read the file again right before you edit it, then check its `git diff`. Only your block's changes may go in. Also check `git show HEAD:<file> | grep <id>`: the registry lines of one block once went into another block's commit without the block's files, so `master` did not build.
- Before you push, prove that the commit stands on its own. `bash _research/scripts/d4x-cleanbuild.sh <commit>` runs tsc, the build, and lint on the content of that commit alone, in a temporary worktree. Afterwards `bash _research/scripts/d4x-leftover.sh` must report nothing.
- Push to `origin master` with a plain push. Never `--force`, `git reset --hard`, `git clean -f`, and never rewrite history that has been pushed.
- Do not push another agent's commit for it. If the branch holds a commit that is not yours and is not pushed yet, leave the push and tell the user.
- A draft that could not be measured is not committed on `master`: `master` holds finished blocks only. Leave the draft in the working tree, under its own paths, and name it in the report. One draft commit on `master` kept another agent's finished commit from being pushed.

### 3.4 Environment

- Windows with Git Bash. Start every command with `cd "D:/MyTools/reui/replica"`. Node 24. Only Edge and Firefox are installed (there is no Chrome).
- The dev server (5173) and the build preview (4173) may already be running, and may be used by another agent. Use the ones that run; do not stop or restart them. If a port is taken, use another one: `npm run dev -- --port 5174 --strictPort`, `npx vite preview --port 4174 --strictPort`.
- Do not kill a process that you did not start (the user's browser, servers), and do not change system settings (fonts, registry, WSL configuration).
- Never change the security setup of the machine, and never run a command that sets it up or tests it: no access rules on folders, no local accounts, no firewall rules. That includes `codex sandbox setup`, `codex sandbox uninstall`, and every test with another sandbox backend (`codex -c windows.sandbox=… sandbox …`). On 2026-12-13 one such test started Codex's setup for its `elevated` backend, which began to change the access rules of the folders in the user's home. When a sandbox stops you, ask the user for the permission (Step 2, "When a capture fails").
- `npm run build` overwrites `dist/`. It is built from the working tree, so it includes another agent's files, and it may be served on port 4173.
- Install or update a dependency when the work needs it. You do not need to ask.

## 4. The flow of one block

### Step 1 — understand the block

Read its row in the README (Antrean). The column "Dipakai untuk" ("used for") shows which states matter: for example, "Decisions" means that the approval dialog must be captured. Take one screenshot of the preview and look at it before you measure anything.

### Step 2 — capture the reference (pixels only)

Store everything in `_research/previews/`, named `<id>-…`, and check first whether some of it exists (`ls _research/previews | grep <id>`).

**Start with one probe capture.** It proves that the browser can be started and that the page answers, before any time is spent:

    node tools/shot.mjs "https://reui.io/preview/base/<id>" _research/qa/<id>-probe.png --size 1440x900 --wait 2500

It must write a PNG that shows the block. If it fails, read "When a capture fails" below. Never build from the thumbnails.

**The page at rest, in both themes** (§5 says how to get the light one). Six widths: 1920, 1440, 1024, 768, 640, 390. The height follows the content (example, `dashboard-4`: 1140, 1140, 1140, 1640, 1640, 1970). If the layout breaks between 640 and 768, also capture 639 and 700.

    node tools/shot.mjs "<url>" _research/previews/<id>-<WxH>.png --size <WxH> [--wait 3500]

Use `--wait 3500` for a page that animates when it loads. The default wait of 400 ms can catch the animation halfway.

**Thumbnails** (only for a first impression, never for colours). `node tools/read-image.mjs <id>-light.webp _research/previews/<id>-light-thumb.png`, and the same for `-dark.webp`.

**States.** One fresh page per state, opened with `openPage(url, { width, height, wait: 1500 })`, then events only:

| State | Events and waits |
| --- | --- |
| pointer over a control | `Input.dispatchMouseEvent` with `mouseMoved` to the centre of the control, wait 450 ms |
| pressed | `mousePressed`; capture after 80 ms and again after 600 ms, before you release |
| opened (click) | click, wait 700 ms |
| an item inside a menu or a dialog | the click that opens it, 500 ms, move to the item, 350 ms |
| toast | capture after 4500 ms and after 6500 ms |
| pointer away | move to an empty point of the page, wait 450 ms |

A list of actions is written on one line: `m:x,y` move, `d:x,y` press, `u:x,y` release, `c:x,y` click, `k:Key` key, `w:ms` wait. This is the notation of the `d4-*` scripts in §9. Read the centre of each control from a capture at scale 1. Save to `_research/previews/<id>-states/<state>.png`.

**Keyboard.** (a) Press `Tab` repeatedly until the focus leaves the page, with one capture per step after 220 ms. (b) A second walk: `Enter`, arrows, `Space`, `Escape`, `Shift+Tab` inside the controls that were opened. (c) A slow walk, 1 second per step, for the resting position of what animates (a chart tooltip, a menu).

**Animation.** Record the frames of `Page.screencastFrame` (60 per second): the page as it first loads, then every action that changes what is shown (a tab click, opening and closing a popup, a dialog, a toast coming and going, the pointer over a chart). Record the time of every action (`marks.txt`), and keep recording for 900 ms after the last action (6200 ms for a toast).

**Check every capture.** It must have the right size, have no black part, and must not show the page drawn twice. Take a broken one again: about one capture per keyboard walk fails, on the reference and on the replica alike.

**When a capture fails**

1. **The browser, Git Bash and the network fail together.** The signs: `platform_channel.cc … Access is denied (0x5)` and then "The browser did not open its debugging port"; `fatal error - CreateFileMapping … Win32 error 5` from `bash.exe` or `sh.exe`; `curl: (7) Failed to connect to 127.0.0.1 port 9`, npm `ENOTCACHED`, or a `git ls-remote` that cannot reach the remote. Your commands run inside a sandbox. Codex's usual "Agent" mode does that on Windows: it may write in the workspace, has no network, and runs under a restricted token. The tools are not broken: outside the sandbox the same commands work. Nothing that you can do inside it reaches the reference. On 2026-12-13 Firefox, other browser flags and a server-side render were tried, and not one pixel of the reference was captured. So stop at once. Tell the user the three errors, and ask for the session to be started with full access (Codex: its "Full Access" mode, or `codex -s danger-full-access`). Do not try to leave the sandbox yourself (§3.4).
2. `node -v` must print 22 or newer: the QA tools use the built-in `WebSocket`. Two Node installs exist on this machine: `C:\Program Files\nodejs\node.exe` (24.13, first on the PATH) and `C:\Users\mfr\AppData\Local\Programs\nodejs24\node.exe` (24.24). If the PATH gives an older one, call the full path.
3. `No Edge or Chrome found`: set `BROWSER_PATH` to the browser's executable, for example `"C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe"`.
4. The page is empty or still loading: wait longer (`--wait 2500`, or `wait: 2500` in `openPage`).
5. `tools/cdp.mjs` fails although it worked before: check whether it carries another agent's uncommitted edits (`git diff tools/cdp.mjs`), report that, and do not edit it.
6. If nothing helps, report the exact error output to the user. A block that was built without captured references cannot be measured: its typography, spacing, and radii are guesses, and it does not count as finished. Such a draft is not committed on `master` (§3.3): it stays in the working tree until it has been measured.

### Step 3 — measure the reference before you write code

| What you need | How to get it |
| --- | --- |
| Boxes, edges, and sizes of elements | `png.mjs scanx <png> <y> [x0 x1]`, `scany <png> <x> [y0 y1]`, `ink <png> <x,y,w,h>` |
| Flat colours, and the colours of small elements | `png.mjs sample`, `hist`. Sample every small element on its own: two dots that look alike can differ |
| Typography | The font family first (see below the table). Then `textfit.mjs`: choose by `words` (every word within 1 px), then by `ink` (≈ 1), and take `score` last. Also `png.mjs words`, `bands`, `grid` |
| Icons | `icon-match.mjs <reference> <x,y,w,h>` with the icon's own box (16×16) |
| Radius | Each control on its own: change the value on the element in the open replica page (`page.evaluate`), then score its corner against the reference. One block can have several radii |
| A thickness or a distance that you are not sure of | `sweep.mjs`, or change it on the open page and then score it |
| Where the layout breaks | Capture 639, 640, 700, 768 |
| A corner that will not match although its edges are 0.000 | Try a translucent paint (a line at 15%, a surface at 30%) |

**Try Inter first, at the usual sizes (14px, 13px, 12px, and 12.8px, which is the `0.8rem` of the small button).** Set `--font-sans: "Inter Variable", sans-serif` in the block's CSS, as `navbar-12`, `dialog-6`, `settings-16` and `agent-activity-5` do, and score one short text. With the right family, size, weight and position the box reads 0.000–0.01. `navbar-12` was first built with Geist at fitted sizes (14.4px, 14.25px, 12.4px), and its open panel stayed at 4.163; with Inter at 14px and 12px the same panel reads 0.000. So when an odd size such as 14.25px fits best, suspect the family before you write the size down. The position counts too: a text that starts a fraction of a pixel off does not reach 0, so give a replaced name the same width as the original when text follows it. The older blocks that still use Geist at fractional sizes have not been tested again: do not copy their sizes. Monospaced text is a separate question; measure it on its own.

Sizes do not change with the window width. Write every number to `_research/qa/<id>/`, not to memory.

### Step 4 — build

- `src/blocks/<id>/index.tsx`: the component, exported together with the type of its props. Its content can be replaced through props. Without props it shows what the reference shows.
- `<name>.css`: the block's colour tokens under `html[data-block="<id>"]`, and their dark variants under `html.dark[data-block="<id>"]`. Portal content (menus, tooltips) then inherits them, and they do not leak into other blocks.
- A model file (`.ts`) when the page's figures are computed from the user's choices. The figures that are visible in the reference must come out of the model unchanged.
- Primitives come from `src/components/ui/` (added with `shadcn add`). Before you use one, read the README's "Catatan teknis". It lists the habits of Base UI, Tailwind, and Recharts that have cost time before.
- Register the block in `src/gallery/registry.ts`. It is a `.ts` file, so the demo wrapper uses `createElement`, not JSX.
- If it is not running: `npm run dev -- --port 5173 --strictPort`. The block's page is `http://localhost:5173/?theme=dark&bare=1#/<id>`.

### Step 5 — match

- `node tools/diff.mjs <reference> <replica> seluruh=0,0,<W>,<H> <label>=x,y,w,h …` at every size. `--blocks` lists the boxes that differ most. `seluruh` is the label of the whole image.
- A region is the box of its element, not a box that holds many things. Write the regions into the document, so that the numbers can be repeated. `label=x,y,w,h@dx,dy` compares a region with the same region shifted in the replica, when something before it was replaced on purpose.
- Order of fixing: position and size, then flat colours and lines, then typography, then radii and corners, then the distances between elements.

### Step 6 — the checks that are mandatory

States, keyboard, animation, the light theme, and the build against the dev server (§5). Start them at the beginning, not after the layout is done. That is where the real differences are usually found, and they are found late.

### Step 7 — final build, measure again

`npm run build` runs tsc, then vite. If it is not running: `npx vite preview --port 4173 --strictPort`. Every number that goes into the document is taken from `http://localhost:4173/…`, after the last change to the source.

### Step 8 — write the documentation

`docs/<id>.md` and the README, in the shape of §8.1 and §8.2. Every number in them comes from Step 7.

### Step 9 — commit

One commit with explicit paths, proven to build on its own, then pushed (§3.3). The message has the shape of §8.3.

### Step 10 — report

The final report to the user, in the shape of §8.3.

## 5. How results are judged

**A region's score.** `diff.mjs` reports the mean luma difference (0 = identical). What is expected: lines and flat surfaces at 0.000–0.002; regions without letters below 0.1; boxes with text at 0.00–0.01 once the font family is right (Step 3). A text box that stays at 2–4 means that the family, the size, the weight or the position is wrong: check them in that order before you accept it. The number depends on the box, so name the box. The older blocks that still use Geist have higher text scores in their documents; the README's Keterbatasan lists them. Do not investigate the rasteriser itself.

**States.** They are judged twice:

1. as the control's frame without its text;
2. as a **change against the resting capture**, per 24×24 px block: how much |state − rest| of the reference differs from |state − rest| of the replica, with each pixel's change clipped at 24 luma levels. A state matches when, in every block, that difference is at most 8 levels above the difference of the pair of resting captures (which is what the rasteriser leaves). Also report the count at the limit 6.

The second way is mandatory. The reference's state captures come from compressed recording frames, and the score of one big box hides a single control that is drawn differently. Content that appears (a popup, a dialog, a toast, a tooltip) is judged once more as one whole box with its text, plus 6 px strips along its left and top edges without text. Explain every state that is outside the limit, one by one. The usual causes: a label or a logo that exists only in the reference's compressed frames; the reference page not painting a dialog's closing in the headless browser; a transition that was caught on a different frame.

**Keyboard.** For every step: the box of the pixels that differ from the resting capture (the focus ring, an opened menu) on both pages. Its size and position must be equal within 1–2 px. Then the per-block score, as for states, and a note on the behaviour: what `Enter` opens, where the focus jumps, which item is ticked.

**Animation.** Read one recording in this order:

1. What changes **over the whole page** from one frame to the next (`d4x-framebox.mjs`), so that nothing is missed. One chart was once judged "not animated" from the row of its line alone, while the fill under it was being swept in.
2. One pixel per surface: when it first changes, even by one luma level (`d4-when.mjs`, `D4_TOL=0`), and when its colour stays within 1 level of the final one (`D4_TOL=1`).
3. An edge that moves, frame by frame (`d4x-trace.mjs edge`, `d4x-front.mjs`).
4. The CSS curve that fits those positions best (`d4-ease.mjs`, `d4x-sweepfit.mjs`).

The reference page answers from far away (tens of milliseconds), so compare durations and paths, not start times, and record again when a result is doubtful. The replica's recordings are taken from the build: on the dev server, popups and dialogs paint tens of milliseconds later.

**The light theme.** The preview follows the system's colour scheme, so it shows its light theme when the browser reports a light one. Measure light exactly like dark: the same sizes, regions, states, keyboard walk and whole boxes, each against the live preview. Emulate the scheme on the page:

    const page = await openPage("https://reui.io/preview/base/<id>", { width: 1440, height: 900, wait: 800 });
    await page.send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-color-scheme", value: "light" }] });
    await page.wait(3500);                     // the page repaints and its transitions end

Use `?theme=light` for the replica. Some versions of `tools/cdp.mjs` also take `scheme: "light"` or the variable `VP_SCHEME=light`; check that yours does (`grep -n scheme tools/cdp.mjs`) before you rely on it, because a version without it silently captures the dark page. `_research/scripts/lt-states.mjs <id>` runs the pointer over every control, clicks it, and captures both pages in light; `lt-score.mjs` lists what differs.

Do not take colours from the public thumbnails (`<id>-light.webp`). They are shrunk and compressed, they show no pointer, focus or open menu, and they can show an older version of the block. Fifteen blocks were first fitted to them; measured directly on 2026-12-14, most of those had wrong outlines, badge inks, hover fills or focus rings.

**Build against dev server.** `mm-countdiff.mjs <a> <b> 0` and `3`: count the pixels that differ, and do not average. A few hundred pixels may differ by one luma level. None may differ by more than three.

**When to stop.** Regions without letters below about 0.1, lines and flat surfaces equal, text as in "A region's score", states within 8 luma levels per block, animation durations equal within one to two frames. What remains is reported as it is, under Keterbatasan.

## 6. Measurement discipline

1. A number that is carried over from notes, a summary, or memory **is not a measurement**. Before it is written to `docs/`, measure it again on the final build. In one block, the row of a tooltip, the value of a control, and several durations taken from notes were wrong until they were measured again.
2. Name the box for every number.
3. Take coordinates only from images at scale 1. Shrunk crops mislead: one list of item rows was once read from a crop at the wrong scale.
4. Write the command that repeats each number into the document.
5. A capture that failed is taken again. It is not judged.
6. Do not edit source while a capture is running in the background on the dev server. That capture can take its state between two edits.
7. After many quick edits, Vite on Windows can keep serving a stale module. If the dev page behaves strangely: `node _research/scripts/mm-devcheck.mjs <url>`, or `curl -s http://localhost:5173/src/<file>`.
8. A new block takes a script prefix of its own in `_research/scripts/`. Run `ls _research/scripts` first: the prefixes in use today are `a19`, `aa`, `agents`, `as10`, `d4`, `d4x`, `mm`, `nav`, and `agent-activity-2`. Never overwrite an old script: other scripts use its interface.
9. Keep tool output short (`cut`, `head`, `tail`). One recording can print thousands of lines.
10. Write a long script to a file. Do not assemble it in one shell line.
11. Say that something is unmeasured when it is. Write "matches" and "finished" only with a number or an output that supports it.

## 7. Pitfalls that are already known

- One capture in about 250 is taken before the browser has finished painting one band of the page. It happens on the reference and on the replica. `settled()` from `mm-settled.mjs` compares the rows with the resting capture and retakes up to six times.
- A recorded frame can be black, or can contain the page drawn twice. Take it again. In one keyboard walk of the reference, one step never came out clean.
- When one state is captured again, it overwrites the score file of the earlier run (`blocks.txt`). Copy the result before you measure something else.
- The reference page in the headless browser does not paint a dialog that was closed with its `Cancel` or `Confirm` button, until the pointer moves. The states after it have no counterpart.
- `diff.mjs` without regions prints one line only, so `tail -n +2` drops it.
- `page.click` takes a selector or `{ x, y }`. `page.key(key, modifiers)` takes `"shift"`, `"ctrl"`, `"alt"`, `"meta"`.
- A script that uses `cdp.mjs` must close its page. Without that, its browser is ended when the script stops.
- `d4x-cleanbuild.sh` uses a junction from the temporary worktree to the repository's `node_modules`. The junction is removed with `cmd.exe //c rmdir "<path>"` (the path as an argument of its own), and never with `rm -rf`, which would follow it into `node_modules`. If `d4x-leftover.sh` reports a leftover in `%LOCALAPPDATA%\Temp`, `d4x-unlink.sh` removes it safely.

## 8. Documentation, commit, report

### 8.1 `docs/<id>.md`

One file per replica, written in Indonesian. Skip the parts that do not apply to the block. The shapes that are already in use are in `docs/auth-19.md` and `docs/dashboard-4.md`.

One file per replica, written in Indonesian. Use the titles below as they are written, because a reader looks for them. Skip the parts that do not apply to the block. The two shapes already in use are `docs/auth-19.md` (a form) and `docs/dashboard-4.md` (a page with a chart, a model, and animation).

The parts of the file, in this order:

1. An opening paragraph before the first heading: what the block is, and that it was built from public preview screenshots only.
2. `## Hasil pengukuran` (the measurements): a table of the whole image at six sizes, a table per region, the regions without letters, and one paragraph with the measured layout.
3. `### Keadaan` (states): how they are judged, a table per kind of state, an explanation of each one that is outside the limit, and a table of whole boxes for content that appears.
4. Animation timing: a table of reference against replica, per animation, with the way it was read. It is the section `### Waktu transisi` (auth-19), or a paragraph with the lead-in `**Waktu animasinya**` (dashboard-4).
5. Keyboard behaviour: the order of `Tab`, and the two walks, step by step.
6. Typography: a table of text, size, weight, and line height. It is the section `### Tipografi` (auth-19).
7. `### Model datanya` (when there is one): where each series was read from, and which views were never shown in the reference.
8. `### Tema terang` (light theme): the scores of the sizes and states against the live preview in light, next to the dark ones, and a table of flat colours.
9. `### Mengulang pengukuran` (repeating the measurements): the `diff.mjs` commands with their regions, how states are captured (an `openPage` example), the control centres, the boxes that are judged, the keyboard walks, how animation is read, and the light theme.
10. `## Keterbatasan blok ini` (the limits of this block): every remaining difference with its number and cause, what was replaced on purpose, and what was not measured.
11. `## Memakai <nama> sebagai komponen` (using it as a component): a `tsx` example, and a table of props.
12. `## Yang bisa dicoba` (what to try), then `## Berkas` (files).

Check the links with `node _research/scripts/link-check.mjs README.md docs/*.md`.

### 8.2 README

Only what applies to the whole project goes in: the row in the Status table (with its link to `docs/<id>.md`), a technology row when a library is new, the structure line, the list of routes, and in "Catatan teknis" only library habits that apply to other blocks too. The measurements of one block do not go into the README.

### 8.3 Commit and report

The commit message is written in English. Its subject is `Add the <id> replica and its measurements`. Its body has three paragraphs: what was replicated, and what was replaced on purpose; the measured numbers (sizes, regions, states, animation, light theme); and what a reader of the history needs to know.

The final report to the user is written in Indonesian. It is honest and short:

1. **Status**: what is finished, the commit hash, pushed or not, and links to `docs/<id>.md` and to the dev server.
2. **Final numbers**: a table.
3. **Findings that changed the code**: what was learned about the reference while working.
4. **What is not identical yet**: every remainder, with its number and its cause.
5. **Replacements made on purpose**: the logos, names, and assets that were replaced, and how that moved the layout.
6. **Where the time went**.
7. **Notes**: processes that still run, another agent's files that were not touched, what was skipped or not measured, every change that was made outside the repository (and why), and the next block in the queue.

## 9. Tools and scripts

**`tools/`** needs no npm dependency, and it is documented in the README ("QA visual"): `shot.mjs`, `diff.mjs`, `png.mjs`, `pxdiff.mjs`, `textfit.mjs`, `icon-match.mjs`, `sweep.mjs`, `read-image.mjs`, `shrink.mjs`, `cdp.mjs`.

`cdp.mjs` opens a new headless browser with a temporary profile for each page:

    import { openPage } from "../../tools/cdp.mjs";                 // from _research/scripts/
    const page = await openPage(url, { width: 1440, height: 900, wait: 1500 });   // also: scale, mobile
    await page.send("Input.dispatchMouseEvent", { type: "mouseMoved", x: 433, y: 150 });
    await page.wait(450);
    await page.click({ x: 433, y: 150 });       // or a selector: page.click('[aria-label="…"]')
    await page.key("Tab");                      // page.key("Tab", ["shift"])
    await page.evaluate("…");                   // on the replica only
    await page.screenshot("output.png");
    await page.close();                         // required

`VP_HEADED=1` shows the browser's window. `BROWSER_PATH` selects the browser. `CDP_URL` uses a browser that is already running.

**`_research/scripts/`** is git-ignored. Each prefix belongs to one block, and the coordinates are hard-coded, so the scripts are used as templates: copy one under a new prefix, then change its coordinates and sizes. The most useful ones:

| For | Script |
| --- | --- |
| capturing states from a list of actions | `d4-states.mjs <url> <outDir> <WxH> [state prefix …]` |
| capturing a keyboard walk | `d4-keys.mjs <url> <outDir> <WxH> "<key sequence>"`, with the wait in `D4_WAIT` (220 ms by default) |
| scoring states or keyboard steps per 24 px block | `D4_CLIP=24 d4-stateblocks.mjs <reference dir> <replica dir> <reference at rest> <replica at rest>`, then `d4-blocksum.mjs blocks.txt 8` |
| the box of changed pixels per keyboard step | `d4-keysbox.mjs <reference dir> <replica dir> [maxY]` |
| whole boxes of popups, dialogs, toasts, tooltips | `d4x-boxes.sh` |
| recording frames with the time of every action | `d4-cast.mjs <url> <WxH> <outDir> <settle ms> "<actions>" [hold ms]`. The whole series: `d4-casts.sh <url> <output root>` |
| reading one recording | `d4-when.mjs <dir> <x,y …>`, `d4x-trace.mjs <dir> luma` or `edge`, `d4x-framebox.mjs <dir>`, `d4x-front.mjs <dir>`, `d4x-linerow.mjs <dir> <x …>` |
| fitting a movement to the CSS curves | `d4-ease.mjs <from> <to> "<ms:position,…>"`, `d4x-sweepfit.mjs <dir> <start x> <end x>` |
| the whole final series of one block | `d4-final.sh [dev or build]` (six sizes and regions), `d4-after.sh` (build, states, keyboard walks, recordings) |
| comparing two images without averaging | `mm-countdiff.mjs <a> <b> [tolerance]`, `d4x-pairbox.mjs <a> <b> [tolerance] [band height]` |
| finding where a colour or a flat surface is | `d4x-where.mjs <png> <x,y,w,h> <#hex>`, `d4x-flatfind.mjs` |
| a capture that waits for the page to be painted | `settled()` from `mm-settled.mjs` |
| recordings and keyboard maps from navbar-12 | `mm-screencast.mjs`, `mm-frames.mjs`, `mm-opentime.mjs`, `mm-keymap.mjs <url> <shift px> <wait ms> [key …]`, `mm-keyedge.mjs` |
| states and recordings of auth-19 | `a19-states.mjs <url> <output prefix>`, `a19-statetable.mjs`, `a19-cast.mjs`, `a19-final.sh` |
| the dev page | `mm-devcheck.mjs <url>` |
| before a push | `link-check.mjs README.md docs/*.md`, `d4x-cleanbuild.sh [commit]`, `d4x-leftover.sh`, `d4x-unlink.sh` |
