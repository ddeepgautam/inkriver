import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
const source = readFileSync('public/src/app.js', 'utf8');
const start = source.indexOf('function calculateArticleFormula(');
const end = source.indexOf('function articleCalculatorTemplate(', start);
const context = vm.createContext({});
vm.runInContext(source.slice(start, end), context);
const calculate = context.calculateArticleFormula;
assert.equal(calculate('(revenue - costs) * 0.8', {revenue: 100, costs: 20}), 64);
assert.equal(calculate('-amount + 10 / 2 * 3', {amount: 2}), 13);
assert.equal(calculate('(.5 + +amount) / 2', {amount: 1.5}), 1);
for (const formula of ['1 / 0', '0 / 0', 'alert(1)', '1 ** 2', 'amount + unknown', '(1 + 2', '1 2', 'constructor', '']) {
  assert.throws(() => calculate(formula, {amount: 2}), undefined, formula);
}
const output = {textContent: ''};
const input = {value: '100', checkValidity: () => true, dataset: {calculatorInput: 'amount'}};
const card = {querySelectorAll: (selector) => selector.includes('input') ? [input] : [output]};
const block = {outputs: [{formula: 'amount * 2', prefix: '$', decimals: 2}]};
context.updateArticleCalculator(card, block);
assert.equal(output.textContent, '$200.00');
input.value = '200';
context.updateArticleCalculator(card, block);
assert.equal(output.textContent, '$400.00');
input.value = '';
context.updateArticleCalculator(card, block);
assert.match(output.textContent, /valid inputs/);
console.log('Calculator arithmetic and live update tests passed');
