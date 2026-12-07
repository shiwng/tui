import assert from "node:assert/strict"
import { test } from "node:test"
import { createMarkdown, createStyles, type Line } from "../src/index.ts"

const styles = createStyles()
const rows = (lines: Line[]) => lines.map((line) => line.map((span) => span.text).join(""))

const example = `| Fix | Status |
|---|---|
| Closure adapter and record keys | waiting on a re-check |
| Typed input | done |`

test("a table is boxed by default, with a rule between body rows and wrapped cells", () => {
  const lines = rows(createMarkdown(styles).lines(example, 40))
  assert.deepEqual(lines, [
    "┌──────────────────┬───────────────────┐",
    "│ Fix              │ Status            │",
    "├──────────────────┼───────────────────┤",
    "│ Closure adapter  │ waiting on a      │",
    "│ and record keys  │ re-check          │",
    "├──────────────────┼───────────────────┤",
    "│ Typed input      │ done              │",
    "└──────────────────┴───────────────────┘",
  ])
  assert.ok(
    lines.every((line) => line.length <= 40),
    "the box fits the width",
  )
})

test("the open table style keeps the header rule and no border", () => {
  const open = createMarkdown(styles, undefined, { tables: { border: "open" } })
  assert.deepEqual(rows(open.lines(example, 40)), [
    "Fix                │ Status",
    "───────────────────┼────────────────────",
    "Closure adapter    │ waiting on a",
    "and record keys    │ re-check",
    "Typed input        │ done",
  ])
})

test("a boxed table still breaks inside a word wider than its column", () => {
  const lines = rows(createMarkdown(styles).lines("| a | b |\n|---|---|\n| x | abcdefghij |", 12))
  assert.deepEqual(lines, [
    "┌───┬──────┐",
    "│ a │ b    │",
    "├───┼──────┤",
    "│ x │ abcd │",
    "│   │ efgh │",
    "│   │ ij   │",
    "└───┴──────┘",
  ])
  assert.ok(lines.every((line) => line.length <= 12))
})
