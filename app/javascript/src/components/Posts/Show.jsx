import React, { useEffect, useState } from "react";

import postsApi from "apis/posts";
import Sidebar from "components/commons/Sidebar";
import logger from "js-logger";
import { Spinner, Typography } from "neetoui";
import { useParams } from "react-router-dom";

const Show = () => {
  const { slug } = useParams();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchPostDetails = async () => {
    try {
      const {
        data: { post: fetchedPost },
      } = await postsApi.show(slug);
      setPost(fetchedPost);
    } catch (error) {
      logger.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPostDetails();
  }, [slug]);

  if (loading) {
    return (
      <div className="flex h-screen w-screen overflow-hidden bg-white">
        <Sidebar />
        <main className="flex flex-1 items-center justify-center">
          <Spinner />
        </main>
      </div>
    );
  }

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-white">
      <Sidebar />
      <main className="flex-1 overflow-y-auto px-20 py-10">
        <div className="max-w-full pr-20">
          <Typography
            className="mb-6 text-4xl tracking-tight text-gray-900"
            style="h1"
            weight="bold"
          >
            {post?.title}
          </Typography>
          <Typography
            className="whitespace-pre-line text-base leading-relaxed text-gray-700"
            style="body1"
          >
            {post?.description}
          </Typography>
        </div>
      </main>
    </div>
  );
};

export default Show;
