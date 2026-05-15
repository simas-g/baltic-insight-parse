import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { ArrowRight, CheckCircle2, Sparkles } from "lucide-react";

export function LeadForm() {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email) return;
    setLoading(true);
    const { error } = await supabase.from("leads").insert({
      email: email.trim(),
      name: name.trim() || null,
      company: company.trim() || null,
    });
    setLoading(false);
    if (error) {
      toast.error("Something went wrong. Please try again.");
      return;
    }
    setDone(true);
    toast.success("You're on the list — we'll be in touch.");
  }

  if (done) {
    return (
      <div className="relative overflow-hidden rounded-3xl border border-border/50 bg-card p-8 text-center shadow-[var(--shadow-elegant)] sm:p-10">
        <div className="absolute top-0 right-0 h-32 w-32 -translate-y-1/2 translate-x-1/2 rounded-full bg-primary/5" />
        <div className="relative">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10">
            <CheckCircle2 className="h-8 w-8 text-primary" />
          </div>
          <h3 className="mt-5 text-xl font-semibold tracking-tight">
            You're on the list
          </h3>
          <p className="mx-auto mt-2 max-w-xs text-sm leading-relaxed text-muted-foreground">
            We'll reach out as soon as early access opens. Watch your inbox.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative overflow-hidden rounded-3xl border border-border/50 bg-card shadow-[var(--shadow-elegant)]">
      {/* Subtle top accent bar */}
      <div
        className="h-1.5 w-full"
        style={{ backgroundImage: "var(--gradient-primary)" }}
      />

      <div className="p-6 sm:p-8">
        {/* Header */}
        <div className="mb-6 flex items-start gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10">
            <Sparkles className="h-5 w-5 text-primary" />
          </div>
          <div>
            <h3 className="text-lg font-semibold tracking-tight">
              Get early access
            </h3>
            <p className="mt-0.5 text-sm text-muted-foreground">
              Join the private preview. No spam, ever.
            </p>
          </div>
        </div>

        <form onSubmit={onSubmit} className="space-y-3">
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">
                Name
              </label>
              <Input
                placeholder="Jane Doe"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="h-11 rounded-xl border-border/60 bg-background/50"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">
                Company
              </label>
              <Input
                placeholder="Acme Capital"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                className="h-11 rounded-xl border-border/60 bg-background/50"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-medium text-muted-foreground">
              Email <span className="text-destructive">*</span>
            </label>
            <Input
              type="email"
              required
              placeholder="jane@acmecapital.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="h-11 rounded-xl border-border/60 bg-background/50"
            />
          </div>

          <Button
            type="submit"
            disabled={loading}
            className="mt-2 h-11 w-full rounded-xl bg-[image:var(--gradient-primary)] text-base font-medium text-primary-foreground shadow-lg shadow-primary/20 transition-all hover:opacity-95 hover:shadow-primary/30 active:scale-[0.98]"
          >
            {loading ? (
              <span className="flex items-center gap-2">
                <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                Submitting...
              </span>
            ) : (
              <span className="flex items-center justify-center gap-2">
                Request early access
                <ArrowRight className="h-4 w-4" />
              </span>
            )}
          </Button>
        </form>

        <p className="mt-4 text-center text-xs text-muted-foreground/70">
          We'll never share your details. Unsubscribe anytime.
        </p>
      </div>
    </div>
  );
}
