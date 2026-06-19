/** Passy: GET /v1/models → openai-completions. PASSY_API_KEY; optional PASSY_BASE_URL. Use /model to pick (searchable). */
import type { ExtensionAPI } from "@earendil-works/pi-coding-agent";

const PROVIDER = "passy";
const KEY_ENV = "PASSY_API_KEY";
const BASE = (process.env.PASSY_BASE_URL?.trim() || "https://api.passy.ai/v1").replace(/\/+$/, "");
const CTX = 128_000;

export default async function (pi: ExtensionAPI) {
	const key = process.env[KEY_ENV]?.trim();
	let rows: { id: string; name?: string; context_length?: number; context_window?: number; providers?: { reasoning?: boolean }[] }[] = [];
	try {
		const r = await fetch(`${BASE}/models`, {
			headers: key ? { Authorization: `Bearer ${key}` } : undefined,
		});
		if (r.ok) {
			const { data } = (await r.json()) as { data?: typeof rows };
			if (Array.isArray(data)) rows = data.filter((m) => key || !m.id.startsWith("byok/"));
		}
	} catch {
		/* noop */
	}
	if (!rows.length) return;

	pi.unregisterProvider(PROVIDER);
	pi.registerProvider(PROVIDER, {
		baseUrl: BASE,
		apiKey: "$PASSY_API_KEY",
		...(key ? { headers: { Authorization: `Bearer ${key}` } } : {}),
		api: "openai-completions",
		models: rows.map((m) => ({
			id: m.id,
			name: m.name ?? m.id,
			reasoning: !!m.providers?.[0]?.reasoning,
			input: ["text"] as ("text" | "image")[],
			cost: { input: 0, output: 0, cacheRead: 0, cacheWrite: 0 },
			contextWindow: (m.context_length && m.context_length > 0) ? m.context_length : (m.context_window ?? CTX),
			maxTokens: 4096,
		})),
	});
}
