import assert from "node:assert/strict"
import { test } from "node:test"
import { codePointWidth, isPictographic, isRegionalIndicator, NARROW, WIDE, ZERO } from "../src/text/width.ts"

test("plain and wide code points take their column widths", () => {
	assert.equal(NARROW, 1)
	assert.equal(WIDE, 2)
	assert.equal(ZERO, 0)
	assert.equal(codePointWidth(0x61), NARROW)
	assert.equal(codePointWidth(0x20), NARROW)
	assert.equal(codePointWidth(0x6f22), WIDE)
	assert.equal(codePointWidth(0x20000), WIDE)
})

test("combining marks and joiners take no column", () => {
	assert.equal(codePointWidth(0x0301), ZERO)
	assert.equal(codePointWidth(0x200d), ZERO)
})

test("an ambiguous code point follows the given ambiguous width", () => {
	assert.equal(codePointWidth(0x03b1), 1)
	assert.equal(codePointWidth(0x03b1, 2), 2)
})

test("pictographic and regional indicator checks match their ranges", () => {
	assert.equal(isPictographic(0x1f600), true)
	assert.equal(codePointWidth(0x1f600), WIDE)
	assert.equal(isPictographic(0x61), false)
	assert.equal(isRegionalIndicator(0x1f1e6), true)
	assert.equal(isRegionalIndicator(0x1f600), false)
})
