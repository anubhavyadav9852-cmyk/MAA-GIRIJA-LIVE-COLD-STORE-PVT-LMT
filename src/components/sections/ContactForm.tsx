"use client";

import { useEffect, useState, type FormEvent } from "react";
import { Button } from "@/components/ui/Button";
import { products } from "@/lib/site";

type Status = { state: "idle" | "sending" | "sent" | "error"; message?: string };

export function ContactForm() {
  const [status, setStatus] = useState<Status>({ state: "idle" });
  const [product, setProduct] = useState("");

  useEffect(() => {
    const onQuote = (e: Event) => setProduct((e as CustomEvent<string>).detail);
    window.addEventListener("quote", onQuote);
    return () => window.removeEventListener("quote", onQuote);
  }, []);

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus({ state: "sending" });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      const body = await res.json();
      if (!res.ok) return setStatus({ state: "error", message: body.error });
      form.reset();
      setProduct("");
      setStatus({ state: "sent", message: "Enquiry sent. We will contact you soon." });
    } catch {
      setStatus({ state: "error", message: "Your message was not sent. Check your connection and try again." });
    }
  }

  return (
    <form onSubmit={submit} className="glass space-y-4 rounded-[2rem] p-6 sm:p-9">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="text-sm">Name<input name="name" required maxLength={100} autoComplete="name" className="field mt-1.5" /></label>
        <label className="text-sm">Phone<input name="phone" type="tel" required maxLength={30} autoComplete="tel" className="field mt-1.5" /></label>
      </div>
      <label className="block text-sm">Email (optional)<input name="email" type="email" maxLength={150} autoComplete="email" className="field mt-1.5" /></label>
      <label className="block text-sm">
        Product
        <select name="product" value={product} onChange={(e) => setProduct(e.target.value)} className="field mt-1.5">
          <option value="">Not sure yet</option>
          {products.map((p) => <option key={p.id}>{p.name}</option>)}
        </select>
      </label>
      <label className="block text-sm">Message<textarea name="message" required rows={4} maxLength={3000} placeholder="Quantity, delivery location and date" className="field mt-1.5" /></label>
      <input name="company" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      <Button type="submit" disabled={status.state === "sending"} className="w-full">{status.state === "sending" ? "Sending…" : "Send enquiry"}</Button>
      <p role="status" className={status.state === "error" ? "text-gold" : "text-emerald"}>{status.message}</p>
    </form>
  );
}
