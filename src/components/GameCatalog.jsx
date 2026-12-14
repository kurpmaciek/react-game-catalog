import SearchBar from "./SearchBar.jsx";
import GameCard from "./GameCard.jsx";

import { useState } from "react";

function GameCatalog({ games }) {
  var [searchTerm, setSearchTerm] = useState("");

  return (
    <div className="game-catalog">
      <SearchBar searchText={searchTerm} onSearchChange={(e)=>{setSearchTerm(e.target.value)}}/>
      <div className="row game-list">
        <div className="col-12 col-md-6 col-lg-4">
          {
            games.filter(g => searchInTitle(g.title, searchTerm)).map((game, id) => (
              <GameCard game={game} key={id}/>
            ))
          }
        </div>
      </div>
    </div>
  );
}

function searchInTitle(title, searchText) {
  searchText = searchText.split(" ");
  for (let i in searchText) {
    var word = searchText[i];
    console.log(word);
    if (!title.toLowerCase().includes(word.toLowerCase())) return false;
  }
  return true;
}

export default GameCatalog;
