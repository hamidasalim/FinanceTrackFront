# FinTrack Frontend

React interface for FinTrack, an app for tracking company expenses by department.

**[Live demo](https://financretrackfront.netlify.app)** · **[API code](https://github.com/hamidasalim/FinanceTracker-)**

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
cp .env.example .env   # VITE_API_URL points to the local API
npm run dev
```

The app opens at http://localhost:5173. Without a `.env` file it uses the live demo's API.
