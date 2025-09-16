import React, { useState, useEffect } from "react";
import "./Card.css";
import { Link, useParams } from "react-router-dom";
function ReletedGames ({ onSelectGame }) {
  const [data, setData] = useState([]);
    const { gameId } = useParams();
  const game = { id: gameId }; 
  const apiUrl = `https://api.rawg.io/api/games/${game.id}/game-series?key=a3bf9e4cb75542c2aeec97788625ca74`;

  useEffect(() => { 
    fetch(apiUrl)
      .then((res) => res.json())
      .then((res) => setData(res.results || []))
      .catch((err) => console.error(err));
  }, []); 

  if (data.length === 0) return <div>Loading...</div>;

  return (  

     <>
        <div className="ReletedGames container text-light mt-5 mb-3">
          <h1>Releted Games </h1>
        </div>
        <div className="container card-grid">
          {data.map((game) => (
            <div className="box" key={game.id}>
              <img src={game.background_image} alt={game.name} />
              <div className="content">
                <h2
                  style={{ cursor: "pointer", color: "#60a5fa" }}
                  onClick={() => onSelectGame && onSelectGame(game.id)}
                >
                  {game.name}
                </h2>
                <div>
                  {game.genres?.map((genre) => (
                    <span key={genre.id}>{genre.name}</span>
                  ))}
                </div>
                <ul>
                  <li>
                    Released: <span>{game.released}</span>
                  </li>
                  <li>
                    Rating: <span>{game.rating}</span>
                  </li>
                  <li>
                    Platforms:{" "}
                    <span>
                      {game.platforms
                        ?.map((p) => p.platform.name)
                        .slice(0, 3)
                        .join(", ")}
                    </span>
                  </li>
                </ul>
                <Link to={`/info/${game.id}`}>View Details</Link>
              </div>
            </div>
          ))}
        </div>
     </>
  );
}

export default ReletedGames;