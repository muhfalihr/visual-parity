// node src/blocks/app-shell-11/calendar-model.check.ts
import { dateKey, monthDays, parseKey } from "./calendar-model.ts"

function same(got: unknown, want: unknown, what: string) {
  if (JSON.stringify(got) !== JSON.stringify(want)) throw new Error(`${what}: got ${JSON.stringify(got)}`)
}

const february = monthDays(2026, 1)
same(february.length, 28, "February 2026 starts on a Sunday and fills four weeks")
same(dateKey(february[0]), "2026-02-01", "its first day")
const march = monthDays(2026, 2)
same([march.length, dateKey(march[34])], [35, "2026-04-04"], "March")
const may = monthDays(2026, 4)
same([may.length, dateKey(may[0])], [42, "2026-04-26"], "May")
same(dateKey(monthDays(2026, -1)[0]), "2025-11-30", "month -1 is December of the year before")
same(dateKey(parseKey("2026-02-24")), "2026-02-24", "a key and back")
console.log("calendar-model: ok")
