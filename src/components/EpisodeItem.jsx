import { useState } from "react";

function EpisodeItem({title, rating, duration}) {
 
  return (
    <li className="episode">
      <span className="episode__title">{title}</span>
      <span className="episode__info">
        <span className="episode__rating">★ {rating}</span> · {duration} דק'
      </span>
    </li>
  );
}

export default EpisodeItem;