export type CategoryLabelTriplet = { labelFr: string; labelEn: string; labelAr: string };

/** Turn `summer-sale` into "Summer Sale" as a seed for translation. */
export function slugToDisplayPhrase(slug: string): string {
  const t = slug.trim().replace(/[^a-zA-Z0-9À-ÿ\u0600-\u06FF-]+/g, " ").replace(/\s+/g, " ");
  if (!t) return slug;
  return t
    .split(" ")
    .filter(Boolean)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
    .join(" ");
}

async function myMemoryPair(q: string, langpair: string): Promise<string> {
  const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(q.slice(0, 450))}&langpair=${langpair}`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`translate_http_${res.status}`);
  const data = (await res.json()) as {
    responseStatus?: number;
    responseData?: { translatedText?: string };
  };
  if (data.responseStatus !== 200 || !data.responseData?.translatedText) {
    throw new Error("translate_bad_response");
  }
  return data.responseData.translatedText.trim();
}

async function labelsViaMyMemory(slug: string): Promise<CategoryLabelTriplet> {
  const seed = slugToDisplayPhrase(slug);
  const [labelFr, labelAr] = await Promise.all([
    myMemoryPair(seed, "en|fr"),
    myMemoryPair(seed, "en|ar"),
  ]);
  return { labelFr, labelEn: seed, labelAr };
}

async function labelsViaOpenAI(slug: string, apiKey: string): Promise<CategoryLabelTriplet> {
  const model = (import.meta.env.VITE_OPENAI_MODEL as string | undefined)?.trim() || "gpt-4o-mini";
  const phrase = slugToDisplayPhrase(slug);

  const res = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model,
      temperature: 0.35,
      response_format: { type: "json_object" },
      messages: [
        {
          role: "system",
          content:
            'You reply with only a JSON object with keys "labelFr", "labelEn", "labelAr". Values are short storefront category titles (max 5 words) for an optical shop. No markdown.',
        },
        {
          role: "user",
          content: `Shop category URL slug: "${slug}". Suggested phrase from slug: "${phrase}". Produce natural menu labels in French, English, and Arabic.`,
        },
      ],
    }),
  });

  if (!res.ok) {
    const err = await res.text().catch(() => "");
    throw new Error(`openai_${res.status}${err ? `: ${err.slice(0, 120)}` : ""}`);
  }

  const body = (await res.json()) as {
    choices?: Array<{ message?: { content?: string } }>;
  };
  const raw = body.choices?.[0]?.message?.content?.trim();
  if (!raw) throw new Error("openai_empty");

  let parsed: Partial<CategoryLabelTriplet>;
  try {
    parsed = JSON.parse(raw) as Partial<CategoryLabelTriplet>;
  } catch {
    throw new Error("openai_json");
  }

  const labelFr = String(parsed.labelFr ?? "").trim();
  const labelEn = String(parsed.labelEn ?? "").trim();
  const labelAr = String(parsed.labelAr ?? "").trim();
  if (!labelFr || !labelEn || !labelAr) throw new Error("openai_incomplete");

  return { labelFr, labelEn, labelAr };
}

/**
 * Fills FR / EN / AR labels from the slug using OpenAI when `VITE_OPENAI_API_KEY` is set,
 * otherwise MyMemory (free, rate-limited).
 */
export async function translateShopCategoryLabelsFromSlug(slug: string): Promise<CategoryLabelTriplet> {
  const s = slug.trim();
  if (!s) throw new Error("empty_slug");

  const key = (import.meta.env.VITE_OPENAI_API_KEY as string | undefined)?.trim();
  if (key) {
    try {
      return await labelsViaOpenAI(s, key);
    } catch {
      /* fall through to MyMemory */
    }
  }
  return labelsViaMyMemory(s);
}
