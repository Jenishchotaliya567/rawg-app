import React from "react";
import { Link } from "react-router-dom";
import "./Sidebar.css";
import 'bootstrap-icons/font/bootstrap-icons.css';
export const Sidebar = () => {
  return (
    <div className="sidebar d-flex flex-column">
      <h3 className="text-white fw-bold mt-3" style={{ fontSize: "15px" }}>
        R A W G
      </h3>

      <div className="home d-flex flex-column mt-3">
        <Link className="text-white fw-bold fs-5 mb-2 d-flex align-items-center link mt-5" to="/">
          <i className="bi bi-house-door me-2"></i>Home
        </Link>
        <Link className="text-white fw-bold fs-5 mb-2 d-flex align-items-center link" to="#">
          <i className="bi bi-chat-square-text me-2"></i> Reviews
        </Link>
        <Link
          to="/Home"
          className="d-flex align-items-center text-white fw-bold fs-5"
          style={{ cursor: "pointer" }}
        >
          <div className="link"><i className="bi bi-person-circle me-2 "></i>  Jenish_567&nbsp; </div>
          <div className="circle-icon ms-2">JC</div>
        </Link>
      </div>

      <h6 className="mt-4 text-white">New & Trending</h6>
      <a href="#" className="text-decoration-none d-block mb-2 d-flex align-items-center">
        <i className="bi bi-star-fill me-2"></i> New Releases
      </a>
      <a href="#" className="text-decoration-none d-block mb-2 d-flex align-items-center">
        <i className="bi bi-calendar-event me-2"></i> Last 30 Days
      </a>
      <a href="#" className="text-decoration-none d-block mb-2 d-flex align-items-center">
        <i className="bi bi-lightning-fill me-2"></i> This Week
      </a>
      <a href="#" className="text-decoration-none d-block mb-2 d-flex align-items-center">
        <i className="bi bi-arrow-right-circle me-2"></i> Next Week
      </a>

      <h6 className="mt-4 text-white">Top</h6>
      <a href="#" className="text-decoration-none d-block mb-2 d-flex align-items-center">
        <i className="bi bi-trophy-fill me-2"></i> Top 2024
      </a>
      <a href="#" className="text-decoration-none d-block mb-2 d-flex align-items-center">
        <i className="bi bi-award-fill me-2"></i> Best of the Year
      </a>
      <a href="#" className="text-decoration-none d-block mb-2 d-flex align-items-center">
        <i className="bi bi-bar-chart-line-fill me-2"></i> Popular in 2024
      </a>

      <h6 className="mt-4 text-white">Browse</h6>
      <a href="#" className="text-decoration-none d-block mb-2 d-flex align-items-center">
        <i className="bi bi-controller me-2"></i> Platforms
      </a>
      <a href="#" className="text-decoration-none d-block mb-2 d-flex align-items-center">
        <i className="bi bi-book me-2"></i> Genres
      </a>
      <a href="#" className="text-decoration-none d-block mb-2 d-flex align-items-center">
        <i className="bi bi-shop me-2"></i> Stores
      </a>
    </div>
  );
};
