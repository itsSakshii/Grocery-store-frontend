import { useState } from "react";
import {
  CheckCircle2,
  Clock,
  Mail,
  MessageSquareText,
  Phone,
  Send,
  Wheat,
} from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

const QUERY_TOPICS = [
  "Bulk Wheat & Rice Sacks",
  "Weekly Harvest Crate",
  "Delivery & Timing",
  "Wholesale / Kitchen Supply",
  "Farm Sourcing Question",
];

export function QuerySection() {
  const [topic, setTopic] = useState(QUERY_TOPICS[0]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    const code = `EI-${Math.floor(1000 + Math.random() * 9000)}`;
    setSubmittedRef(code);
  };

  const handleReset = () => {
    setName("");
    setEmail("");
    setPhone("");
    setMessage("");
    setSubmittedRef(null);
  };

  return (
    <section id="query" className="py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 overflow-hidden rounded-[2.5rem] border border-[#CEDAB2] bg-[#FFFDF9] p-6 shadow-[0_20px_55px_rgba(36,71,59,0.07)] sm:p-10 lg:grid-cols-12 lg:p-12">
          {/* Left Column: Store Help Desk Info */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <Badge variant="fern" className="mb-3">
                <MessageSquareText className="h-3.5 w-3.5 text-[#69A28F]" />
                Customer Query Desk
              </Badge>
              <h2 className="font-display text-3xl font-semibold tracking-tight text-[#1E352D] sm:text-4xl">
                Questions about grain batches, sacks, or delivery?
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#4A685C]">
                Send us a quick query—whether you want 10 kg–50 kg bulk
                basmati &amp; wheat sacks, custom milling coarseness, or help
                with an order.
              </p>

              <div className="mt-7 space-y-3">
                <div className="flex items-start gap-3.5 rounded-2xl border border-[#B1D9B7] bg-[#B1D9B7]/22 p-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#69A28F] text-[#FFFDF9]">
                    <Clock className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-[#1E352D]">
                      Replies under 2 hours
                    </p>
                    <p className="text-xs text-[#4A685C]">
                      Answered directly by our mill &amp; market team daily, 7 AM–9 PM.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 rounded-2xl border border-[#CEDAB2] bg-[#D6E8AC]/35 p-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#24473B] text-[#F9F4EE]">
                    <Wheat className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-[#1E352D]">
                      Custom Wheat &amp; Rice Orders
                    </p>
                    <p className="text-xs text-[#4A685C]">
                      Need freshly stone-milled flour or wedding/family bulk
                      jute sacks? Ask us here.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-5 border-t border-[#CEDAB2]/70 pt-5 text-xs font-medium text-[#4A685C]">
              <span className="inline-flex items-center gap-1.5">
                <Mail className="h-3.5 w-3.5 text-[#69A28F]" />
                hello@emeraldisle.market
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Phone className="h-3.5 w-3.5 text-[#69A28F]" />
                +1 (555) 234-8910
              </span>
            </div>
          </div>

          {/* Right Column: Interactive Query Form */}
          <div className="rounded-[2rem] border border-[#CEDAB2]/80 bg-[#F9F4EE]/75 p-6 sm:p-8 lg:col-span-7">
            <AnimatePresence mode="wait">
              {submittedRef ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  className="flex min-h-[380px] flex-col items-center justify-center text-center px-4"
                >
                  <span className="flex h-16 w-16 items-center justify-center rounded-full bg-[#6CBC9F] text-[#FFFDF9] shadow-md">
                    <CheckCircle2 className="h-9 w-9" />
                  </span>
                  <span className="mt-4 rounded-full bg-[#D6E8AC] px-3 py-1 text-xs font-bold text-[#1E352D]">
                    Query ID: {submittedRef}
                  </span>
                  <h3 className="mt-3 font-display text-2xl font-semibold text-[#1E352D]">
                    We&apos;ve received your query!
                  </h3>
                  <p className="mt-2 max-w-md text-sm text-[#4A685C]">
                    Thank you, <strong className="text-[#1E352D]">{name}</strong>.
                    Our specialist for <strong className="text-[#1E352D]">{topic}</strong> will
                    email you at <span className="underline">{email}</span> shortly.
                  </p>
                  <Button
                    variant="outline"
                    className="mt-6"
                    onClick={handleReset}
                  >
                    Send Another Query
                  </Button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  className="space-y-5"
                >
                  {/* Topic Selector Pills */}
                  <div>
                    <span className="block text-xs font-bold uppercase tracking-wider text-[#24473B]">
                      What is your query about?
                    </span>
                    <div className="mt-2.5 flex flex-wrap gap-2">
                      {QUERY_TOPICS.map((t) => {
                        const active = topic === t;
                        return (
                          <button
                            key={t}
                            type="button"
                            onClick={() => setTopic(t)}
                            className={cn(
                              "rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#69A28F]",
                              active
                                ? "border-[#24473B] bg-[#24473B] text-[#F9F4EE] shadow-xs"
                                : "border-[#CEDAB2] bg-[#FFFDF9] text-[#24473B] hover:bg-[#B1D9B7]/35"
                            )}
                          >
                            {t}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Name & Email */}
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="query-name"
                        className="mb-1.5 block text-xs font-semibold text-[#24473B]"
                      >
                        Your Name *
                      </label>
                      <Input
                        id="query-name"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Aarav Sharma"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="query-email"
                        className="mb-1.5 block text-xs font-semibold text-[#24473B]"
                      >
                        Email Address *
                      </label>
                      <Input
                        id="query-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                      />
                    </div>
                  </div>

                  {/* Optional Phone */}
                  <div>
                    <label
                      htmlFor="query-phone"
                      className="mb-1.5 block text-xs font-semibold text-[#24473B]"
                    >
                      Phone / WhatsApp (Optional)
                    </label>
                    <Input
                      id="query-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98765 43210"
                    />
                  </div>

                  {/* Message */}
                  <div>
                    <label
                      htmlFor="query-message"
                      className="mb-1.5 block text-xs font-semibold text-[#24473B]"
                    >
                      Your Message / Query *
                    </label>
                    <Textarea
                      id="query-message"
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell us which wheat or rice variety, sack weight, or delivery question you have..."
                    />
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                    <span className="text-xs text-[#4A685C]">
                      Topic selected: <strong className="text-[#1E352D]">{topic}</strong>
                    </span>
                    <Button type="submit" size="lg" variant="default" className="group">
                      Send Query
                      <Send className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                    </Button>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
