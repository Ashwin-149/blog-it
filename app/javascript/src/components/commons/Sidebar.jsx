import React from "react";

import { Book, Edit, List as ListIcon } from "neetoicons";
import { Avatar } from "neetoui";
import { NavLink } from "react-router-dom";

const Sidebar = () => (
  <aside className="flex h-screen w-14 flex-shrink-0 flex-col items-center justify-between border-r border-gray-200 bg-white py-4">
    <div className="flex w-full flex-col items-center space-y-4">
      <NavLink
        exact
        activeClassName="bg-black text-white hover:bg-black hover:text-white"
        className="flex h-9 w-9 items-center justify-center rounded-lg text-gray-500 transition-colors hover:bg-gray-100 hover:text-gray-900"
        to="/home"
      >
        <Book size={20} />
      </NavLink>
      <NavLink
        exact
        activeClassName="bg-black text-white hover:bg-black hover:text-white"
        className="flex h-9 w-9 items-center justify-center rounded-lg text-gray-400 transition-colors hover:bg-gray-100 hover:text-gray-900"
        to="/posts"
      >
        <ListIcon size={20} />
      </NavLink>
      <NavLink
        exact
        activeClassName="bg-black text-white hover:bg-black hover:text-white"
        className="flex h-9 w-9 items-center justify-center rounded-lg text-gray-400 transition-colors hover:bg-gray-100 hover:text-gray-900"
        to="/posts/new"
      >
        <Edit size={20} />
      </NavLink>
    </div>
    <Avatar size="small" user={{ name: "Ashwin" }} />
  </aside>
);

export default Sidebar;
