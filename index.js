import express from "express";
import axios from "axios";

const app = express();
const PORT = 3000;

// Base URL for the CocktailDB API (free tier, no auth required)
const API_BASE = "https://www.thecocktaildb.com/api/json/v1/1";

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));
app.set("view engine", "ejs");

// ─── GET / ──────────────────────────────────────────────────────────────────
// Home page: loads a random cocktail on every visit
app.get("/", async (req, res) => {
  try {
    const response = await axios.get(`${API_BASE}/random.php`);
    const cocktail = formatCocktail(response.data.drinks[0]);
    res.render("index", { cocktail, query: "", error: null });
  } catch (err) {
    console.error("Error fetching random cocktail:", err.message);
    res.render("index", { cocktail: null, query: "", error: "Could not load a cocktail right now. Please try again." });
  }
});

// ─── GET /search ─────────────────────────────────────────────────────────────
// Search by cocktail name
app.get("/search", async (req, res) => {
  const query = req.query.q?.trim() || "";

  if (!query) {
    return res.redirect("/");
  }

  try {
    const response = await axios.get(`${API_BASE}/search.php`, {
      params: { s: query },
    });

    const drinks = response.data.drinks;

    if (!drinks) {
      // No results found — render page with a message
      return res.render("index", {
        cocktail: null,
        query,
        error: `No cocktails found for "${query}". Try another name!`,
      });
    }

    // Show the first result; pass the full list for "other results" sidebar
    const cocktail = formatCocktail(drinks[0]);
    cocktail.otherResults = drinks.slice(1, 6).map((d) => ({
      id: d.idDrink,
      name: d.strDrink,
      thumb: d.strDrinkThumb,
    }));

    res.render("index", { cocktail, query, error: null });
  } catch (err) {
    console.error("Search error:", err.message);
    res.render("index", {
      cocktail: null,
      query,
      error: "Something went wrong while searching. Please try again.",
    });
  }
});

// ─── GET /cocktail/:id ────────────────────────────────────────────────────────
// Look up a specific cocktail by its CocktailDB ID
app.get("/cocktail/:id", async (req, res) => {
  try {
    const response = await axios.get(`${API_BASE}/lookup.php`, {
      params: { i: req.params.id },
    });

    const drinks = response.data.drinks;
    if (!drinks) throw new Error("Not found");

    const cocktail = formatCocktail(drinks[0]);
    res.render("index", { cocktail, query: "", error: null });
  } catch (err) {
    console.error("Lookup error:", err.message);
    res.render("index", {
      cocktail: null,
      query: "",
      error: "Cocktail not found.",
    });
  }
});

// ─── GET /random ──────────────────────────────────────────────────────────────
// Explicit route to fetch a new random cocktail (called via AJAX or link)
app.get("/random", async (req, res) => {
  try {
    const response = await axios.get(`${API_BASE}/random.php`);
    const cocktail = formatCocktail(response.data.drinks[0]);
    res.render("index", { cocktail, query: "", error: null });
  } catch (err) {
    console.error("Random cocktail error:", err.message);
    res.render("index", {
      cocktail: null,
      query: "",
      error: "Could not load a random cocktail. Please try again.",
    });
  }
});

// ─── Helper: formatCocktail ───────────────────────────────────────────────────
// Extracts ingredients + measures from the flat CocktailDB structure
// (strIngredient1…15 / strMeasure1…15) into a clean array.
function formatCocktail(raw) {
  const ingredients = [];

  for (let i = 1; i <= 15; i++) {
    const ingredient = raw[`strIngredient${i}`];
    const measure = raw[`strMeasure${i}`];
    if (ingredient && ingredient.trim()) {
      ingredients.push({
        name: ingredient.trim(),
        measure: measure ? measure.trim() : "to taste",
      });
    }
  }

  return {
    id: raw.idDrink,
    name: raw.strDrink,
    category: raw.strCategory,
    alcoholic: raw.strAlcoholic,
    glass: raw.strGlass,
    instructions: raw.strInstructions,
    thumb: raw.strDrinkThumb,
    tags: raw.strTags ? raw.strTags.split(",") : [],
    ingredients,
    otherResults: [], // populated only on search
  };
}

app.listen(PORT, () => {
  console.log(`🍹 Cocktail Finder running at http://localhost:${PORT}`);
});
