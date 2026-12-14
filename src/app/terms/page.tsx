import type { Metadata } from "next";
import { LegalPage } from "@/components/ui/LegalPage";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Terms & Conditions", alternates: { canonical: "/terms" } };

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms & Conditions"
      sections={[
        ["About these terms", `These terms apply when you use the ${site.name} website or order from us.`],
        ["Quotes and orders", "A quote is not a contract. An order is binding once we confirm the product, quantity, price and delivery date in writing."],
        ["Prices and payment", "Prices may change with supply conditions until an order is confirmed. Payment terms are stated on your quote."],
        ["Delivery", "Delivery dates are estimates unless we confirm them as fixed. We will tell you as soon as we expect a delay."],
        ["Quality and returns", "Please inspect goods on arrival and report any problem promptly, with photos where possible."],
        ["Website content", "Images and descriptions are for general information. Please confirm specifications with us before ordering."],
        ["Law and contact", `These terms are governed by the laws of Nepal. Questions can be sent by phone or WhatsApp to ${site.phone}.`],
      ]}
    />
  );
}
