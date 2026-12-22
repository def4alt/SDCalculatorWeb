// preact-cli 3.5.1 loads preact.config.js through the abandoned `esm`
// package, which throws on Node.js 22 and newer. Replace its loader with a
// plain require; preact.config.js is CommonJS.
const fs = require('fs');
const utilPath = require.resolve('preact-cli/src/util.js');
const oldLine = "exports.esmImport = require('esm')(module);";
const newLine = "exports.esmImport = function (id) { return require(id); };";
const src = fs.readFileSync(utilPath, 'utf8');
if (src.includes(oldLine)) {
  fs.writeFileSync(utilPath, src.replace(oldLine, newLine));
  console.log('patch-preact-cli: patched esmImport for Node.js 22+');
} else if (!src.includes(newLine)) {
  console.error('patch-preact-cli: unexpected preact-cli util.js');
  process.exit(1);
}
