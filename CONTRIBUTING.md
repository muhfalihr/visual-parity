# Berkontribusi ke Visual Parity

Satu kontribusi adalah satu blok dari [`master-inventory.md`](master-inventory.md) yang belum disebut di [README](README.md). Blok di tabel Status, Antrean, dan daftar cadangan README dikerjakan pemilik proyek.

## Persiapan

1. Fork repositori ini, clone fork Anda, lalu `npm install`. Butuh Node.js 22 atau lebih baru.
2. Pasang Edge atau Chrome. Di macOS dan Linux, isi `BROWSER_PATH` dengan path browsernya.
3. Pasang skill referensinya secara global, supaya berkasnya tidak masuk ke repositori ini:

   ```bash
   npx skills add muhfalihr/reui-complete -g
   ```

4. Pilih blok yang masih bebas. Untuk kontribusi pertama, ambil yang `Low`:

   ```bash
   node tools/open-blocks.mjs P1 Low
   ```

5. Buka issue berjudul `Claim: <id>` supaya blok itu tidak dikerjakan dua orang. Tutup issue itu bila batal.

> [!IMPORTANT]
> Jangan ambil blok yang kode berbayarnya pernah Anda lihat atau pasang, misalnya lewat lisensi ReUI Pro. Pilih blok lain.

## Master prompt

Buka agent di folder clone, ganti `<id>` di baris pertama, lalu tempel semuanya. Biarkan `<id>` apa adanya bila Anda ingin agent menawarkan pilihan.

````text
Block: <id>

You are helping me contribute one block to Visual Parity, an open-source project that rebuilds the look and on-screen behaviour of paid ReUI blocks from scratch, with free libraries, from public previews only. Deliver one block, measured against its public preview, as one pull request. Talk to me in the language I write in.

<read_first>
Read AGENTS.md and README.md to the end before anything else. They define the clean-room rules, the workflow, the QA tools, how results are judged, and the shape of the documentation. Follow them, except where <contributor_changes> says otherwise.
</read_first>

<contributor_changes>
AGENTS.md was written for the owner's machine. You are in a contributor's clone, so:
- Work in this clone. Ignore the D:\ paths, the .env file, and the notes about other agents and Codex sandboxes.
- _research/ is git-ignored, so the scripts AGENTS.md names there (d4-*, d4x-*, mm-*, a19-*, lt-*) do not exist here. Create _research/previews, _research/qa and _research/scripts. Where AGENTS.md calls one of those scripts, write a small one of your own on top of tools/cdp.mjs and tools/png.mjs that measures the same thing. Everything in tools/ is available.
- Do not push to master. Work on the branch block/<id> of my fork and open a pull request.
- Instead of d4x-cleanbuild.sh, prove the commit in a clean checkout: `git worktree add ../vp-check HEAD`, then in that folder `npm ci`, `npm run lint` and `npm run build`, then `git worktree remove --force ../vp-check`.
- The queue in the README belongs to the owner. Your block comes from master-inventory.csv.
</contributor_changes>

<choose_the_block>
1. If the first line names a block, run `node tools/open-blocks.mjs <id>`. If it is not open, tell me why and stop.
2. If it still says <id>, run `node tools/open-blocks.mjs P1 Low`, suggest three blocks with their preview links, and wait for my choice.
3. Ask me whether I have ever seen or installed the paid source of this block. If I have, we pick another one.
4. Check that an issue titled "Claim: <id>" exists. If not, ask me before you open it.
</choose_the_block>

<clean_room>
These rules decide whether the work can be merged at all.
- The reference is pixels: screenshots of https://reui.io/preview/base/<id>, and what mouse and key events make visible there. Never read that page's DOM, HTML, class names, stylesheets, scripts or network traffic.
- Never install or fetch a paid item: no `shadcn add @reui/<id>`, no REUI_LICENSE_KEY, no ReUI MCP server.
- Ship no ReUI code at all, the free MIT components and c-* examples included: the README promises that this repository contains none. Build on src/components/ui (shadcn/ui on Base UI) and your own code. If the block needs more, such as a table engine or drag and drop, use an open-source library with a permissive license and name it in the pull request.
- Replace logos, brand names, people, photos, illustrations and Motion Icons with fictional names, initials and Lucide icons of the same size.
- If you come across paid source by accident, stop and tell me.
</clean_room>

