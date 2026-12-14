import { useEffect, useState } from "react";

function GameCard({ game }) {
  // TODO: wyświetlić obraz, gatunek, rok, cenę i opis gry
  const [imgSrc, setImgSrc] = useState("/public/images/placeholder.svg");
  useEffect(() => {
    const baseUrl = "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/"
    fetch(`${baseUrl + game.appID}/${game.image}`).then(res => res.blob()).then(blob => setImgSrc(URL.createObjectURL(blob)))
  }, [])

  return (
    <div className="card game-card">
      <div className="card-body">
        <h5 className="card-title game-card-title">{game.title}</h5>
        <img src={imgSrc} alt="game-card-image" className="game-card-image" />
        <p>Genre: {game.genre}</p>
        <p>Year of release: {game.year}</p>
        <p>Price: ${game.price}</p>
        <button className="btn btn-primary">Szczegóły</button>
      </div>
    </div>
  );
}

export default GameCard;
