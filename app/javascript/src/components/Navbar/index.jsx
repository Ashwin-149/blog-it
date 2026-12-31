import React from "react";
import { NavLink } from "react-router-dom";
import { Button, Typography } from "neetoui";
import Logo from "assets/images/logo.svg";
import BlogitLogo from "./BlogitLogo";

const NavBar = () => (
  <header className="sticky top-0 z-20 w-full border-b border-[#2e3131] bg-[#1e2020]">
    <nav className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
      <NavLink className="flex items-center focus:outline-none" to="/">
        <img
          alt="Blog It"
          className="h-7 w-auto object-contain"
          src={Logo}
        />
      </NavLink>

      <div className="flex items-center gap-6">
        <NavLink
          exact
          activeClassName="text-white"
          className="text-gray-400 transition-colors hover:text-white"
          to="/posts"
        >
          <Typography style="body2" weight="medium">
            Posts
          </Typography>
        </NavLink>

        <Button
          className="border border-[#3f4242] bg-[#1e2020] text-white hover:bg-[#2a2d2d]"
          label="Create"
          size="small"
          style="text"
          to="/posts/create"
        />
      </div>
    </nav>
  </header>
);

export default NavBar;
