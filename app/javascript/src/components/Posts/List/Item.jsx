import React from "react";

import { Typography } from "neetoui";
import { formatDate } from "utils/date";

const Item = ({ title, description, created_at: createdAt }) => (
  <article className="border-b border-gray-200 py-6">
    <Typography
      className="mb-2 text-2xl text-gray-900"
      style="h2"
      weight="semibold"
    >
      {title}
    </Typography>
    <Typography
      className="mb-2 line-clamp-2 max-w-4xl text-sm leading-relaxed text-gray-600"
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
