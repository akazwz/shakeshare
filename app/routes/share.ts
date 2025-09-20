import { redirect } from "react-router";
import type { Route } from "./+types/share";

export async function loader({ params, context }: Route.LoaderArgs) {
	const { id } = params;
	const kv = context.cloudflare.env.KV
	const content = await kv.get(id, {
		cacheTtl: 60 * 60 * 24,
	});
	if (!content) {
		throw redirect("/");
	}
	return new Response(content, {
		headers: {
			"Content-Type": "text/plain",
			"Content-Length": content.length.toString(),
		},
	});
}