"use client";

import { useEffect, useState, type FormEvent } from "react";
import { Button } from "@/components/ui/Button";
import { products, site } from "@/lib/site";

export function ContactForm() {
  const [opened, setOpened] = useState(false);
  const [product, setProduct] = useState("");

  useEffect(() => {
    const onQuote = (e: Event) => setProduct((e as CustomEvent<string>).detail);
    window.addEventListener("quote", onQuote);
    return () => window.removeEventListener("quote", onQuote);
  }, []);

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const lines = [
      `Name: ${data.get("name")}`,
      `Phone: ${data.get("phone")}`,
      data.get("email") ? `Email: ${data.get("email")}` : "",
      product ? `Product: ${product}` : "",
      `Message: ${data.get("message")}`,
    ];
    const url = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(lines.filter(Boolean).join("\n"))}`;
    window.open(url, "_blank", "noopener,noreferrer");
    setOpened(true);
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
      <Button type="submit" className="w-full">Send on WhatsApp</Button>
      <p role="status" className="text-sm text-muted">
        {opened ? "Press send in WhatsApp to finish. If it did not open, call us instead." : "Your message opens in WhatsApp, ready to send."}
      </p>
    </form>
  );
}
