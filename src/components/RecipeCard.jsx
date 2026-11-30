import React from "react";
import { Clock3 } from "lucide-react";
import { Link } from "react-router-dom";
import FavoriteButton from "./FavoriteButton";
import RecipeImage from "./RecipeImage";

export default function RecipeCard({ recipe, favorite, onToggleFavorite, headingLevel = 3 }) {\n  const RecipeHeading = headingLevel === 2 ? "h2" : "h3";
  return (
    <article className="recipe-card">
      <div className="recipe-card-header">
        <RecipeImage src={recipe.image} alt={recipe.title} className="recipe-card-photo" />
        <FavoriteButton active={favorite} onClick={() => onToggleFavorite(recipe.id)} />
      </div>

      <div className="recipe-card-body">
        <div className="tag-row">
          {recipe.tags.slice(0, 2).map((tag) => (
            <span key={tag} className="tag-pill">{tag}</span>
          ))}
        </div>

        <Link to={`/receitas/${recipe.id}`} className="recipe-link">
          <RecipeHeading>{recipe.title}</RecipeHeading>
        </Link>

        <div className="recipe-meta">
          <span><Clock3 size={14} /> {recipe.time} min</span>
          <span>{recipe.texture}</span>
          <span>{recipe.difficulty}</span>
        </div>
      </div>
    </article>
  );
}

