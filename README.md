# Flagsmith Experimentation A/B Test Demo

A minimal plain-JavaScript A/B test demo using [Flagsmith Experimentation](https://docs.flagsmith.com/experimentation/run-an-experiment) and `@flagsmith/flagsmith` (`12.6.0`).

## Experiment Setup

- **Flagsmith Project:** `ab-test-demo` (ID `56492`)
- **Environment:** `Development` (client-side environment key `NTfj6saE94LvtLSfokJPga`)
- **Feature Flag:** `headline` (multivariate, `default_value: "control"`)
  - **Control:** `"Start free today"`
  - **Variant (`build_in_5_minutes`):** `"Build your app in 5 minutes"`
- **Metric:** `Sign up click` (`occurrence`, direction `up`, event `signup_click`)
- **Experiment:** `Headline` (ID `648`, 50/50 split)

## Files

- `index.html` — Single-file demo landing page loading `@flagsmith/flagsmith@12.6.0` from jsDelivr (`+esm`), identifying each visitor, evaluating `headline` via `getExperimentFlag('headline')`, and tracking `signup_click` on button click with `flushEvents()`.
- `simulate.mjs` — Node.js script using `@flagsmith/flagsmith/isomorphic` that simulates 300 unique users, evaluates `headline`, tracks `signup_click` (~10% for control, ~20% for `build_in_5_minutes`), and calls `flushEvents()` before exiting.
- `flagsmith.json` — Flagsmith CLI project/environment binding.
- `package.json` — Dependencies and npm scripts (`npm run simulate`).

## Usage

### 1. Open the Demo Landing Page

Open `index.html` directly in a browser (for example `file:///D:/flagsmith-test/index.html`). You can pass `?user=<id>` in the URL to test with a specific visitor identifier.

### 2. Run the 300-User Traffic Simulation

```bash
npm install
npm run simulate
```

## Notes

- Only the public client-side environment key (`NTfj6saE94LvtLSfokJPga`) is used in this repository. Do not store or commit any Flagsmith admin API keys.
