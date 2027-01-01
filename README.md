# DOS TAXI Community
An independent, minimal, zero-dependency taxi fare and dispatch simulator for learning and prototyping small local transport workflows. Kyrgyz, Russian and English UI. It is not connected to DOS TAXI's commercial service.
[Кыргызча колдонмо](README.ky.md) · [Русское руководство](README.ru.md)

## Version 1.0.0
Installable web app with a scoped offline cache, three languages, tariff lab, and test suite. On supported browsers, use Install app or the browser menu (on iOS, Add to Home Screen). A first online visit is required; rides remain in memory and are never sent to a server.

## Run
Requires Node.js 20+. No npm install, account, API key, or payment needed.
```sh
npm run check
npm start
```
Open http://127.0.0.1:4173. Use fictitious pickup and destination labels and enter distance manually. Fare estimates use a configurable pure function; the sample tariff is illustrative, not a real fare. Create a demo ride, then accept it, mark it in progress, and complete it, or cancel at permitted stages.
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
- This is not production dispatch: there is no authentication, shared storage, routing, payment, GPS or notification service.
- Core helpers can be reused or tested independently. The web server binds to localhost and serves a fixed file allowlist.
## Feedback
Open a [bug report or feature request](https://github.com/dosstudio27-dev/dos-taxi-community/issues) with fictional examples; see SECURITY.md for sensitive reports.
## Contributing
Propose improvements via issues and pull requests. Read [contributor guidelines](CONTRIBUTING.md) and the [changelog](CHANGELOG.md). Include tests for changed fare and ride-state behavior. Do not include real passenger or driver data or secrets.
## License
MIT license for this new code only. No license is granted over the existing DOS TAXI service or its assets.
