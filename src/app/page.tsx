import Image from "next/image";
import Link from "next/link";
// import { whatsappLink } from "@/lib/config";
import WhatsAppButton from "@/components/WhatsAppButton";


const categories = [
  {
    title: "Dresses",
    href: "/gallery",
    image: "/images/gallery/dresses/dress1.png",
  },
  {
    title: "Bedsheets",
    href: "/gallery",
    image: "/images/gallery/bedsheets/bedsheet.png",
  },
  {
    title: "Curtains",
    href: "/curtains",
    image: "/images/gallery/curtains/curtain.jpg",
  },
];

export default function Home() {
  return (
    <main>
      <section className="bg-night text-cream">
        <div className="mx-auto grid max-w-5xl items-center gap-10 px-4 py-12 md:grid-cols-2 md:py-20">
          <div className="text-center md:text-left">
            <h1 className="font-serif text-4xl font-semibold leading-tight md:text-6xl">
              Elevate Your Style. Redefine Your Presence.
            </h1>
            <p className="mt-4 text-lg text-cream/70">
              Custom dresses, bedsheets and curtains.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center md:justify-start">
              <Link
                href="/gallery"
                className="rounded-full bg-cream px-8 py-3 text-center font-medium text-ink hover:opacity-90"
              >
                View our work
              </Link>
              <WhatsAppButton
                message="Hi, I'd like to make an enquiry."
                variant="outline"
              >
                Order on WhatsApp
              </WhatsAppButton>
            </div>
          </div>

          <div className="relative mx-auto aspect-[2/3] w-full max-w-xs overflow-hidden rounded-t-full md:order-first md:max-w-sm">
            <Image
              src="/images/gallery/icons/speahero.jpg"
              alt="SpeaLtd fashion design"
              fill
              loading="eager"
              sizes="(min-width: 768px) 384px, 320px"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* second section */}
      <section className="mx-auto max-w-5xl px-4 py-12 md:py-16">
        <h2 className="font-serif text-3xl font-semibold">What we make</h2>
        <div className="mt-3 h-px w-12 bg-gold" />

        <div className="mt-8 grid grid-cols-3 gap-3 md:gap-6">
          {categories.map((category) => (
            <Link
              key={category.title}
              href={category.href}
              className="group block"
            >
              <div className="relative aspect-[3/4] overflow-hidden rounded-lg">
                <Image
                  src={category.image}
                  alt={category.title}
                  fill
                  sizes="(min-width: 1024px) 320px, 33vw"
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <h3 className="mt-3 font-serif text-base font-semibold text-gold md:text-xl">
                {category.title}
              </h3>
            </Link>
          ))}
        </div>
      </section>
      {/* ready to order */}
      <section className="mx-auto max-w-5xl px-4 pb-16 text-center">
        <h2 className="font-serif text-2xl font-semibold">Ready to order?</h2>
        <p className="mt-2 text-cream/70">
          Chat with us on WhatsApp and tell us what you need.
        </p>
        <WhatsAppButton
          message="Hi, I'd like to place an order."
          className="mx-auto mt-6 max-w-xs"
        >
          Chat on WhatsApp
        </WhatsAppButton>
      </section>
    </main>
  );
}
