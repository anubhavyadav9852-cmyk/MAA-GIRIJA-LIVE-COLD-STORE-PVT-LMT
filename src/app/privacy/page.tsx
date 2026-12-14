import type { Metadata } from "next";
import { LegalPage } from "@/components/ui/LegalPage";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Privacy Policy", alternates: { canonical: "/privacy" } };

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      sections={[
        ["What we collect", "Our enquiry form does not store anything on this website. It puts your name, phone number, email address if you give it, product choice and message into a WhatsApp message. We receive it only when you press send."],
        ["How we use it", "We use these details to answer your enquiry, prepare a quote and arrange orders. We do not sell them."],
        ["Who else handles it", "This website is hosted on GitHub Pages, the map is provided by Google and messages are handled by WhatsApp. Each has its own privacy policy."],
        ["Storage in your browser", "We remember your light or dark theme choice and whether you have seen the loading screen. We do not set advertising cookies. The Google map may set its own cookies."],
        ["How long we keep it", "We keep enquiries only as long as needed to serve you and meet legal record-keeping duties."],
        ["Your choices", `To see, correct or delete your details, call or WhatsApp ${site.phone}.`],
      ]}
    />
  );
}
