import type { NextApiRequest, NextApiResponse } from "next";
import { callWhmcsApi } from "@/lib/whmcs";

interface CheckResponse {
  domain: string;
  available: boolean;
}

interface ErrorResponse {
  error: string;
}

const DOMAIN_PATTERN = /^[a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?\.[a-z]{2,24}$/i;

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<CheckResponse | ErrorResponse>
) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Méthode non autorisée" });
  }

  const { domain } = req.body as { domain?: string };

  if (!domain || typeof domain !== "string") {
    return res.status(400).json({ error: "Nom de domaine requis" });
  }

  const normalized = domain.trim().toLowerCase();

  if (!DOMAIN_PATTERN.test(normalized)) {
    return res.status(400).json({ error: "Format de domaine invalide" });
  }

  try {
    const data = await callWhmcsApi("DomainWhois", { domain: normalized });
    const status = String(data.status || "").toLowerCase();

    return res.status(200).json({
      domain: normalized,
      available: status === "available",
    });
  } catch (error) {
    if (error instanceof Error && error.message === "WHMCS_CONFIG_MISSING") {
      console.error("WHMCS: variables d'environnement manquantes");
      return res.status(500).json({ error: "Service de vérification non configuré" });
    }

    console.error("WHMCS DomainWhois error:", error);
    return res.status(502).json({ error: "Impossible de vérifier la disponibilité pour le moment" });
  }
}