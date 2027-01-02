import React from "react";

import { Typography } from "neetoui";
import { Link } from "react-router-dom";
import { formatDate } from "utils/date";

const Item = ({ title, description, created_at: createdAt, slug }) => (
  <article className="border-b border-gray-200 py-6">
    <Link className="inline-block w-full hover:underline" to={`/posts/${slug}`}>
      <Typography
        className="mb-2 text-2xl text-gray-900"
        style="h2"
        weight="semibold"
      >
        {title}
      </Typography>
    </Link>
    <Typography
      className="mb-2 line-clamp-2 text-sm leading-relaxed text-gray-600"
      style="body2"
    >
      {description}
    </Typography>
    <Typography className="text-xs text-gray-400" style="body3">
      {formatDate(createdAt)}
    </Typography>
  </article>
);

export default Item;
