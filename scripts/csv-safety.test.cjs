const test = require('node:test');
const assert = require('node:assert/strict');
const { quoteCell } = require('../csv-safety.js');
for (const [name, input, expected] of [
  ['equals', '=1+2', '"\'=1+2"'],
  ['plus', '+1+2', '"\'+1+2"'],
  ['minus text', '-1+2', '"\'-1+2"'],
  ['at', '@SUM(A1)', '"\'@SUM(A1)"'],
  ['leading spaces', '  =1', '"\'  =1"'],
  ['leading tab', '\ttext', '"\'\ttext"'],
  ['leading newline', '\ntext', '"\'\ntext"'],
  ['leading control', '\u0001=1', '"\'\u0001=1"'],
  ['numeric value', -12.5, '"-12.5"'],
  ['commas and quotes', 'A, "B"', '"A, ""B"""'],
  ['null', null, '""'],
  ['normal date', '2026-12-12', '"2026-12-12"'],
  ['normal address', '123 Main St', '"123 Main St"'],
  ['normal multiline', 'A\nB', '"A\nB"']
]) test(name, () => assert.equal(quoteCell(input), expected));
