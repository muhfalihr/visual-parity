export type KeyType = "secret" | "publishable"

export interface ApiKey {
  id: string
  name: string
  type: KeyType
  /** The whole key; the table shows its prefix and its last four characters. */
  token: string
  /** The line under the name, e.g. "Used 2 min ago". A revoked key shows `revoked` instead. */
  used: string
  /** The domains a publishable key may be called from. */
  domains: readonly string[]
  createdBy: string
  created: string
  /** When it was revoked, e.g. "Aug 2". */
  revoked?: string
}

export const EXAMPLE_KEYS: readonly ApiKey[] = [
  { id: "production", name: "Production Server", type: "secret", token: "slpt_live_sk_4kq8w2m6x9tz7f2a", used: "Used 2 min ago", domains: [], createdBy: "Ezra Nair", created: "Aug 12" },
  { id: "checkout", name: "Web Checkout", type: "publishable", token: "slpt_live_pk_8hn3v5r7b2jdc41d", used: "Used 14 min ago", domains: ["app.solarport.dev", "checkout.solarport.dev"], createdBy: "Iona Lang", created: "Jul 30" },
  { id: "staging", name: "Staging Worker", type: "secret", token: "slpt_test_sk_6pf9y4c8s3gw09be", used: "Used 3 days ago", domains: [], createdBy: "Vera Cole", created: "Jul 18" },
  { id: "previews", name: "Preview Deploys", type: "publishable", token: "slpt_test_pk_2mt7k5x1q8rne8a3", used: "Never used", domains: ["*.preview.solarport.dev"], createdBy: "Ezra Nair", created: "Jun 4" },
  { id: "mobile", name: "Legacy Mobile", type: "publishable", token: "slpt_live_pk_5wz2h9d4v6lbd7c1", used: "Used 40 days ago", domains: ["m.solarport.dev"], createdBy: "Iona Lang", created: "Mar 21", revoked: "Aug 2" },
]

/** `slpt_live_sk_…7f2a`: the prefix up to its last underscore, and the last four characters. */
export function maskToken(token: string) {
  return `${token.slice(0, token.lastIndexOf("_") + 1)}…${token.slice(-4)}`
}

const ALPHABET = "abcdefghijkmnpqrstuvwxyz23456789"

/** A new key with the prefix of `like`, or a live one of its type. */
export function newToken(type: KeyType, like?: string) {
  const prefix = like ? like.slice(0, like.lastIndexOf("_") + 1) : `slpt_live_${type === "secret" ? "sk" : "pk"}_`
  return prefix + Array.from(crypto.getRandomValues(new Uint8Array(16)), (byte) => ALPHABET[byte % ALPHABET.length]).join("")
}
