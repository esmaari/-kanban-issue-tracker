Kraliçem, tamam — şimdi **tam bir README.md formatında**,
**doğru Markdown başlıkları**,
**doğru spacing**,
**GitHub için temiz görünüm**,
**emoji’siz, sade ve profesyonel** bir İngilizce README hazırlıyorum.

Bu dosya → **direkt kopyala-yapıştır**, *README.md* olarak mükemmel çalışır.

---

# Kanban Issue Tracker — Vue 3 + TypeScript + Pinia

A feature-sliced Kanban board built with Vue 3, TypeScript, Pinia, and Vite.
The project includes a fully abstracted API layer with an automatic mock backend mode and multiple testing layers (Unit, Component, E2E).

Live Demo (Netlify): *add link here*
Tech Stack: Vue 3, TypeScript, Pinia, Vite, Vitest, Cypress

---

## Features

### Authentication

* Fake JWT login (`demo / 1234`)
* Token persisted in Pinia + localStorage
* Route guards (`meta.requiresAuth`)
* Automatic logout on expired token or 401

### Issue Management (CRUD)

* Create new issues (form validation)
* Edit issues (prefilled modal)
* Delete issues (with confirmation)
* Status workflow: backlog → in_progress → done
* Priority badges with color tokens

### Filters

* Search by title
* Filter by status
* Filter by priority
* Combined filtering
* “No results” UI message

### UI / UX

* Responsive 3-column Kanban board
* Reusable Base UI components:

  * BaseInput, BaseSelect, BaseButton, BaseAlert, BaseSpinner
* Accessible structure (labels, aria attributes, keyboard navigation)
* Toast-style feedback messages
* Loading, empty, and error UI states

---

## Architecture

### FAST UI (Feature-Sliced Architecture)

The project is structured into vertical slices, each containing:

* Sections (UI components)
* Actions (logic, flows, mocks)
* Taste (UI/UX polish)
* QA (tests)

Slices implemented:

1. Create Issue
2. Filters
3. Edit & Delete
4. Authentication / JWT
5. UI Polish + Accessibility
6. (Optional) Drag & Drop

---

## API Layer (`useApi`)

All network requests go through a single composable:

```ts
const { request } = useApi();
request('/issues', { method: 'GET' });
```

### Responsibilities

* Inject Authorization headers
* Check token expiration
* Auto-logout on 401
* JSON response handling
* Mock backend mode when no API URL is provided

### Mock Mode (default)

When `VITE_API_BASE_URL` is empty:

* `/login` returns a fake access token
* `/issues` returns a seeded issue list

This allows the project to run fully on Netlify without a backend.

---

## Testing

The project includes three layers of testing:

### 1. Unit Tests — Vitest + Vue Test Utils

Used for:

* Component logic
* Emit behavior
* Form validation
* Store logic

Example imports:

```ts
import { mount } from '@vue/test-utils';
import { describe, it, expect } from 'vitest';
```

### 2. Component Tests — Cypress Component Testing

Runs Vue components inside a real browser.

Used for:

* UI interactions
* Modal behaviors
* Form UX

### 3. End-to-End Tests — Cypress E2E

Full user flows:

* Login
* Board rendering
* Creating an issue
* Auth guard behavior

### Testing Folder Structure

```
cypress/
  e2e/            → Cypress End-to-End tests
  fixtures/
  support/

src/
  tests/
    unit/         → Vitest unit tests
      components/
      stores/

```

---

## Project Structure

```
cypress/
  e2e/
  fixtures/
  support/

public/

src/
  assets/
  components/
  composables/
  pages/
  router/
  stores/
  tests/
    unit/
      components/
      stores/
  types/

App.vue
main.ts
style.css

README.md
LICENSE
index.html
package.json
tsconfig.json
vite.config.ts
vitest.config.ts

```

`.env.example`:

```
VITE_API_BASE_URL=
```

Leaving this empty enables mock API mode.

---

## Setup

### Install dependencies

```
npm install
```

### Start development server

```
npm run dev
```

### Build for production

```
npm run build
```

---

## Demo Login Credentials

```
username: demo
password: 1234
```

---

## Deployment (Netlify)

Configuration:

* Build command: `npm run build`
* Publish directory: `dist/`

Optional:

* Environment variable `VITE_API_BASE_URL`

  * If empty → mock mode enabled
  * If set → real backend will be used

The project works perfectly as a static SPA.

---

## License

This project is licensed under the MIT License.
See: [LICENSE](./LICENSE)

# -kanban-issue-tracker
