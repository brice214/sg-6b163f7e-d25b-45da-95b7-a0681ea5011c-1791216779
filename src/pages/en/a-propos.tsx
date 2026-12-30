import { SEO } from "@/components/SEO";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { SpiderWeb } from "@/components/SpiderWeb";
import { PageHero } from "@/components/shared/PageHero";
import { FeatureGrid, type FeatureItem } from "@/components/shared/FeatureGrid";
import { Target, Eye, Award, Users, Calendar, Shield, Landmark } from "lucide-react";

const values: FeatureItem[] = [
  {
    icon: Target,
    title: "Excellence",
    description: "We aim for excellence in every service, with cutting-edge infrastructure and responsive technical support.",
  },
  {
    icon: Users,
    title: "Local Presence",
    description: "A local team in Gabon, available 24/7, that understands the specific needs of African businesses.",
  },
  {
    icon: Award,
    title: "Reliability",
    description: "Redundant infrastructure, 99.9% uptime guarantee and automatic backups for the continuity of your operations.",
  },
  {
    icon: Eye,
    title: "Transparency",
    description: "Clear pricing with no hidden fees, and transparent communication about our services and infrastructure.",
  },
];

const team = [
  {
    role: "Leadership",
    description: "A team of passionate experts with over 10 years of experience in web hosting and cloud infrastructure",
  },
  {
    role: "Technical Support",
    description: "Certified engineers available 24/7 to assist you and resolve all your technical issues",
  },
  {
    role: "Data Center",
    description: "State-of-the-art infrastructure in Libreville with redundant connections and optimized cooling systems",
  },
];

export default function AboutUs() {
  return (
    <>
      <SEO
        title="Web Host in Gabon Since 2015 | About Us - SPIDERHOSTER"
        description="SPIDERHOSTER, Gabon's leading professional web host since 2015. Data center in Libreville, 500+ clients, 24/7 local support."
        url="https://spiderhoster.com/en/a-propos"
      />
      <SpiderWeb />
      <div className="relative z-10">
        <Header />
        <PageHero
          badgeIcon={Landmark}
          badgeLabel="About Us"
          titlePrefix="About"
          titleHighlight="SPIDERHOSTER"
          description="Leading professional web hosting provider in Gabon and Central Africa since 2015"
          backgroundImage="/generated/datacenter-libreville.png"
          imageAlt="SPIDERHOSTER Data Center in Libreville"
          primaryCta={{ label: "Contact us", href: "/en/contact" }}
          secondaryCta={{ label: "Our mission", href: "#mission" }}
          stats={[
            { icon: Calendar, value: "2015", label: "Founded" },
            { icon: Users, value: "500+", label: "Happy clients" },
            { icon: Shield, value: "99.9%", label: "Uptime" },
          ]}
        />

        <section className="py-20 lg:py-32 bg-background">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
              <div>
                <div className="inline-block px-4 py-2 rounded-full bg-gradient-to-r from-primary/10 to-secondary/10 border border-primary/20 mb-4">
                  <span className="text-sm font-mono font-semibold text-primary">Our story</span>
                </div>
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-mono font-bold text-foreground mb-6">
                  Building trust,{" "}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
                    one server at a time
                  </span>
                </h2>
                <div className="space-y-4 text-muted-foreground leading-relaxed">
                  <p>
                    Founded in 2015 in Libreville, SPIDERHOSTER was born from the desire to offer professional web hosting solutions tailored to the needs of African businesses.
                  </p>
                  <p>
                    We built our own data center infrastructure in Gabon, guaranteeing minimal latency for our local clients while offering optimal international connectivity.
                  </p>
                  <p>
                    Today, we host hundreds of websites and applications for businesses, startups, government agencies and individuals across Gabon and Central Africa.
                  </p>
                </div>
              </div>

              <div className="relative">
                <div className="absolute -inset-1 bg-gradient-to-r from-primary to-secondary opacity-20 blur-xl rounded-2xl" />
                <div className="relative bg-slate-900 border border-slate-800 rounded-2xl p-8">
                  <div className="grid grid-cols-2 gap-8">
                    <div>
                      <div className="text-4xl font-mono font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary mb-2">
                        2015
                      </div>
                      <p className="text-sm text-gray-300">Founded</p>
                    </div>
                    <div>
                      <div className="text-4xl font-mono font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary mb-2">
                        500+
                      </div>
                      <p className="text-sm text-gray-300">Happy clients</p>
                    </div>
                    <div>
                      <div className="text-4xl font-mono font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary mb-2">
                        99.9%
                      </div>
                      <p className="text-sm text-gray-300">Uptime</p>
                    </div>
                    <div>
                      <div className="text-4xl font-mono font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary mb-2">
                        24/7
                      </div>
                      <p className="text-sm text-gray-300">Support</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="mission" className="py-20 lg:py-32 bg-gradient-to-b from-muted/20 to-background">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
              <div className="group relative">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-secondary/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="relative p-8 rounded-2xl border border-border/50 group-hover:border-primary/30 transition-all bg-card h-full">
                  <div className="h-14 w-14 rounded-xl bg-gradient-to-br from-primary/10 to-secondary/10 flex items-center justify-center mb-6">
                    <Target className="h-7 w-7 text-primary" />
                  </div>
                  <h3 className="text-2xl font-mono font-bold text-foreground mb-4">Our Mission</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    To provide reliable, high-performance and affordable web hosting solutions to African businesses, ensuring quality technical support and infrastructure that meets international standards.
                  </p>
                </div>
              </div>

              <div className="group relative">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-secondary/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="relative p-8 rounded-2xl border border-border/50 group-hover:border-primary/30 transition-all bg-card h-full">
                  <div className="h-14 w-14 rounded-xl bg-gradient-to-br from-primary/10 to-secondary/10 flex items-center justify-center mb-6">
                    <Eye className="h-7 w-7 text-primary" />
                  </div>
                  <h3 className="text-2xl font-mono font-bold text-foreground mb-4">Our Vision</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    To become the regional leader in web hosting in Central Africa, supporting the digital transformation of businesses with next-generation cloud infrastructure and recognized technical expertise.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <FeatureGrid
          badgeLabel="Our Values"
          title="The principles that guide"
          highlight="our action"
          subtitle="Strong values that shape every one of our decisions, every day"
          features={values}
          columns={4}
        />

        <section className="py-20 lg:py-32 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <div className="inline-block px-4 py-2 rounded-full bg-accent/10 border border-accent/20 mb-4">
                <span className="text-sm font-mono font-semibold text-accent">Our Team</span>
              </div>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-mono font-bold text-foreground mb-4">
                Experts dedicated to your success
              </h2>
            </div>

            <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
              {team.map((member) => (
                <div key={member.role} className="group relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-secondary/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="relative p-8 rounded-2xl border border-border/50 group-hover:border-primary/30 transition-all bg-card text-center h-full">
                    <h3 className="text-xl font-mono font-bold text-foreground mb-3">{member.role}</h3>
                    <p className="text-muted-foreground leading-relaxed">{member.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <Footer />
      </div>
    </>
  );
}