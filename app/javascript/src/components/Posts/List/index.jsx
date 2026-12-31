import React, { useState, useEffect } from "react";

import { Tag, Typography } from "@bigbinary/neetoui";
import { isNil, isEmpty, either } from "ramda";

import Item from "./Item";

import postsApi from "../../../apis/posts";
import NavBar from "../../Navbar";

const List = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchPosts = async () => {
    try {
      const {
        data: { posts },
      } = await postsApi.fetch();
      setPosts(posts);
      setLoading(false);
    } catch (error) {
      logger.error(error);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-canvas">
        <Typography className="text-ink-secondary" style="body1">
          Loading...
        </Typography>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-canvas">
      <NavBar />
      <main className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="mb-6 flex items-center justify-between">
          <Typography
            className="text-3xl text-ink-primary"
            style="h1"
            weight="bold"
          >
            Blogs
          </Typography>
          <Tag
            className="rounded-full border-0 bg-badge-bg px-3 py-1 text-xs font-medium text-badge-text"
            label={`${posts.length} ${posts.length === 1 ? "post" : "posts"}`}
            style="success"
          />
        </div>
        {either(isNil, isEmpty)(posts) ? (
          <Typography
            className="py-10 text-center text-ink-secondary"
            style="body1"
          >
            You have not created any posts yet.
          </Typography>
        ) : (
          <div className="flex flex-col space-y-4">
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
