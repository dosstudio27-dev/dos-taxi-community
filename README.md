# DOS TAXI Community
An independent, minimal, zero-dependency taxi fare and dispatch simulator for learning and prototyping small local transport workflows. Kyrgyz, Russian, English, Uzbek and Kazakh UI. It is not connected to DOS TAXI's commercial service.
[Кыргызча колдонмо](README.ky.md) · [Русское руководство](README.ru.md)

## Version 2.0.0
[Launch simulator](https://dosstudio27-dev.github.io/dos-taxi-community/) · [Join the mobile test](TESTING.md) · [English video](community-2.mp4)

Choose two stops, enter a fictional expense and create a trip. Assign a free driver, start the trip and finish it. The default A → F trip follows A → B → E → F. At 4.4 km the fare is 126 KGS. Subtracting 35 KGS leaves 91 KGS. Drivers return to the pool after completion or cancellation. Only completed trips affect the ledger.

The network is a teaching example. The optional OpenStreetMap link opens an external map of Ala-Buka online. It receives no trip fields. Use the manual calculator for invented addresses and custom distances (KY/RU/EN).

On supported browsers, install from the browser menu (on iOS use Add to Home Screen). Load once online and let the worker cache the app. Close all old tabs before opening an update. Reloading clears the shift.

### Developer guide
- `fleet.mjs` uses Dijkstra’s algorithm on undirected roads with positive lengths in tenths of a kilometre. `route(a,b)` returns kilometres and the ordered stop indices. Keep stop names and diagram coordinates aligned in `shift.mjs`.
- `order(a,b,cost,id)` uses the core fare function. Pass a unique string ID and integer expense from 0 to 100000. `update(rides,id,status,car)` returns a new array and rejects busy drivers. `totals(rides)` returns income, expense and net.
- Run checks before starting the development server because the HTTP tests use port 4173. See [testing](TESTING.md) for the phone checklist. The release tests validate assets, languages and HTTP access. The pattern scan is limited and does not certify security.

## Run
Requires Node.js 20+. No npm install, account, API key, or payment needed.
```sh
npm run check
npm start
```
Open http://127.0.0.1:4173. For manual mode select the calculator in the footer. Use fictitious pickup and destination labels and enter distance manually. Fare estimates use a configurable pure function; the sample tariff is illustrative, not a real fare. Create a demo ride, then accept it, mark it in progress, and complete it, or cancel at permitted stages.
## Tariff Lab
Compare synthetic trip distances across hypothetical pricing plans with the offline CLI.

```sh
node tariff-lab-cli.mjs tariff-scenarios.example.json
```

See [Tariff Lab documentation](TARIFF_LAB.md) for the input schema and reusable API. Results are not live prices.
## Кыргызча
Бул жергиликтүү такси кызматтары үчүн эсептөө жана заказдын абалын үйрөнүүчү ачык демо. Чыныгы заказ жөнөтүлбөйт, GPS жана төлөм жок. Ойлоп табылган даректерди гана жазыңыз. `npm test` текшерет; `npm start` жергиликтүү демону ачат.
## Scope and limitations
- New standalone implementation; no copied commercial code, private data, live backend, keys, or existing service integration.
- No external API calls or ride-data persistence. Only static files are cached for offline use. Demo records disappear after refresh.
- This is not production dispatch: there is no authentication, shared storage, real-world routing, payment, GPS or notification service.
- Core helpers can be reused or tested independently. The web server binds to localhost and serves a fixed file allowlist.
## Feedback
Open a [bug report or feature request](https://github.com/dosstudio27-dev/dos-taxi-community/issues) with fictional examples; see SECURITY.md for sensitive reports.
## Contributing
Propose improvements via issues and pull requests. Read [contributor guidelines](CONTRIBUTING.md) and the [changelog](CHANGELOG.md). Include tests for changed fare and ride-state behavior. Do not include real passenger or driver data or secrets.
## License
MIT license for this new code only. No license is granted over the existing DOS TAXI service or its assets.

