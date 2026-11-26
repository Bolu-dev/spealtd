import WhatsAppButton from "@/components/WhatsAppButton";
import { WHATSAPP_NUMBER } from "@/lib/config";

export const metadata = {
  title: "Contact Us",
};

export default function ContactPage() {
  return (
    <main className="mx-auto max-w-5xl px-4 py-10">
      <h1 className="font-serif text-3xl font-semibold">Contact</h1>
      <p className="mt-2 text-cream/70">
        Message us on WhatsApp to place an order or ask a question.
      </p>

      <div className="mt-8 flex flex-col gap-3 sm:max-w-sm">
        <WhatsAppButton message="Hi, I'd like to make an enquiry.">
          Chat on WhatsApp
        </WhatsAppButton>
        <a
          href={`tel:+${WHATSAPP_NUMBER}`}
          className="block rounded-full border border-cream/60 py-3 text-center font-medium text-cream hover:bg-cream/10"
        >
          Call +{WHATSAPP_NUMBER}
        </a>
      </div>
    </main>
  );
}
