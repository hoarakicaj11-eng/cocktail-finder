# 🍹 Shaker — Cocktail Finder

A web app built with **Express**, **Axios**, and **EJS** that lets you discover cocktail recipes using the free [TheCocktailDB API](https://www.thecocktaildb.com/).

## Features

- 🎲 **Random cocktail** on every page load (or click "Surprise me")
- 🔍 **Search by name** — returns the best match + up to 5 related cocktails
- 🔗 **Browse related drinks** from search results
- 📋 Full **ingredient list with measurements**, glassware, and step-by-step instructions
- 🏷️ Category, alcoholic status, and tag badges

## Tech Stack

| Layer      | Technology                      |
|------------|---------------------------------|
| Server     | Node.js + Express.js            |
| HTTP client| Axios                           |
| Templating | EJS                             |
| API        | [TheCocktailDB](https://www.thecocktaildb.com/api.php) (free, no auth) |

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Run the server

```bash
node index.js
```

Or, with auto-restart on file changes:

```bash
npx nodemon index.js
```

### 3. Open in your browser

```
http://localhost:3000
```

## API Routes

| Route             | Description                             |
|-------------------|-----------------------------------------|
| `GET /`           | Home page — shows a random cocktail     |
| `GET /search?q=…` | Search cocktails by name                |
| `GET /cocktail/:id` | View a specific cocktail by ID        |
| `GET /random`     | Redirect to a new random cocktail       |

## Project Structure

```
cocktail-finder/
├── index.js          # Express server + API logic
├── views/
│   └── index.ejs     # EJS template (single page)
├── public/
│   └── css/
│       └── style.css # Styles (Art Deco editorial theme)
├── package.json
└── README.md
```

## Notes

- The CocktailDB free tier is used (`/api/json/v1/1`). No API key required.
- All data is fetched server-side via Axios; no client-side API calls.
- Error states are handled gracefully with user-friendly messages.
