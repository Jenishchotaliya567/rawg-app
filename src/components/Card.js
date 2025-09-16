import React, { useState, useEffect } from "react";
import "./Card.css";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";

function Card({ onSelectGame }) {
  const apiKey = process.env.REACT_APP_RAWG;
  
  const [data, setData] = useState([]);
  const apiUrl = `https://api.rawg.io/api/games?key=${apiKey}`;

  useEffect(() => {
    fetch(apiUrl)
      .then((res) => res.json())
      .then((res) => setData(res.results || []))
      .catch((err) => console.error(err));
  }, []);

  if (data.length === 0) return <div>Loading...</div>;

  return (
    <>
      <div className="info  text-light ">
        <div className="row">
          <div className="col-9">
            <div className="display-2" style={{ fontWeight: 800 }}>
              New and Trending{" "}
            </div>
          </div>
          <div className="col-3">
            <div class="d-flex align-items-center gap-2">
              <span>Display options:</span>
              
                  <Link to="/" style={{color:"#fff1f1ff",backgroundColor:"#535353ff"}} ><svg xmlns="http://www.w3.org/2000/svg" width="30" height="30" fill="currentColor" class="bi bi-columns" viewBox="0 0 16 16">
  <path d="M0 2a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H1a1 1 0 0 1-1-1zm8.5 0v8H15V2zm0 9v3H15v-3zm-1-9H1v3h6.5zM1 14h6.5V6H1z"/>
</svg>
                </Link>
              
              
                  <Link to="/bigcard" style={{color:"#fff1f1ff",backgroundColor:"#535353ff"}}> <svg xmlns="http://www.w3.org/2000/svg" width="30" height="30" fill="currentColor" class="bi bi-layout-text-sidebar-reverse" viewBox="0 0 16 16">
  <path d="M12.5 3a.5.5 0 0 1 0 1h-5a.5.5 0 0 1 0-1zm0 3a.5.5 0 0 1 0 1h-5a.5.5 0 0 1 0-1zm.5 3.5a.5.5 0 0 0-.5-.5h-5a.5.5 0 0 0 0 1h5a.5.5 0 0 0 .5-.5m-.5 2.5a.5.5 0 0 1 0 1h-5a.5.5 0 0 1 0-1z"/>
  <path d="M16 2a2 2 0 0 0-2-2H2a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2zM4 1v14H2a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1zm1 0h9a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H5z"/>
</svg>
                </Link>

    
            </div>
          </div>
        </div>
        <br />
        <div className="mt-0">Based on player count and release date</div>
      </div>
      <div className="container ">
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
                  <i class="bi bi-calendar"></i>Released: <span>{game.released}</span>
                </li>
                <li>
                  <i class="bi bi-star-fill"></i> Rating: <span>{game.rating}</span>
                </li>
                <li>
                  <i class="bi bi-controller"></i>Platforms:{" "}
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
export default Card;
