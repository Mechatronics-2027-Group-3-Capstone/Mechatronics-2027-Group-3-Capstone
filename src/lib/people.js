export const PEOPLE = ['Anna', 'Asa', 'Brendan', 'Shabd']

// Only an entry's heading decides whose it is: "## Nov. 12, 2026 — Asa & Anna".
// Being mentioned in the body doesn't count. "Full Group" means everyone.
export function peopleInHeading(heading) {
  if (/\b(full|whole) (group|team)\b|\beveryone\b/i.test(heading)) return [...PEOPLE]
  return PEOPLE.filter((p) => new RegExp(`\\b${p}\\b`, 'i').test(heading))
}

// Split a week's markdown into its "## " entries, in file order. Markdown
// allows up to 3 spaces before a heading; headings in code fences are ignored.
export function splitEntries(markdown) {
  const out = []
  let preamble = ''
  let fence = null
  for (const line of markdown.split(/\r?\n/)) {
    const mark = line.match(/^ {0,3}(`{3,}|~{3,})/)?.[1]
    if (mark && !fence) fence = mark
    else if (mark && fence && mark[0] === fence[0] && mark.length >= fence.length) fence = null
    const heading = !fence && line.match(/^ {0,3}## +(.*\S)/)
    if (heading) {
      const people = peopleInHeading(heading[1])
      out.push({
        heading: heading[1],
        people,
        isGroup: people.length === PEOPLE.length,
        markdown: '',
      })
    }
    if (out.length) out[out.length - 1].markdown += line + '\n'
    else preamble += line + '\n'
  }
  return { preamble: preamble.trim(), entries: out }
}
