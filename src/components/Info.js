import React, { useState, useEffect } from "react";
import "./info.css";
import { useParams, useNavigate } from "react-router-dom";
import "bootstrap-icons/font/bootstrap-icons.css";
import { Radius } from "lucide-react";
import RelatedGames from "./RelatedGames";
const apiKey = process.env.REACT_APP_RAWG;
function GameInfo() {
  const { gameId } = useParams();
  const navigate = useNavigate();
  const [game, setGame] = useState(null);
  const [gameSS, setGameSS] = useState(null);
  const [loading, setLoading] = useState(true);
  const [opacity, setOpacity] = useState(0.4);
  
  const apiUrl = `https://api.rawg.io/api/games/${gameId}?key=${apiKey}`;
  const screenshotApiUrl = `https://api.rawg.io/api/games/${gameId}/screenshots?key=${apiKey}`;
  const [videos, setVideos] = useState([]);
  const [hoveredVideo, setHoveredVideo] = useState(null);
  const youtubeApiUrl = `https://api.rawg.io/api/games/${gameId}/youtubes?key=${apiKey}`;

  useEffect(() => {
    fetch(youtubeApiUrl)
      .then((res) => res.json())
      .then((data) => {
        if (data.results) setVideos(data.results);
      })
      .catch((err) => console.error(err));
  }, [gameId]);

  useEffect(() => {
    fetch(apiUrl)
      .then((res) => res.json())
      .then((data) => setGame(data))
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));

    fetch(screenshotApiUrl)
      .then((res) => res.json())
      .then((data) => setGameSS(data.results))
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, [gameId]);
  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const maxScroll =3000; 
      const newOpacity = Math.max(0, 0.4 - scrollTop / maxScroll);
      setOpacity(newOpacity);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (loading) return <div>Loading game info...</div>;
  if (!game) return <div>No game info found</div>;
  if (!gameSS) return <div>No Screenshot of game found</div>;

  return (
    <>
      <div style={{ position: "relative", minHeight: "100vh" }}>
        <div
          style={{
             position: "fixed",
            top: 0,
            left: 0,
            width: "100%",
            height: "100vh",
            backgroundImage: `url(${game.background_image})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            opacity: opacity,
            zIndex: -1,
            pointerEvents: "none",
            transition: "opacity 0.2s ease-out",
          }}
        ></div>
        <div className="container-fluid">
          <div className="row">
            <div className="col-12">
              <div
                className="banner"
                style={{
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }}
              ></div>
            </div>
          </div>
          <div className="row game-page">
            <div className="col-lg-6 col-md-12 game-info">
              <div className="game-title display-2"></div>

              <div className="row">
                <div className="row mb-3">
                  <div className="col-6">
                    <div
                      className="game-title display-4"
                      style={{ fontWeight: 800 }}
                    >
                      {game.name}
                    </div>
                  </div>
                </div>
                <div className="row mb-3">
                  <div className="col-12 d-flex flex-wrap gap-2">
                    <a href="#" className="action-button addmygames">
                      Add to My games
                      <span className="icon">
                        <i className="bi bi-plus-lg"></i>
                      </span>
                    </a>
                    <a
                      href="#"
                      className="action-button ms-2 outline whishlist"
                    >
                      Add to Wishlist 468
                      <span className="icon">
                        <i className="bi bi-gift"></i>
                      </span>
                    </a>
                    <a
                      href="#"
                      className="action-button ms-2 outline collection"
                    >
                      Save to Collection
                      <span className="icon">
                        <i className="bi bi-folder2"></i>
                      </span>
                    </a>
                  </div>
                </div>
                <div className="col-6">
                  <div className="row game-stats">
                    <div className="col-4 stat-item exceptional">
                      <span className="stat-label">Exceptional <i className="bi bi-target"></i></span>
                      <span className="stat-sub">353 RATINGS</span>
                    </div>
                    <div className="col-4 stat-item">
                      <span className="stat-number">#289</span>
                      <span className="stat-sub">RPG</span>
                    </div>
                    <div className="col-4 stat-item">
                      <span className="stat-number">#1</span>
                      <span className="stat-sub">TOP 2025</span>
                    </div>
                  </div>
                  <div className="row game-stats mt-3">
                    <div className="col-4 exceptional whishlist">
                      Rating: {game.rating}
                    </div>
                    <div className="col-4 rank whishlist">
                      {game.genres.map((genre) => (
                        <span key={genre.id}>{genre.name} </span>
                      ))}
                    </div>
                    <div className="col-4 top whishlist">
                      Released: {game.released}
                    </div>
                  </div>
                  <div className="row vstack">
                    <div className="col">
                      <div className="about ">
                        <h2>About</h2>
                        <p
                          dangerouslySetInnerHTML={{ __html: game.description }}
                        />
                      </div>
                    </div>
                    <div className="row">
                      <div className="col">
                        <div>
                          <div>
                            <h6>Platforms</h6>
                            <div style={{ fontSize: "14px" }}>
                              {game.platforms?.map((p) => (
                                <span key={p.platform.id}>
                                  {p.platform.name}{" "}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="col ">
                        <div>
                          <h6>Metascore</h6>
                          <div
                            className="metascore"
                            style={{ fontSize: "14px" }}
                          >
                            {game.metacritic || "N/A"}
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="row my-4">
                      <div className="col">
                        <h6>Genres</h6>
                        <div className="" style={{ fontSize: "14px" }}>
                          {game.genres.map((genre) => (
                            <span key={genre.id}>{genre.name} </span>
                          ))}
                        </div>
                      </div>
                      <div className="released-date col">
                        <div className="">
                         <h6> Released:</h6>
                          <div style={{ fontSize: "14px" }}>
                            {game.released}
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="row my-4">
                      <div className="col">
                        <div className="developer">
                          <h6>Developers</h6>
                          <div style={{ fontSize: "14px" }}>
                            {game.developers?.map((dev) => (
                              <span key={dev.id} className="me-2">
                                {dev.name}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                      <div className="col">
                        <div className="publisher">
                          <h6>Publishers</h6>
                          <u>
                            <div
                              style={{
                                fontSize: "14px",
                                textDecoration: "underline",
                              }}
                            >
                              {game.publishers?.map((tags) => (
                                <span key={tags.id} className="me-2">
                                  {tags.name}
                                </span>
                              ))}
                            </div>
                          </u>
                        </div>
                      </div>
                    </div>
                    <div className="row">
                      <div className="col">
                        <div className="tags">
                          <h6>tags</h6>
                          <div style={{ fontSize: "14px" }}>
                            {game.tags?.map((pub) => (
                              <span key={pub.id} className="me-2">
                                {pub.name}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="col-6">
                  <div className="row ">
                    <div className="col">
                      <div
                        style={{
                          display: "flex",
                          gap: "20px",
                          flexWrap: "wrap",
                        }}
                      >
                        {videos.map((video) => (
                          <div
                            key={video.id}
                            style={{
                              width: "320px",
                              height: "180px",
                              position: "relative",
                            }}
                            onMouseEnter={() => setHoveredVideo(video.id)}
                            onMouseLeave={() => setHoveredVideo(null)}
                          >
                            {hoveredVideo === video.id ? (
                              <iframe
                                width="320"
                                height="180"
                                src={`https://www.youtube.com/embed/${video.external_id}?autoplay=1&mute=1`}
                                title={video.name}
                                frameBorder="0"
                                allow="autoplay; encrypted-media"
                                allowFullScreen
                              ></iframe>
                            ) : (
                              <img
                                src={`https://img.youtube.com/vi/${video.external_id}/hqdefault.jpg`}
                                alt={video.name}
                                style={{
                                  width: "100%",
                                  height: "100%",
                                  cursor: "pointer",
                                }}
                              />
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                    <div className="row">
                      <div className="col">
                        <div className="ss">
                          {gameSS?.map((screenShot) => (
                            <div
                              className="thumb"
                              key={screenShot.id}
                              style={{ breakInside: "avoid" }}
                            >
                              <img
                                src={screenShot.image}
                                alt="thumbnail"
                                style={{
                                  height: "150px",
                                  width: "100%",
                                  maxWidth: "200px",
                                  objectFit: "cover",
                                  display: "block",
                                  marginBottom: "20px",
                                  borderRadius: "15px",
                                }}
                              />
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                    <div className="row">
                      <div className="  col align-self-center text-center my-4 w-100">
                        <div className="edit-game-info-btn"
                          
                        >
                          <i class="bi bi-pencil-square"></i> &nbsp;Edit the
                          game info{" "}
                        </div>
                      </div>
                    </div>
                    <div className="row">
                      <div className="col where-to-buy ">
                        <h6 className="mb-3 align-self-center text-center">
                          Where to buy
                        </h6>
                        <div
                          className="d-flex flex-wrap gap-2 text-center "
                          style={{ columnCount: 1 }}
                        >
                          {game.stores?.map((store) => (
                            <div
                              key={store.id}
                              className="btn btn-dark store-btn w-100"
                              type="button"
                            >
                              {store.store.name}
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                    <div className="row">
                      <div className="col reqirements">
                        <h6 className="mb-3 mt-4">Minimum Requirements</h6>
                        <div
                          dangerouslySetInnerHTML={{
                            __html: game.platforms[0].requirements.minimum,
                          }}
                        />
                        <h6 className="mb-3 mt-4">Recommended Requirements</h6>
                        <div
                          dangerouslySetInnerHTML={{
                            __html: game.platforms[0].requirements.recommended,
                          }}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div style={{ position: "relative", zIndex: 2, padding: "20px" }}>
          <RelatedGames gameId={gameId} />
        </div>
      </div>
    </>
  );
}

export default GameInfo;
