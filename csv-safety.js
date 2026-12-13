// Neutralize spreadsheet formulas in exported untrusted text cells.
(function (root) {
  function quoteCell(value) {
    let text = String(value ?? '');
    // Leading whitespace/control characters can conceal formula triggers.
    if (typeof value !== 'number' && (/^[\s\u0000-\u001f\u007f]*[=+\-@]/u.test(text) || /^[\t\r\n]/u.test(text))) {
      text = "'" + text;
    }
    return '"' + text.replace(/"/g, '""') + '"';
  }
  const api = { quoteCell };
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.ScrappyCsv = api;
})(globalThis);
