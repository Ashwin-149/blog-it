import React from "react";

import { Button } from "@bigbinary/neetoui";
import { NavLink } from "react-router-dom";

import BlogitLogo from "./BlogitLogo";

const NavBar = () => (
  <header className="sticky top-0 z-20 w-full border-b border-nav-border bg-nav-dark">
    <nav className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
      <div className="flex items-center space-x-3">
        <NavLink className="flex items-center focus:outline-none" to="/">
          <BlogitLogo />
        </NavLink>
      </div>
      <Button
        className="rounded-md border border-nav-btn-border bg-nav-dark px-4 py-1.5 text-white hover:bg-nav-btn-hover"
        label="New post"
        size="small"
        style="text"
        to="/posts/create"
      />
    </nav>
  </header>
);

export default NavBar;
