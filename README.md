# YouBloom React Demo

A responsive React application that demonstrates phone-based authentication, protected routes, API data fetching, search, and user detail views.

The demo uses a valid Kenyan phone-number format for sign-in and retrieves public user data from JSONPlaceholder.

## Features

- Phone-number login with client-side validation
- Authentication state persisted in `localStorage`
- Protected pages for authenticated users
- Responsive user-card listing
- Search by name, username, email, company, or city
- Detailed user profile view
- Loading, empty, error, and retry states
- Logout support
- Jest and React Testing Library coverage for login behavior

## Tech Stack

- React 19
- React Router DOM 7
- Vite 8
- Tailwind CSS 4
- Jest 30
- React Testing Library
- JSONPlaceholder API

## Requirements

- Node.js 20 or newer is recommended
- npm 10 or newer

## Getting Started

1. Clone the repository:

   ```bash
   git clone <repository-url>
   cd youbloom-react-demo
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Start the development server:

   ```bash
   npm run dev
   ```

4. Open the local URL printed by Vite, usually `http://localhost:5173`.

## Demo Login

Use the demo phone number shown on the login page:

```text
+254712345678
```

The login input accepts only a Kenyan number in `+254` format with nine digits after the country code.

Examples:

- Valid: `+254712345678`
- Invalid: `0712345678`
- Invalid: `254712345678`

Authentication is stored in the browser under the `youbloom_auth_phone` local-storage key. Clearing browser storage or logging out removes the session.

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Create a production build in `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm test` | Run the Jest test suite |
| `npm run lint` | Run ESLint |

To run a focused test file:

```bash
npm test -- --runInBand src/pages/LoginPage.test.jsx
```

## Application Routes

| Route | Access | Description |
| --- | --- | --- |
| `/` | Public | Redirects to `/login` |
| `/login` | Public | Phone-number login page |
| `/items` | Protected | Displays and searches public users |
| `/items/:id` | Protected | Displays a selected user's details |

Unauthenticated users are redirected to `/login`. Unknown routes also redirect to the login page.

## Project Structure

```text
src/
├── components/
│   ├── ItemCard.jsx       # Individual user card
│   └── SearchBar.jsx      # Reusable search input
├── context/
│   └── AuthContext.jsx    # Authentication state and localStorage handling
├── pages/
│   ├── LoginPage.jsx      # Login form and validation
│   ├── LoginPage.test.jsx # Login tests
│   ├── MainPage.jsx       # User list and search
│   └── DetailPage.jsx     # User detail view
├── services/
│   └── api.js             # JSONPlaceholder API requests
├── App.jsx                # Routes and protected-route wrapper
├── main.jsx               # React entry point
└── setupTests.js          # Jest setup and browser API polyfills
```

## Data Source

The application fetches data from:

```text
https://jsonplaceholder.typicode.com
```

It requests the `/users` collection for the main page and `/users/:id` for the detail page. Network requests support cancellation and display retryable error states when loading fails.

## Testing

The login test suite verifies:

- Invalid phone numbers show an explanatory validation message
- Invalid submissions do not persist authentication
- The valid demo number persists in `localStorage`
- Successful login navigates to the main page

## Production Build

Create and preview a production build:

```bash
npm run build
npm run preview
```

The build output is generated in the `dist/` directory.