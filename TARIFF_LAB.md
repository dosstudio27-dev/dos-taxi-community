# Tariff Lab / Тариф лабораториясы
Compare transport pricing scenarios offline. This tool is intended for developers, students and small dispatch teams evaluating hypothetical tariffs. Results are educational, not live prices.

## Use
```sh
node tariff-lab-cli.mjs tariff-scenarios.example.json
```
Input is a JSON object with `distancesKm` (1–1000 numeric distances from 0.1 through 300) and `plans` (1–20 uniquely named plans). Each plan contains a name, base fare, per-kilometre fare and minimum fare; these numbers are in KGS and must be finite and nonnegative. A fare is the greater of the minimum and the rounded-up base plus distance multiplied by per-kilometre rate. Outputs include individual fares, total, average, min/max and all tied lowest-total plans.

## JavaScript API
```js
import { compareTariffs } from './tariff-lab.mjs';
const result = compareTariffs([1, 5], [
  {name:'Example A', base:60, perKm:15, minimum:80},
  {name:'Example B', base:40, perKm:20, minimum:70}
]);
console.log(result.cheapestPlans);
```
No network, login, API key, personal information or storage service is required.

## Кыргызча
Мисал JSON файлындагы аралык менен тарифтерди өзүңүздүн ойдон чыгарылган маанилерге алмаштырып, жогорудагы буйрукту иштетиңиз. Ар бир сапардын баасы, жалпы сумма жана орточо нарк чыгат. Бул чыныгы такси баасы эмес.
