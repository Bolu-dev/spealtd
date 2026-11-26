import Image from "next/image";
// import { whatsappLink } from "@/lib/config";
import WhatsAppButton from "@/components/WhatsAppButton";

export const metadata = {
  title: "Curtains",
};

const curtains = [
  { file: "curtain.jpg", name: "Gold Custom Rod Tieback" },
  { file: "curtain-1.jpg", name: "Blue Tieback" },
  { file: "curtain-2.jpg", name: "Navyblue Tieback" },
  { file: "curtain-3.jpg", name: "Gray Tieback(Popularly sought for)" },
  { file: "curtain-4.jpg", name: "Custom made Silver Tieback" },
  { file: "curtain-5.jpg", name: "Roller Blinds" },
];

export default function CurtainsPage() {
  return (
    <main className="mx-auto max-w-5xl px-4 py-10">
      <h1 className="font-serif text-3xl font-semibold">Curtains</h1>
      <p className="mt-2 text-cream/70">Browse our curtain collection.</p>
      <div className="mt-3 h-px w-12 bg-gold" />

      <div className="mt-8 grid grid-cols-2 gap-6 md:grid-cols-3">
        {curtains.map((curtain) => (
          <div key={curtain.file}>
            <div className="relative aspect-[3/4] overflow-hidden rounded-lg">
              <Image
                src={`/images/gallery/curtains/${curtain.file}`}
                alt={curtain.name}
                fill
                sizes="(min-width: 768px) 33vw, 50vw"
                className="object-cover"
              />
            </div>
            <h2 className="mt-3 font-serif text-sm font-semibold">
              {curtain.name}
            </h2>
            <div className="mt-3 h-px w-12 bg-gold" />
            <WhatsAppButton
              message={`Hi, I'm interested in ${curtain.name} `}
              className="mt-3 text-sm"
            >
              Order on WhatsApp
            </WhatsAppButton>
          </div>
        ))}
      </div>
    </main>
  );
}
