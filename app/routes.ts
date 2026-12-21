import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  index("routes/home.tsx"),
  route("get-started", "routes/get-started.tsx"),
  route("docs", "routes/docs.tsx", [
    index("routes/docs-index.tsx"),
    route(":slug", "routes/article.tsx"),
  ]),
  route("*", "routes/not-found.tsx"),
] satisfies RouteConfig;
