import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { ArrowRight, CheckCircle2 } from "lucide-react";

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
      <div className="rounded-2xl border bg-card p-8 text-center shadow-[var(--shadow-elegant)]">
        <CheckCircle2 className="mx-auto mb-3 h-10 w-10 text-primary" />
        <h3 className="text-lg font-semibold">You're on the list</h3>
        <p className="mt-1 text-sm text-muted-foreground">
          We'll reach out as soon as early access opens.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      className="rounded-2xl border bg-card p-6 shadow-[var(--shadow-elegant)] sm:p-8"
    >
      <div className="grid gap-3 sm:grid-cols-2">
        <Input
          placeholder="Your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          aria-label="Name"
        />
        <Input
          placeholder="Company"
          value={company}
          onChange={(e) => setCompany(e.target.value)}
          aria-label="Company"
        />
      </div>
      <Input
        type="email"
        required
        placeholder="you@firm.com"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="mt-3"
        aria-label="Email"
      />
      <Button
        type="submit"
        disabled={loading}
        className="mt-4 w-full bg-[image:var(--gradient-primary)] text-primary-foreground hover:opacity-95"
        size="lg"
      >
        {loading ? "Submitting..." : "Request early access"}
        <ArrowRight className="ml-2 h-4 w-4" />
      </Button>
      <p className="mt-3 text-center text-xs text-muted-foreground">
        Be first to summarize Baltic earnings reports in seconds.
      </p>
    </form>
  );
}
