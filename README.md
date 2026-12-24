# FinTrack Frontend

React interface for FinTrack, an app for tracking company expenses by department.

**[API code](https://github.com/hamidasalim/FinanceTracker-)**

| Expenses | Departments |
|---|---|
| ![Expenses](docs/expenses.png) | ![Departments](docs/departments.png) |

## Features

- Register and log in, with protected pages
- Create, edit and delete departments and expenses
- Approved expenses are locked for editing

**Built with:** React 19, Vite, Material UI, React Router, Axios

## Run it locally

Start the [API](https://github.com/hamidasalim/FinanceTracker-) first, then:

```bash
npm install
npm run dev
```

The app opens at http://localhost:5173. The **Use** button on the login page fills in the local admin account.

It expects the API at `http://localhost:8080/api`. To use another address, copy `.env.example` to `.env` and change `VITE_API_URL`.
