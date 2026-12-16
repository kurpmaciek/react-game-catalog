import { useRef } from "react";

function GameCard({ game }) {
  var cardDetailsRef = useRef(null);
  var cardRef = useRef(null);

  var headerImage = `${game.image}`;
  var storePage = `https://store.steampowered.com/app/${game.appID}`;

  return (
    <div className="card game-card small-span" ref={cardRef}>
      <div className="card-body">
        <h5 className="card-title game-card-title">{game.title}</h5>
        <img className="card-img-bottom game-card-image" src={headerImage}/>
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

        <ul className="list-group game-card-details" hidden ref={cardDetailsRef}>
          <li className="list-group-item"><span className="game-card-details-title">Gatunek:</span> {game.genre}</li>
          <li className="list-group-item"><span className="game-card-details-title">Rok:</span> {game.year}</li>
          <li className="list-group-item"><span className="game-card-details-title">Cena:</span> {game.price}zł</li>
          <li className="list-group-item"><span className="game-card-details-title">AppID: </span>{game.appID}</li>
          <li className="list-group-item">
            <span className="game-card-details-title">Opis:</span>
            <p className="game-card-description">{game.description}</p>
          </li>
        </ul>
      </div>
    </div>
  );
}

export default GameCard;
