# BookNest test automation

Playwright and TypeScript tests for BookNest, a local bookstore with a UI and
REST API. The application stores its data in memory and resets it when the
server restarts. See the [project brief](final-project/README.md) and
[grading criteria](final-project/GRADING.md) for the application rules and
assignment requirements.

## Setup

Install Node.js and npm, then run these commands from the repository root:

```powershell
npm ci
npx playwright install firefox
```

The Chrome project uses Google Chrome installed on the machine. If needed,
install it with `npx playwright install chrome`. No separate database is needed.

## Running tests

The final-project configuration starts the app automatically and waits for its
health endpoint. It uses `http://localhost:3003` and, outside CI, reuses an
already-running server on that port. The tests create and change data, so use a
dedicated local server.

```powershell
npm run test:final       # UI tests in Chrome and Firefox, plus API tests
npm run test:chrome      # Chrome UI tests
npm run test:firefox     # Firefox UI tests
npm run test:api         # API tests only
```

For extra Playwright options, use the final-project configuration explicitly:

```powershell
npx playwright test -c final-project --list
npx playwright test -c final-project --project=chrome --headed
npx playwright test -c final-project --project=chrome --debug
npx playwright test -c final-project --project=chrome registration.spec.ts
npx playwright test -c final-project --workers=4 --repeat-each=3
npx playwright test -c final-project --shard=1/2
npx playwright test -c final-project --shard=2/2
```

The two shards together run the full suite. API tests have their own project
and run once rather than once per browser. The HTML report is written to
`playwright-report`; open it with `npx playwright show-report`.

To check types or format final-project TypeScript files:

```powershell
npx tsc --noEmit -p .
npm run prettier
```

The Prettier command writes formatting changes and excludes `final-project/app`.

## Running the app manually

```powershell
npm run start:final
```

Open `http://localhost:3003` and stop the server with `Ctrl+C`. To run the app
alone on port 4000 in PowerShell:

```powershell
$env:PORT = "4000"
npm run start:final
# After stopping the server:
Remove-Item Env:\PORT
```

The current Playwright configuration is fixed to port 3003; changing `PORT`
alone does not change the test URL.

## Structure and design

```text
final-project/
  app/          BookNest application under test
  api/          API clients for auth, books, carts and orders
  components/   Shared UI components
  fixtures/     Unique customer and book setup and cleanup
  pages/        Page objects and UI actions
  test-data/    Customer data factory and demo admin
  tests-api/    API contract tests
  tests-ui/     Browser tests
  playwright.config.ts
```

Page objects keep locators and actions separate from test assertions. API
clients are used both by API tests and to prepare data for UI tests. Fixtures
register a unique customer and create a uniquely named book when needed;
checkout and order tests prepare their cart through the API. The book fixture
deletes its book after the test. Accounts and orders have no delete endpoint
and remain until the server resets; placed test orders are not cancelled.
The title-search test uses a seeded catalog book.
Registration validation is data-driven: each invalid input is a separate test
case with its expected error message.

## Covered business cases

| ID  | Coverage                                                                  |
| --- | ------------------------------------------------------------------------- |
| A2  | Registration rejects invalid names, emails and passwords with a message. |
| A4  | Incorrect login credentials show an error.                                |
| A6  | A guest is redirected to login and returns to the cart.                   |
| B1  | Search finds a matching book title.                                       |
| B4  | A search without matches shows a message.                                 |
| C1  | Adding a book updates the cart badge.                                     |
| D1  | Checkout confirms the ordered book and exact total.                       |
| E1  | A placed order appears with its status and total.                         |
| **  | The health endpoint returns its expected status and body.                 |
| G2  | An admin-only request returns 401 without a token and 403 for a customer. |
| G4  | An unknown book returns 404.                                              |
| G5  | Registration, login and profile responses do not expose the password.     |


