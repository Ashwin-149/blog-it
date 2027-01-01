import React, { useState, useEffect } from "react";

import postsApi from "apis/posts";
import Sidebar from "components/commons/Sidebar";
import { Button, NoData, Spinner, Typography } from "neetoui";
import { either, isEmpty, isNil } from "ramda";
import { useTranslation } from "react-i18next";

import Item from "./Item";

const List = () => {
  const { t } = useTranslation();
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
        <div className="mb-8 flex items-center justify-between">
          <Typography
            className="text-4xl tracking-tight text-gray-900"
            style="h1"
            weight="bold"
          >
            {t("posts.title")}
          </Typography>
          <Button
            className="bg-black text-white hover:bg-gray-900"
            label={t("posts.addNew")}
            style="primary"
            to="/posts/new"
          />
        </div>
        {either(isNil, isEmpty)(posts) ? (
          <NoData title={t("posts.empty")} />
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
