import { useState } from "react";
import { Link } from "react-router-dom";
import { API_URL } from "../config";

export default function Home() {
  const [query, setQuery] = useState("");
  const [recipes, setRecipes] = useState([]);
  const [error, setError] = useState("");

  // fetch with useState in response to a user event
  const handleSearch = async () => {
    if (query.trim() === "") return;
    try {
      setError("");
      const response = await fetch(
        `${API_URL}/search.php?s=${encodeURIComponent(query)}`
      );
      if (!response.ok) throw new Error(`Request failed (${response.status})`);
      const data = await response.json();
      setRecipes(data.meals || []);
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div>
      <div className="search">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSearch()}
        />
        <button onClick={handleSearch}>SEARCH</button>
      </div>

      {error && <p className="error">{error}</p>}

      <div className="recipes">
        {recipes.map((recipe) => (
          <div className="card" key={recipe.idMeal}>
            <img src={recipe.strMealThumb} alt={recipe.strMeal} />
            <Link to={`/recipe/${recipe.idMeal}`}>{recipe.strMeal}</Link>
          </div>
        ))}
      </div>
    </div>
  );
}
