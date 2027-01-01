import React, { useState, useEffect } from "react";

import { NoData, Spinner, Typography } from "@bigbinary/neetoui";
import { either, isEmpty, isNil } from "ramda";

import Item from "./Item";

import postsApi from "../../../apis/posts";
import Sidebar from "../../commons/Sidebar";

const List = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchPosts = async () => {
    try {
      const {
        data: { posts },
      } = await postsApi.fetch();
      setPosts(posts);
    } catch (error) {
      logger.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  if (loading) {
    return (
      <div className="flex h-screen w-screen overflow-hidden bg-white">
        <Sidebar />
        <div className="flex flex-1 items-center justify-center">
          <Spinner />
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-white">
      <Sidebar />
      <main className="flex-1 overflow-y-auto px-12 py-10">
        <Typography
          className="mb-8 text-3xl tracking-tight text-gray-900"
          style="h1"
          weight="bold"
        >
          Blog posts
        </Typography>
        {either(isNil, isEmpty)(posts) ? (
          <NoData title="You have not created any posts yet." />
        ) : (
          <div className="divide-y divide-gray-200">
            {posts.map(post => (
              <Item key={post.id} {...post} />
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default List;