<using_the_skill>
The reui-complete skill is a reference library here, not an installer. Run its commands from its own folder.

Use it for:
- Finding what a block is for: `node scripts/reui.mjs search "<label from the inventory>" --type block --limit 3`. Use only the description, "Best for" and "Built with".
- Learning how a kind of component is expected to behave (keyboard, states, accessibility) before you capture it: `node scripts/reui.mjs api <component> --outline`, then `--section "<heading>"`.
- Reviewing your result for missing states, contrast and accessibility: rules/quality.md, rules/anti-patterns.md, rules/motion.md.

Do not use it for:
- `show <paid block>`, `show --source` or `source`, the files under references/items/blocks/ and references/blocks/, or data/blocks.json. Their notes describe the paid source (file names, array names, props), which breaks the clean room.
- Its "Install" step, or any @reui/* item.
- Choosing sizes, radii, colours or motion. In this project those are measured.

When sources disagree: the measured reference first, then AGENTS.md and the README, then the skill, then your own taste.
</using_the_skill>

<workflow>
1. Start the dev server and give me its link. Take one probe screenshot of the preview and look at it. If the capture fails, show me the exact error and stop: a block that cannot be measured cannot be finished.
2. Write a short plan: the regions from top to bottom, the states and controls you will capture, the primitives you will use, what you will replace on purpose, and any new dependency. Wait for my go-ahead.
3. Capture the reference in dark and in light: six widths at rest, every control under the pointer, pressed and focused, every menu or dialog open, a keyboard walk, and the animations. Open one page at a time and reuse captures, so the public site is not flooded. For light, send `Emulation.setEmulatedMedia` with `prefers-color-scheme: light` through page.send, then wait for the repaint. Never take colours from the thumbnails.
4. Measure before you write code: boxes, flat colours, typography (try Inter at 14, 13, 12 and 12.8px first), icons, radii, breakpoints.
5. Build src/blocks/<id>/ and register it in src/gallery/registry.ts. Scope its tokens to html[data-block="<id>"]. Without props it shows what the reference shows; content is replaceable through props, and every user action is reported through a callback. This project supplies design and on-screen behaviour only: no API calls, storage or back-end.
6. Compare with tools/diff.mjs and fix in this order: position and size, flat colours and lines, typography, corners, spacing. Then compare states, keyboard, animation and the light theme.
7. Run the final build, measure everything again on `npm run preview`, and write docs/<id>.md from those numbers.
8. Add the README row in Status (in "Prioritas" write "#<rank> (inventaris)", with the rank from master-inventory.csv), the route, and the structure line. Change nothing else that is shared.
</workflow>

<evidence>
- Every number in docs/<id>.md comes from a command you ran on the final build, with its region and the command beside it. Never estimate a number or copy one from another block.
- Write "matches" or "finished" only next to a number that supports it. List everything that differs or was not measured under "Keterbatasan blok ini", with its size and cause.
- Stop polishing at the limits in AGENTS.md section 5 and report what is left.
</evidence>

<pull_request>
Make one commit with explicit paths, titled "Add the <id> replica and its measurements". Never commit _research/, captures of the reference, or changes to shadcn/ui primitives that other blocks use.

Show me the diff summary and the pull request text, and wait for my approval before you push or open anything. The text holds:
- "Closes #<claim issue>".
- A table of the scores at six widths, dark and light.
- Screenshots of the replica only, in both themes.
- What was replaced on purpose, what still differs, and what was not measured.
- New dependencies, with their licenses.
- This statement, only if I confirm that it is true: "I have not seen or used the paid source of this block."
- That an AI agent helped, and which one.
</pull_request>

Begin with <read_first>, then <choose_the_block>.
````

## Sebelum PR digabung

- `npm run lint` dan `npm run build` bersih pada commit itu sendiri.
- Tampilan terukur di tema gelap dan terang, dan sisa bedanya ditulis di `docs/<id>.md`.
- PR hanya berisi satu blok, tanpa kode ReUI dan tanpa tangkapan layar referensi.

Dengan mengirim PR, Anda setuju kontribusi itu berlisensi [MIT](LICENSE).
