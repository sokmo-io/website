import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  index("routes/home.tsx"),
  route("get-started", "routes/get-started.tsx"),
  route("docs", "routes/docs.tsx", [
    index("routes/docs-index.tsx"),
    route(":slug", "routes/article.tsx"),
  ]),
  route("changelog", "routes/changelog.tsx"),
  route("privacy", "routes/policy.tsx", { id: "privacy" }),
  route("privacy/ms", "routes/policy.tsx", { id: "privacy-ms" }),
  route("terms", "routes/policy.tsx", { id: "terms" }),
  route("security", "routes/policy.tsx", { id: "security" }),
  route("*", "routes/not-found.tsx"),
] satisfies RouteConfig;
