import assert from "node:assert/strict"
import { test } from "node:test"
import { fuzzyMatch } from "../src/cli/fuzzy.ts"

test("an empty query matches everything at score 0, and a query that is not all there matches nothing", () => {
	assert.deepEqual(fuzzyMatch("abc", ""), { score: 0, positions: [] })
	assert.equal(fuzzyMatch("abc", "abd"), null)
	assert.equal(fuzzyMatch("abc", "abcd"), null)
})

test("matching is a case-insensitive subsequence, with the positions it used", () => {
	assert.deepEqual(fuzzyMatch("Hello World", "hEllO")?.positions, [0, 1, 2, 3, 4])
	assert.deepEqual(fuzzyMatch("abcde", "ace")?.positions, [0, 2, 4])
})

test("word initials match across a boundary", () => {
	assert.deepEqual(fuzzyMatch("New File", "nf")?.positions, [0, 4])
	assert.deepEqual(fuzzyMatch("foo-bar", "fb")?.positions, [0, 4])
})

test("the best match prefers a word boundary and characters next to each other", () => {
	assert.deepEqual(fuzzyMatch("afoo foo", "foo")?.positions, [5, 6, 7])
	assert.deepEqual(fuzzyMatch("axbxc abc", "abc")?.positions, [6, 7, 8])
})
