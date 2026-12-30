import { useRef, useState } from "react";
import { SEO } from "@/components/SEO";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { SpiderWeb } from "@/components/SpiderWeb";
import { PageHero } from "@/components/shared/PageHero";
import { FeatureGrid, type FeatureItem } from "@/components/shared/FeatureGrid";
import { Recaptcha, type RecaptchaRef } from "@/components/shared/Recaptcha";
import { Button } from "@/components/ui/button";
import { MapPin, Phone, Mail, Clock, MessageSquare, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";

const contactDetails: FeatureItem[] = [
  {
    icon: MapPin,
    title: "Address",
    description: "ASCOMA Building, 7th floor — Downtown Libreville",
  },
  {
    icon: Phone,
    title: "Phone",
    description: "+241 74 43 63 43 — Monday to Saturday, 8am to 6pm",
  },
  {
    icon: Mail,
    title: "Email",
    description: "contact@spiderhoster.com — Response within 24 business hours",
  },
  {
    icon: Clock,
    title: "24/7 Support",
    description: "Technical assistance available day and night, all year round",
  },
];

interface ContactFormState {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

const initialFormState: ContactFormState = {
  name: "",
  email: "",
  phone: "",
  subject: "Sales question",
  message: "",
};

export default function Contact() {
  const [formData, setFormData] = useState<ContactFormState>(initialFormState);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");
  const [recaptchaToken, setRecaptchaToken] = useState<string | null>(null);
  const [captchaMissing, setCaptchaMissing] = useState(false);
  const recaptchaRef = useRef<RecaptchaRef>(null);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!recaptchaToken) {
      setCaptchaMissing(true);
      return;
    }
    setCaptchaMissing(false);
    setIsSubmitting(true);
    setSubmitStatus("idle");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...formData, recaptchaToken }),
      });
      if (!response.ok) {
        throw new Error("Error sending message");
      }
      setSubmitStatus("success");
      setFormData(initialFormState);
    } catch (error) {
      console.error("Contact submission error:", error);
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);
      setRecaptchaToken(null);
      recaptchaRef.current?.reset();
    }
  };

  return (
    <>
      <SEO
        title="Contact SPIDERHOSTER | Web Host Gabon - 24/7 Support"
        description="Contact SPIDERHOSTER in Libreville for your web hosting, VPS, WordPress or domain name needs. 24/7 technical support, response within 24h."
        url="https://spiderhoster.com/en/contact"
      />
      <SpiderWeb />
      <div className="relative z-10">
        <Header />
        <PageHero
          badgeIcon={MessageSquare}
          badgeLabel="Contact Us"
          titlePrefix="Let's talk about your"
          titleHighlight="project"
          description="Our team is available to answer your questions and support you on your digital journey"
          backgroundImage="/generated/contact-support.png"
          imageAlt="SPIDERHOSTER Support Center"
          primaryCta={{ label: "Send a message", href: "#form" }}
          secondaryCta={{ label: "Open a ticket", href: "https://spiderhoster.com/portail/supporttickets.php" }}
          stats={[
            { icon: Clock, value: "24/7", label: "Support available" },
            { icon: Mail, value: "<24h", label: "Email response" },
            { icon: MapPin, value: "Libreville", label: "Headquarters" },
          ]}
        />

        <FeatureGrid
          badgeLabel="Our Contact Details"
          title="Several ways to"
          highlight="reach us"
          subtitle="Choose the channel that suits you best, our team responds quickly"
          features={contactDetails}
          columns={4}
        />

        <section id="form" className="py-20 lg:py-32 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
              <div className="relative">
                <div className="absolute -inset-1 bg-gradient-to-r from-primary to-secondary opacity-10 blur-xl rounded-2xl" />
                <div className="relative bg-card border border-border/50 rounded-2xl p-8">
                  <h2 className="text-2xl font-mono font-bold text-foreground mb-6">
                    Send us a message
                  </h2>
                  <form className="space-y-6" onSubmit={handleSubmit}>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-semibold text-foreground mb-2">
                          Full name
                        </label>
                        <input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          required
                          className="w-full px-4 py-3 border border-border/50 rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary"
                          placeholder="Your name"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-foreground mb-2">
                          Email
                        </label>
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          required
                          className="w-full px-4 py-3 border border-border/50 rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary"
                          placeholder="your@email.com"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-foreground mb-2">
                        Phone
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-border/50 rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary"
                        placeholder="+241 XX XX XX XX"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-foreground mb-2">
                        Subject
                      </label>
                      <select
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-border/50 rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary"
                      >
                        <option>Sales question</option>
                        <option>Technical support</option>
                        <option>Quote request</option>
                        <option>Site migration</option>
                        <option>Other</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-foreground mb-2">
                        Message
                      </label>
                      <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        required
                        rows={6}
                        className="w-full px-4 py-3 border border-border/50 rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                        placeholder="Describe your need or ask your question..."
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-foreground mb-2">
                        Anti-spam verification
                      </label>
                      <Recaptcha
                        ref={recaptchaRef}
                        onChange={(token) => {
                          setRecaptchaToken(token);
                          if (token) setCaptchaMissing(false);
                        }}
                      />
                      {captchaMissing && (
                        <p className="text-sm text-destructive mt-2">
                          Please validate the captcha before sending the message.
                        </p>
                      )}
                    </div>

                    {submitStatus === "success" && (
                      <div className="flex items-center gap-2 p-4 rounded-lg bg-green-500/10 border border-green-500/20 text-green-700 dark:text-green-400 text-sm">
                        <CheckCircle2 className="h-5 w-5 flex-shrink-0" />
                        Your message has been sent successfully. We will respond within 24 business hours.
                      </div>
                    )}
                    {submitStatus === "error" && (
                      <div className="flex items-center gap-2 p-4 rounded-lg bg-destructive/10 border border-destructive/20 text-destructive text-sm">
                        <AlertCircle className="h-5 w-5 flex-shrink-0" />
                        An error occurred. Please try again or contact us via WhatsApp.
                      </div>
                    )}
                    <Button
                      type="submit"
                      size="lg"
                      disabled={isSubmitting}
                      className="w-full bg-gradient-to-r from-primary to-secondary hover:opacity-90 text-white font-semibold disabled:opacity-60"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                          Sending...
                        </>
                      ) : (
                        "Send message"
                      )}
                    </Button>
                  </form>
                </div>
              </div>

              <div className="space-y-6">
                <div className="group relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-secondary/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="relative p-8 rounded-2xl border border-border/50 group-hover:border-primary/30 transition-all bg-card">
                    <h3 className="text-xl font-mono font-bold text-foreground mb-4">
                      24/7 Technical Support
                    </h3>
                    <p className="text-muted-foreground mb-6 leading-relaxed">
                      Our support team is available at all times to assist you with your technical issues.
                    </p>
                    <Button asChild className="w-full bg-primary hover:bg-primary/90 text-white">
                      <a href="https://spiderhoster.com/portail/supporttickets.php" target="_blank" rel="noopener noreferrer">
                        Open a ticket
                      </a>
                    </Button>
                  </div>
                </div>

                <div className="group relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-secondary/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="relative p-8 rounded-2xl border border-border/50 group-hover:border-primary/30 transition-all bg-card">
                    <h3 className="text-xl font-mono font-bold text-foreground mb-4">
                      Documentation
                    </h3>
                    <p className="text-muted-foreground mb-6 leading-relaxed">
                      Check out our knowledge base for detailed guides and video tutorials.
                    </p>
                    <Button asChild variant="outline" className="w-full border-border/50">
                      <a href="https://spiderhoster.com/portail/index.php?rp=/knowledgebase" target="_blank" rel="noopener noreferrer">
                        View documentation
                      </a>
                    </Button>
                  </div>
                </div>

                <div className="relative bg-slate-900 border border-slate-800 rounded-2xl p-8">
                  <h3 className="text-xl font-mono font-bold text-white mb-4">
                    Opening Hours
                  </h3>
                  <div className="space-y-3 text-gray-300">
                    <div className="flex justify-between">
                      <span>Monday - Friday</span>
                      <span className="font-semibold text-white">8:00 AM - 6:00 PM</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Saturday</span>
                      <span className="font-semibold text-white">9:00 AM - 2:00 PM</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Sunday</span>
                      <span className="font-semibold text-white">Closed</span>
                    </div>
                    <div className="pt-3 border-t border-slate-800">
                      <p className="text-sm text-gray-300">
                        <strong className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
                          Technical support:
                        </strong>{" "}
                        Available 24/7
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <Footer />
      </div>
    </>
  );
}