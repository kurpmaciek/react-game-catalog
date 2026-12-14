import { useRef } from "react";

function GameCard({ game }) {
  // TODO: wyświetlić obraz, gatunek, rok, cenę i opis gry

  var cardDetailsRef = useRef(null);

  var headerImage = `https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/${game.appID}${game.image}`;
  var storePage = `https://store.steampowered.com/app/${game.appID}`;

  return (
    <div className="card game-card">
      <div className="card-body">
        <img className="card-image game-card-image" src={headerImage}/>
        <h5 className="card-title game-card-title">{game.title}</h5>
        <button className="btn btn-primary" onClick={() => window.open(storePage)}>Strona steam</button>
        <button className="btn btn-primary btn-description" onClick={(e) => {
          if (cardDetailsRef.current.hidden) {
            cardDetailsRef.current.hidden = false;
            e.currentTarget.innerHTML = "↑";
          } else {
            cardDetailsRef.current.hidden = true;
            e.currentTarget.innerHTML = "↓";
          }
        }}>↓</button>
        <div className="card-details" ref={cardDetailsRef} hidden>
          <h6 className="card-game-genre">Gatunek: {game.genre}</h6>
          <h6 className="card-game-year">Rok: {game.year}</h6>
          <h6 className="card-game-price">Cena: {game.price} zł</h6>
          <h6 className="card-game-description-header">Opis:</h6>
          <p className="card-game-description">{game.description}</p>
        </div>
      </div>
    </div>
  );
}

export default GameCard;
