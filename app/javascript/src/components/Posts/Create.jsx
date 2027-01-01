import React from "react";

import postsApi from "apis/posts";
import Sidebar from "components/commons/Sidebar";
import logger from "js-logger";
import { Typography } from "neetoui";
import { useTranslation } from "react-i18next";
import { useHistory } from "react-router-dom";

import Form from "./Form";

const Create = () => {
  const { t } = useTranslation();
  const history = useHistory();

  const handleSubmit = async values => {
    try {
      await postsApi.create(values);
      history.push("/home");
    } catch (error) {
      logger.error(error);
    }
  };

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-white">
      <Sidebar />
      <main className="flex-1 overflow-y-auto px-12 py-10">
        <Typography
          className="mb-8 text-4xl tracking-tight text-gray-900"
          style="h1"
          weight="bold"
        >
          {t("posts.create.title")}
        </Typography>
        <div className="w-full rounded-xl border border-gray-200 bg-white p-8">
          <Form handleSubmit={handleSubmit} />
        </div>
      </main>
    </div>
  );
};

export default Create;
