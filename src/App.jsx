import GameCatalog from "./components/GameCatalog.jsx";
import { games } from "./data/games.js";

function App() {
  // TODO: dopracować układ strony (nagłówek, odstępy)

  return (
    <div className="container">
      <header className="app-header">
        <h1 className="app-title">A catalog of all known games in our universe.</h1>
      </header>
      <GameCatalog games={games} />
    </div>
  );
}

export default App;
