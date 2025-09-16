import React from "react";

import { Navbar } from "./Navbar";
import { Outlet, Link } from "react-router-dom";
import { Sidebar } from "./Sidebar";


export const Home = () => {
  return (
    <div>
      <Navbar />
      <div className="container-app">
        <Sidebar/>
        <main className="main-content w-80">
          <div>
             <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
};
