import React, { useState, useEffect } from "react";
import "./Bigcard.css";
import { Link } from "react-router-dom";
import "bootstrap-icons/font/bootstrap-icons.css";

function Bigcard() {
  const [data, setData] = useState([]);
  const apiUrl = `https://api.rawg.io/api/games?key=a3bf9e4cb75542c2aeec97788625ca74`;

  useEffect(() => {
    fetch(apiUrl)
      .then((res) => res.json())
      .then((res) => setData(res.results || []))
      .catch((err) => console.error(err));
  }, []);

  if (data.length === 0) {
    return <div className="text-center text-light py-5">Loading...</div>;
  }

  return (
    <>
      <div className="row">
        <div className="col-9">
          <div className="display-2" style={{ fontWeight: 800 }}>
            New and Trending{" "}
          </div>
        </div>
        <div className="col-3">
          <div className="d-flex align-items-center gap-2">
            <span>Display options:</span>

            <Link
              to="/Home"
              style={{ color: "#fff1f1ff", backgroundColor: "#535353ff" }}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="30"
                height="30"
                fill="currentColor"
                class="bi bi-columns"
                viewBox="0 0 16 16"
              >
                <path d="M0 2a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H1a1 1 0 0 1-1-1zm8.5 0v8H15V2zm0 9v3H15v-3zm-1-9H1v3h6.5zM1 14h6.5V6H1z" />
              </svg>
            </Link>

            <Link
              to="/bigcard"
              style={{ color: "#fff1f1ff", backgroundColor: "#535353ff" }}
            >
              {" "}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="30"
                height="30"
                fill="currentColor"
                class="bi bi-layout-text-sidebar-reverse"
                viewBox="0 0 16 16"
              >
                <path d="M12.5 3a.5.5 0 0 1 0 1h-5a.5.5 0 0 1 0-1zm0 3a.5.5 0 0 1 0 1h-5a.5.5 0 0 1 0-1zm.5 3.5a.5.5 0 0 0-.5-.5h-5a.5.5 0 0 0 0 1h5a.5.5 0 0 0 .5-.5m-.5 2.5a.5.5 0 0 1 0 1h-5a.5.5 0 0 1 0-1z" />
                <path d="M16 2a2 2 0 0 0-2-2H2a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2zM4 1v14H2a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1zm1 0h9a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H5z" />
              </svg>
            </Link>
          </div>
        </div>
      </div>
      <div className="bigcard-grid ">
        {data.map((game) => (
          <div key={game.id} className="bigcard-box">
            <div className="card bg-dark text-light shadow-lg border-0 w-100 h-100 properties-items adv">
              <img
                src={game.background_image}
                alt={game.name}
                className="card-img-top rounded-top"
              />
              <div className="card-body">
                <h5 className="card-title fw-bold">{game.name}</h5>
                <div className="mb-2">
                  {game.genres?.map((genre) => (
                    <span key={genre.id} className="badge bg-secondary me-1">
                      {genre.name}
                    </span>
                  ))}
                </div>
                <ul className="list-unstyled mb-2">
                  <li>
                    <i className="bi bi-calendar-event me-2"></i>
                    Released: <span>{game.released}</span>
                  </li>
                  <li>
                    <i className="bi bi-star-fill text-warning me-2"></i>
                    Rating: <span>{game.rating}</span>
                  </li>
                  <li>
                    <i class="bi bi-controller"></i>
                    Platforms:{" "}
                    <span>
                      {game.platforms
                        ?.map((p) => p.platform.name)
                        .slice(0, 3)
                        .join(", ")}
                    </span>
                  </li>
                </ul>
                <Link
                  to={`/info/${game.id}`}
                  className="btn btn-outline-primary btn-sm rounded-pill"
                >
                  View Details
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

export default Bigcard;
