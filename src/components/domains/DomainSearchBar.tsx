import { useEffect, useState, FormEvent } from "react";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Globe, Search, Loader2, CheckCircle2, XCircle, ArrowRight } from "lucide-react";

interface DomainSearchBarProps {
  fallbackTlds?: string[];
}

type CheckState = "idle" | "loading" | "available" | "unavailable" | "error";

export function DomainSearchBar({
  fallbackTlds = [".com", ".org", ".net", ".info", ".ga"],
}: DomainSearchBarProps) {
  const [sld, setSld] = useState("");
  const [tld, setTld] = useState(fallbackTlds[0]);
  const [tlds, setTlds] = useState<string[]>(fallbackTlds);
  const [state, setState] = useState<CheckState>("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [checkedDomain, setCheckedDomain] = useState("");

  useEffect(() => {
    let isMounted = true;

    fetch("/api/domains/tlds")
      .then((res) => res.json())
      .then((data: { tlds?: string[] }) => {
        if (isMounted && data.tlds && data.tlds.length > 0) {
          setTlds(data.tlds);
          setTld((current) => (data.tlds?.includes(current) ? current : data.tlds![0]));
        }
      })
      .catch(() => {});

    return () => {
      isMounted = false;
    };
  }, []);

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();

    const cleanedSld = sld
      .trim()
      .toLowerCase()
      .replace(/^https?:\/\//, "")
      .replace(/^www\./, "")
      .replace(/\.[a-z]+$/, "")
      .replace(/[^a-z0-9-]/g, "");

    if (!cleanedSld) {
      setState("error");
      setErrorMessage("Entrez un nom de domaine valide");
      return;
    }

    const fullDomain = `${cleanedSld}${tld}`;
    setState("loading");
    setErrorMessage("");
    setCheckedDomain(fullDomain);

    try {
      const response = await fetch("/api/domains/check", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ domain: fullDomain }),
      });

      const data = await response.json();

      if (!response.ok) {
        setState("error");
        setErrorMessage(data.error || "Une erreur est survenue");
        return;
      }

      setState(data.available ? "available" : "unavailable");
    } catch {
      setState("error");
      setErrorMessage("Impossible de contacter le service de vérification");
    }
  };

  const cartUrl = `https://portail.spiderhoster.com/cart.php?a=add&domain=register&query=${encodeURIComponent(
    checkedDomain
  )}`;

  return (
    <div className="max-w-3xl mx-auto mb-8">
      <form onSubmit={handleSubmit} className="relative group">
        <div className="absolute -inset-1 bg-gradient-to-r from-primary to-secondary rounded-2xl blur-xl opacity-60 group-hover:opacity-100 transition-opacity" />

        <div className="relative bg-white rounded-xl p-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-2 shadow-2xl">
          <div className="flex-1 flex items-center gap-3 px-4 py-4 bg-gray-50 rounded-lg">
            <Globe className="h-6 w-6 text-gray-400 flex-shrink-0" />
            <input
              type="text"
              value={sld}
              onChange={(e) => setSld(e.target.value)}
              placeholder="votreentreprise"
              className="flex-1 bg-transparent text-lg text-foreground font-mono placeholder:text-gray-400 outline-none min-w-0"
              aria-label="Nom de domaine"
            />
            <Select value={tld} onValueChange={setTld}>
              <SelectTrigger className="w-28 border-none bg-transparent font-mono font-bold text-primary focus:ring-0 shadow-none px-2">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {tlds.map((option) => (
                  <SelectItem key={option} value={option} className="font-mono">
                    {option}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <Button
            type="submit"
            size="lg"
            disabled={state === "loading"}
            className="bg-gradient-to-r from-primary to-secondary hover:opacity-90 text-white px-8 py-6 text-base font-semibold shadow-lg"
          >
            {state === "loading" ? (
              <Loader2 className="mr-2 h-5 w-5 animate-spin" />
            ) : (
              <Search className="mr-2 h-5 w-5" />
            )}
            Vérifier la disponibilité
          </Button>
        </div>
      </form>

      {state === "available" && (
        <div className="mt-4 flex flex-col sm:flex-row items-center justify-between gap-4 bg-green-500/10 border border-green-400/30 rounded-xl p-4 backdrop-blur-sm">
          <div className="flex items-center gap-3 text-green-300">
            <CheckCircle2 className="h-6 w-6 flex-shrink-0" />
            <span className="font-mono font-semibold">{checkedDomain} est disponible !</span>
          </div>
          <Button asChild size="sm" className="bg-green-500 hover:bg-green-600 text-white">
            <a href={cartUrl} target="_blank" rel="noopener noreferrer">
              Enregistrer maintenant
              <ArrowRight className="ml-2 h-4 w-4" />
            </a>
          </Button>
        </div>
      )}

      {state === "unavailable" && (
        <div className="mt-4 flex items-center gap-3 bg-red-500/10 border border-red-400/30 rounded-xl p-4 backdrop-blur-sm text-red-300">
          <XCircle className="h-6 w-6 flex-shrink-0" />
          <span className="font-mono font-semibold">
            {checkedDomain} n&apos;est pas disponible. Essayez une autre extension.
          </span>
        </div>
      )}

      {state === "error" && (
        <div className="mt-4 flex items-center gap-3 bg-amber-500/10 border border-amber-400/30 rounded-xl p-4 backdrop-blur-sm text-amber-300">
          <XCircle className="h-6 w-6 flex-shrink-0" />
          <span className="font-mono font-semibold">{errorMessage}</span>
        </div>
      )}
    </div>
  );
}