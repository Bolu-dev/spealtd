import Image from "next/image";
// import { whatsappLink } from "@/lib/config";
import WhatsAppButton from "@/components/WhatsAppButton";

export const metadata = {
  title: "Gallery",
};

const categories = [
  {
    title: "Dresses",
    label: "dress",
    folder: "dresses",
    images: [
      "dress1.png",
      "dress2.png",
      "dress3.png",
      "dress4.png",
      "dress5.png",
      "dress6.png",
    ],
  },
  {
    title: "Bedsheets",
    label: "bedsheet",
    folder: "bedsheets",
    images: ["bedsheet.png", "duvet1.jpg", "bedsheet1.png"],
  },
  //   {
  //     title: "Curtains",
  //     label: "curtain",
  //     folder: "curtains",
  //     images: [
  //       "curtain.jpg",
  //       "curtain-1.jpg",
  //       "curtain-2.jpg",
  //       "curtain-3.jpg",
  //       "curtain-4.jpg",
  //       "curtain-5.jpg",
  //     ],
  //   },
];

export default function GalleryPage() {
  return (
    <main className="mx-auto max-w-5xl px-4 py-10 ">
      <h1 className="font-serif text-3xl font-bold">
        <p className="text-xl">What we make</p>
      </h1>
      <div className="mt-3 h-px w-12 bg-gold" />

      {categories.map((category) => (
        <section key={category.folder} className="mt-10">
          <h2 className="font-serif text-2xl font-semibold text-gold">
            {category.title}
          </h2>
          <div className="mt-3 h-px w-12 bg-gold" />
          
          <div className="mt-4 grid grid-cols-2 gap-4 md:grid-cols-3">
            {category.images.map((file, index) => (
              <div key={file}>
                <div className="relative aspect-[3/4] overflow-hidden rounded-lg">
                  <Image
                    src={`/images/gallery/${category.folder}/${file}`}
                    alt={`Handmade ${category.label} ${index + 1}`}
                    fill
                    sizes="(min-width: 768px) 33vw, 50vw"
                    className="object-cover"
                  />
                </div>
                <WhatsAppButton
                  message={`Hi, I'm interested in ${category.label} ${index + 1} from the gallery`}
                  className="mt-3 text-sm"
                >
                  Order on WhatsApp
                </WhatsAppButton>
              </div>
            ))}
          </div>
        </section>
      ))}
    </main>
  );
}
