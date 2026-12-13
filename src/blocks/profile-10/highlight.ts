import { createHighlighterCore } from "shiki/core"
import { createJavaScriptRegexEngine } from "shiki/engine/javascript"
import githubDark from "shiki/themes/github-dark.mjs"
import githubLight from "shiki/themes/github-light.mjs"

import type { Language } from "./samples"

/* Each grammar is a chunk of its own, fetched when its language is first shown: Ruby alone brings
 * the grammars of C++, SQL and eight more. */
const GRAMMARS = {
  typescript: () => import("shiki/langs/typescript.mjs"),
  python: () => import("shiki/langs/python.mjs"),
  go: () => import("shiki/langs/go.mjs"),
  ruby: () => import("shiki/langs/ruby.mjs"),
  php: () => import("shiki/langs/php.mjs"),
} satisfies Record<Language, unknown>

const core = createHighlighterCore({ themes: [githubLight, githubDark], engine: createJavaScriptRegexEngine() })

/** The code as a <pre> with both of GitHub's themes in it. Shiki escapes the code, so nothing in it
 * becomes markup. */
export async function highlight(code: string, language: Language) {
  const highlighter = await core
  if (!highlighter.getLoadedLanguages().includes(language)) await highlighter.loadLanguage(GRAMMARS[language]())
  return highlighter.codeToHtml(code, { lang: language, themes: { light: "github-light", dark: "github-dark" }, defaultColor: false })
}
