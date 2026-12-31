import React from "react";

import { Typography } from "@bigbinary/neetoui";
import dayjs from "dayjs";
import { Link } from "react-router-dom";

const Item = ({ slug, title, description, created_at }) => (
  <Link
    className="block rounded-xl border px-6 py-5 transition-colors hover:bg-gray-50"
    to={`/posts/${slug}`}
  >
    <div className="flex items-baseline justify-between gap-4">
      <Typography className="text-gray-900" style="h3" weight="semibold">
        {title}
      </Typography>
      <Typography className="flex-shrink-0 text-gray-500" style="body3">
        Created {dayjs(created_at).format("MMM D, YYYY")}
      </Typography>
    </div>
    <Typography
      className="mt-2 whitespace-pre-line leading-relaxed text-gray-600"
      style="body2"
    >
      {description}
    </Typography>
  </Link>
);

export default Item;
