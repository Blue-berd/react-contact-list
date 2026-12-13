# People — React Contact Manager

A responsive contact manager that loads users from JSONPlaceholder. Create,
edit, and delete actions call the matching API endpoints; JSONPlaceholder is a
demo API and does not persist writes, so successful responses are reflected in
the local React state for the current session.

## Run locally

Node.js 18+ is recommended.

```sh
npm install
npm run dev
```

## Features

- Fetch and display users from `https://jsonplaceholder.typicode.com/users`.
- Search by name, email, or company.
- Add contacts with `POST`, edit contacts with `PUT`, and delete contacts with
  `DELETE`.
- Loading feedback, form validation, success/error messages, and a delete
  confirmation.

## Structure

```text
src/
  services/contactsApi.js  JSONPlaceholder HTTP calls
  main.jsx                 React state and UI
  styles.css               Responsive styling
```

Build static files with `npm run build`; deploy the `dist/` folder to any static
host.
