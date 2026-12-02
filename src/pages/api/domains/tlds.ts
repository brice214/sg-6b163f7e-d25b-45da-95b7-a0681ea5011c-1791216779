import type { NextApiRequest, NextApiResponse } from "next";
import { callWhmcsApi } from "@/lib/whmcs";

interface TldsResponse {
  tlds: string[];
}

interface ErrorResponse {
  error: string;
}

const FALLBACK_TLDS = [".com", ".org", ".net", ".info", ".ga"];
const CACHE_TTL_MS = 10 * 60 * 1000;

let cachedTlds: string[] | null = null;
let cachedAt = 0;

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<TldsResponse | ErrorResponse>
) {
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return res.status(405).json({ error: "Méthode non autorisée" });
  }

  const now = Date.now();

  if (cachedTlds && now - cachedAt < CACHE_TTL_MS) {
    return res.status(200).json({ tlds: cachedTlds });
  }

  try {
    const data = await callWhmcsApi("GetTLDPricing");
    const pricing = (data.pricing as Record<string, unknown>) || {};

    const tlds = Array.from(
      new Set(Object.keys(pricing).map((tld) => `.${tld.toLowerCase()}`))
    ).sort((a, b) => a.localeCompare(b));

    const finalList = tlds.length > 0 ? tlds : FALLBACK_TLDS;

    cachedTlds = finalList;
    cachedAt = now;

    return res.status(200).json({ tlds: finalList });
  } catch (error) {
    console.error("WHMCS GetTLDPricing error:", error);
    return res.status(200).json({ tlds: FALLBACK_TLDS });
  }
}