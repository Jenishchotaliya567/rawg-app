import React from "react";
import { Link } from "react-router-dom";
import { useState } from "react";
import "./Navbar.css";
import { Bell, Plus, MoreHorizontal } from "lucide-react";

export const Navbar = () => {
  const [query, setQuery] = useState("");

  const handleKeyDown = (event) => {
    if (event.altKey && event.key === "Enter") {
      if (query.trim() !== "") {
        window.open(
          `https://www.google.com/search?q=${encodeURIComponent(query)}`,
          "_blank"
        );
      }
    }
  };

  return (
    <>
      <nav className="navbar navbar-expand-lg mb-5">
        <div className="container-fluid mt-2">
          <form className="d-flex mx-auto search-box col-5">
            <input
              className="form-control me-2 "
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={handleKeyDown}
              type="search"
              placeholder="Search 500,000+ games                                                                                        altr+enter"
            />
          </form>
          <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
            <div className="circle-icon">JC</div>
            <div>My Library</div>
            <div
              style={{
                display: "flex",
                gap: "15px",
                alignItems: "center",
                fontWeight: 1000,
              }}
            >
              <Link to="#" style={{ color: "white", textDecoration: "none" }}>
                <Bell size={24} />
              </Link>

              <Link to="#" style={{ color: "white", textDecoration: "none" }}>
                <Plus size={24} />
              </Link>

              <Link to="#" style={{ color: "white", textDecoration: "none" }}>
                API
              </Link>

             <div class="dropdown">
    <div class="dropdown-toggle"><MoreHorizontal size={24} /></div>
    <div class="dropdown-menu">
      <a href="#">Option 1</a>
      <a href="#">Option 2</a>
      <a href="#">Option 3</a>
    </div>
  </div>
            </div>
          </div>
        </div>
      </nav>
    </>
  );
};
