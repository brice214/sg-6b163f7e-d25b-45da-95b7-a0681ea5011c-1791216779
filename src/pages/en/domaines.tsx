import { SEO } from "@/components/SEO";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { SpiderWeb } from "@/components/SpiderWeb";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Globe, Search, Shield, Zap, Check, ArrowRight, CheckCircle2, Clock, Users } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

export default function DomainesEn() {
  const { formatPlanPrice, withPortalParams } = useLanguage();
  const registerUrl = withPortalParams("https://portail.spiderhoster.com/cart.php?a=add&domain=register");

  const extensions = [
    {
      name: ".COM",
      description: "Universal extension, perfect for your website",
      priceFirst: 12000,
      priceRenewal: 15000,
      popular: true,
      savings: null
    },
    {
      name: ".ORG",
      description: "Perfect for organizations and associations",
      priceFirst: 12000,
      priceRenewal: 15000,
      popular: false,
      savings: null
    },
    {
      name: ".NET",
      description: "Ideal for network and tech services",
      priceFirst: 12000,
      priceRenewal: 15000,
      popular: false,
      savings: null
    },
    {
      name: ".INFO",
      description: "For information websites",
      priceFirst: 12000,
      priceRenewal: 15000,
      popular: false,
      savings: null
    },
    {
      name: ".GA",
      description: "Gabon's national extension",
      priceFirst: 17000,
      priceRenewal: 20000,
      popular: false,
      savings: null
    }
  ];

  return (
    <>
      <SEO
        title="Domain Names Gabon | .GA, .COM, .ORG from 12,000 FCFA - SPIDERHOSTER"
        description="Register your domain name in Gabon: .GA, .COM, .ORG, .NET, .INFO. Free WHOIS protection, instant activation, competitive prices."
        url="https://spiderhoster.com/en/domaines"
      />
      <SpiderWeb />
      <div className="relative z-10">
        <Header />

        <section className="relative min-h-[70vh] flex items-center overflow-hidden pt-24 md:pt-32 pb-16">
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: "url('/Hebergement-Web-Extensions-Domaine.png')" }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/95 via-slate-900/65 to-slate-900/35" />

          <div className="container mx-auto px-4 relative z-20">
            <div className="max-w-4xl mx-auto text-center">
              <Badge variant="outline" className="mb-6 bg-white/10 border-white/20 text-white backdrop-blur-md inline-flex">
                <Globe className="h-4 w-4 mr-2" />
                Professional Domain Names
              </Badge>

              <h1 className="text-4xl md:text-6xl lg:text-7xl font-mono font-bold text-white mb-6 tracking-tight leading-tight">
                Find the perfect <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-secondary to-blue-400 animate-pulse">domain name</span> in Gabon
              </h1>

              <p className="text-xl md:text-2xl text-gray-200 mb-10 leading-relaxed">
                Your online identity starts here. Fast registration, WHOIS protection included.
              </p>

              <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-gray-200">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-5 w-5 text-green-400" />
                  <span>Free WHOIS protection</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="h-5 w-5 text-blue-400" />
                  <span>Instant activation</span>
                </div>
                <div className="flex items-center gap-2">
                  <Users className="h-5 w-5 text-secondary" />
                  <span>24/7 Support</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-20 bg-gradient-to-b from-background to-muted/30 relative overflow-hidden">
          <div className="absolute inset-0 opacity-5">
            <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary rounded-full blur-3xl" />
            <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-secondary rounded-full blur-3xl" />
          </div>

          <div className="container mx-auto px-4 relative z-10">
            <div className="text-center mb-16">
              <Badge className="mb-4 bg-primary/10 text-primary border-primary/20">
                Transparent Pricing
              </Badge>
              <h2 className="text-4xl md:text-5xl font-bold mb-4 font-mono">
                Popular extensions
              </h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                All our domains include WHOIS protection and full management
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6 max-w-7xl mx-auto mb-12">
              {extensions.map((ext, index) => (
                <div
                  key={index}
                  className="relative group h-full"
                >
                  <div className={`absolute -inset-0.5 ${ext.popular ? "bg-gradient-to-r from-primary to-secondary" : "bg-gradient-to-r from-primary/50 to-secondary/50"} rounded-2xl opacity-0 group-hover:opacity-100 blur transition-opacity duration-500`} />

                  <div className={`relative h-full flex flex-col ${ext.popular ? "bg-gradient-to-br from-blue-600 to-blue-700" : "bg-slate-900"} border ${ext.popular ? "border-blue-400" : "border-slate-800"} rounded-2xl p-6 backdrop-blur-sm ${ext.popular ? "shadow-2xl shadow-primary/50" : "shadow-xl"} transition-all duration-300 group-hover:scale-105 group-hover:shadow-2xl`}>

                    {ext.popular && (
                      <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                        <Badge className="bg-white text-blue-600 border-none text-xs font-bold px-3 py-1 shadow-lg">
                          ⭐ Most popular
                        </Badge>
                      </div>
                    )}

                    <div className="mb-auto">
                      <h3 className="text-4xl font-bold font-mono mb-3 text-white tracking-tight">
                        {ext.name}
                      </h3>
                      <p className="text-sm leading-relaxed text-gray-300 mb-4">
                        {ext.description}
                      </p>
                    </div>

                    <div className="space-y-4 mb-6">
                      <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-white/20">
                        <p className="text-xs text-gray-300 mb-1">First year</p>
                        <div className="flex items-baseline gap-2">
                          <span className="text-3xl font-bold font-mono text-white">
                            {formatPlanPrice(ext.priceFirst).amount}
                          </span>
                          <span className="text-gray-300 font-semibold">{formatPlanPrice(ext.priceFirst).label}</span>
                        </div>
                      </div>

                      <div className="bg-white/5 backdrop-blur-sm rounded-lg p-4 border border-white/10">
                        <p className="text-xs text-gray-400 mb-1">Renewal</p>
                        <div className="flex items-baseline gap-2">
                          <span className="text-2xl font-bold font-mono text-white">
                            {formatPlanPrice(ext.priceRenewal).amount}
                          </span>
                          <span className="text-gray-300 font-semibold">{formatPlanPrice(ext.priceRenewal).label}</span>
                        </div>
                      </div>
                    </div>

                    <Button
                      asChild
                      className={`w-full ${ext.popular ? "bg-white text-blue-600 hover:bg-gray-100 shadow-lg" : "bg-white/10 hover:bg-white/20 text-white border border-white/20"} font-semibold group/btn transition-all`}
                      size="lg"
                    >
                      <a
                        href={registerUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Register now
                        <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover/btn:translate-x-1" />
                      </a>
                    </Button>
                  </div>
                </div>
              ))}
            </div>

            <div className="text-center space-y-6">
              <div className="inline-flex items-center gap-2 text-sm text-muted-foreground bg-card px-6 py-3 rounded-full border border-border shadow-sm">
                <Shield className="h-4 w-4 text-primary" />
                <span>Secure payments: Airtel Money • Moov Money • Card • Bank transfer • Cash</span>
              </div>

              <div>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="group border-2 hover:bg-primary hover:text-white hover:border-primary transition-all"
                >
                  <a href={registerUrl} target="_blank" rel="noopener noreferrer">
                    <Search className="mr-2 h-5 w-5" />
                    Check your domain availability
                    <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </section>

        <section className="py-20 bg-background">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-3xl md:text-4xl font-bold mb-4 font-mono">
                  Why choose SPIDERHOSTER?
                </h2>
                <p className="text-lg text-muted-foreground">
                  Trusted by hundreds of African businesses
                </p>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="relative group">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="relative bg-card border border-border rounded-xl p-6 hover:shadow-xl transition-all">
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                      <Shield className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="font-bold font-mono mb-2">WHOIS Protection</h3>
                    <p className="text-sm text-muted-foreground">Your personal data protected for free</p>
                  </div>
                </div>

                <div className="relative group">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="relative bg-card border border-border rounded-xl p-6 hover:shadow-xl transition-all">
                    <div className="w-12 h-12 rounded-lg bg-secondary/10 flex items-center justify-center mb-4">
                      <Zap className="h-6 w-6 text-secondary" />
                    </div>
                    <h3 className="font-bold font-mono mb-2">Fast activation</h3>
                    <p className="text-sm text-muted-foreground">Your domain active within minutes</p>
                  </div>
                </div>

                <div className="relative group">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="relative bg-card border border-border rounded-xl p-6 hover:shadow-xl transition-all">
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                      <Globe className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="font-bold font-mono mb-2">Simple management</h3>
                    <p className="text-sm text-muted-foreground">Intuitive interface for all your domains</p>
                  </div>
                </div>

                <div className="relative group">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="relative bg-card border border-border rounded-xl p-6 hover:shadow-xl transition-all">
                    <div className="w-12 h-12 rounded-lg bg-secondary/10 flex items-center justify-center mb-4">
                      <Users className="h-6 w-6 text-secondary" />
                    </div>
                    <h3 className="font-bold font-mono mb-2">24/7 local support</h3>
                    <p className="text-sm text-muted-foreground">Gabonese team available around the clock</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-20 bg-gradient-to-b from-muted/30 to-background">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-12">
                <Badge variant="outline" className="mb-4">
                  FAQ
                </Badge>
                <h2 className="text-3xl md:text-4xl font-bold mb-4 font-mono">
                  Frequently Asked Questions
                </h2>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-card border border-border rounded-xl p-6 hover:shadow-lg transition-shadow">
                  <h3 className="font-bold font-mono mb-2 text-lg flex items-start gap-2">
                    <Check className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                    What is a domain name?
                  </h3>
                  <p className="text-sm text-muted-foreground pl-7">
                    It&apos;s the unique address of your website (e.g. yourcompany.com). Your online identity.
                  </p>
                </div>

                <div className="bg-card border border-border rounded-xl p-6 hover:shadow-lg transition-shadow">
                  <h3 className="font-bold font-mono mb-2 text-lg flex items-start gap-2">
                    <Check className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                    How long does activation take?
                  </h3>
                  <p className="text-sm text-muted-foreground pl-7">
                    Instant for .COM, .NET, .ORG, .INFO. Up to 48 hours for .GA.
                  </p>
                </div>

                <div className="bg-card border border-border rounded-xl p-6 hover:shadow-lg transition-shadow">
                  <h3 className="font-bold font-mono mb-2 text-lg flex items-start gap-2">
                    <Check className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                    Can I transfer my domain?
                  </h3>
                  <p className="text-sm text-muted-foreground pl-7">
                    Yes, we make it easy to transfer from other registrars. Dedicated support.
                  </p>
                </div>

                <div className="bg-card border border-border rounded-xl p-6 hover:shadow-lg transition-shadow">
                  <h3 className="font-bold font-mono mb-2 text-lg flex items-start gap-2">
                    <Check className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                    What happens if I don&apos;t renew?
                  </h3>
                  <p className="text-sm text-muted-foreground pl-7">
                    A 30-day grace period applies, then the domain becomes available again. Automatic reminders.
                  </p>
                </div>
              </div>

              <div className="mt-12 text-center">
                <p className="text-muted-foreground mb-6 text-lg">
                  Ready to launch your project?
                </p>
                <Button
                  asChild
                  size="lg"
                  className="bg-gradient-to-r from-primary to-secondary hover:opacity-90 text-white shadow-xl shadow-primary/30 group"
                >
                  <a href={registerUrl} target="_blank" rel="noopener noreferrer">
                    <Search className="mr-2 h-5 w-5" />
                    Register your domain now
                    <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </section>

        <Footer />
      </div>
    </>
  );
}