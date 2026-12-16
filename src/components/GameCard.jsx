import { useRef } from "react";

function GameCard({ game }) {
  var cardDetailsRef = useRef(null);
  var cardRef = useRef(null);

  var headerImage = `https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/${game.appID}${game.image}`;
  var storePage = `https://store.steampowered.com/app/${game.appID}`;

  return (
    <div className="card game-card small-span" ref={cardRef}>
      <div className="card-body">
        <h5 className="card-title game-card-title">{game.title}</h5>
        <img className="card-image game-card-image" src={headerImage}/>
        <button className="btn btn-primary btn-steampage" onClick={() => window.open(storePage)}>Strona steam</button>
        <button className="btn btn-outline-info btn-description" onClick={(e) => {
          if (cardDetailsRef.current.hidden) {
            cardDetailsRef.current.hidden = false;
            e.currentTarget.innerHTML = "↑";
            cardRef.current.className = "card game-card big-span";
          } else {
            cardDetailsRef.current.hidden = true;
            e.currentTarget.innerHTML = "↓";
            cardRef.current.className = "card game-card small-span";
          }
        }}>↓</button>
        <div className="game-card-details" ref={cardDetailsRef} hidden>
          <h6 className="game-card-genre"><span className="game-card-details-title">Gatunek:</span> {game.genre}</h6>
          <h6 className="game-card-year"><span className="game-card-details-title">Rok:</span> {game.year}</h6>
          <h6 className="game-card-price"><span className="game-card-details-title">Cena:</span> {game.price} zł</h6>
          <h6 className="game-card-description-header"><span className="game-card-details-title">Opis:</span></h6>
          <p className="game-card-description">{game.description}</p>
        </div>
      </div>
    </div>
  );
}

export default GameCard;
