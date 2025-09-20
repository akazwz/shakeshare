import { customAlphabet } from "nanoid";
import { z } from "zod";
import type { Route } from "./+types/share";

export async function action({ request, context }: Route.ActionArgs) {
	const schema = z.object({
		text: z.string(),
	});
	const data = schema.parse(await request.json());
	const kv = context.cloudflare.env.KV;

	const id = customAlphabet("abcdefghijklmnopqrstuvwxyz0123456789", 7)();
	await kv.put(id, data.text);

	return Response.json({ id });
}
