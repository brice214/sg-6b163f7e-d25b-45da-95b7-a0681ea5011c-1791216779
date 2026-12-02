export interface WhmcsApiResult {
  result: string;
  message?: string;
  [key: string]: unknown;
}

export async function callWhmcsApi(
  action: string,
  params: Record<string, string> = {}
): Promise<WhmcsApiResult> {
  const apiUrl = process.env.WHMCS_API_URL;
  const identifier = process.env.WHMCS_API_IDENTIFIER;
  const secret = process.env.WHMCS_API_SECRET;

  if (!apiUrl || !identifier || !secret) {
    throw new Error("WHMCS_CONFIG_MISSING");
  }

  const baseUrl = apiUrl.replace(/\/+$/, "");
  const endpoint = `${baseUrl}/includes/api.php`;

  const body = new URLSearchParams({
    identifier,
    secret,
    action,
    responsetype: "json",
    ...params,
  });

  const response = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: body.toString(),
  });

  if (!response.ok) {
    throw new Error(`WHMCS_HTTP_${response.status}`);
  }

  const data = (await response.json()) as WhmcsApiResult;

  if (data.result !== "success") {
    throw new Error(data.message || "WHMCS_API_ERROR");
  }

  return data;
}