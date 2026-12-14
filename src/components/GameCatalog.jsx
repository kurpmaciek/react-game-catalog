import SearchBar from "./SearchBar.jsx";
import GameCard from "./GameCard.jsx";

function GameCatalog({ games }) {
  // TODO: dodać stan wyszukiwarki (useState)
  // TODO: przekazać searchText i onSearchChange do SearchBar
  // TODO: wyfiltrować gry po tytule (filter)

  return (
    <div className="game-catalog">
      <SearchBar />
      <div className="row game-list">
        <div className="col-12 col-md-6 col-lg-4">
          {
            games.map((game, id) => (
              <GameCard game={game} key={id}/>
            ))
          }
        </div>
      </div>
    </div>
  );
}

export default GameCatalog;
