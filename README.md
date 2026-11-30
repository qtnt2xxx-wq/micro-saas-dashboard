# Micro‑SaaS API Testing Dashboard

A lightweight **frontend dashboard** for the Micro‑SaaS API Testing Tool. It provides:

- **Sidebar navigation** with two main views: a simple dashboard and the Test Suite Runner.
- **State management** using `localStorage` to keep a summary of executed test cases (total count and last run timestamp).
- **Integration** with the **Test Suite Runner** module developed by **Worker‑1**. The runner UI is loaded dynamically from the public GitHub repository `qtnt2xxx-wq/micro-saas-test-suite-runner`.
- **Responsive design** with a dark theme suitable for desktop and mobile devices.

## How to run locally
1. Clone the repository:
   ```bash
   git clone https://github.com/<your‑username>/micro-saas-dashboard.git
   cd micro-saas-dashboard
   ```
2. Open `index.html` in a web browser (no server required). The dashboard will load, and clicking **Test Runner** will fetch the runner UI from the remote repo.

## Features
- **Dashboard view** shows a welcome message and simple statistics (total tests run, last run time).
- **Test Runner view** dynamically fetches the latest runner UI, ensuring the dashboard always uses the most up‑to‑date runner implementation.
- **State persistence**: test case metadata is stored in `localStorage` under the key `apiTests`.
- **Error handling**: if the runner cannot be fetched, a friendly message is displayed.

## Future improvements
- Add a dedicated API to push test results from the runner back to the dashboard for richer analytics.
- Implement user authentication and multi‑user support.
- Provide theme switching (light/dark).

---
*This repository is part of the **Micro‑SaaS API Testing Tool** project (project key: `MICRO-SAAS-TOOL`).*