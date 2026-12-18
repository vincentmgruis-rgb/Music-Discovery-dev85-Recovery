const fs = require("fs");
const html = fs.readFileSync("app/index.template.html", "utf8");
const js = fs.readFileSync("app/main.template.js", "utf8");
if (!/<a class="tab" href="#\/generate" data-tab="generate">Generator<\/a>/.test(html)) throw new Error("Generator tab must navigate to #/generate");
if (!/else if\(v==="generate"\)\{ cur = \{v:"generate"\}; showView\("generate"\); \}/.test(js)) throw new Error("Explicit generate route is missing");
if (/href="#\/" data-tab="generate"/.test(html)) throw new Error("Generator tab must not use the empty route (now Home)");
console.log("Generator navigation check passed");
