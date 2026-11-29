const lodash = require("lodash");
function run(userInput) {
  const o = {};
  lodash.merge(o, JSON.parse(userInput));
  return eval("1+" + o.n);
}
module.exports = { run };
