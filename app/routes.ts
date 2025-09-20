import { index, type RouteConfig, route } from "@react-router/dev/routes";

export default [
	index("routes/home.tsx"),
	route("api/share", "routes/api/share.ts"),
	route("s/:id", "routes/share.ts"),
] satisfies RouteConfig;
