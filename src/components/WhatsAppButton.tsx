import { whatsappLink } from "@/lib/config";

type WhatsAppButtonProps = {
  message: string;
  children: React.ReactNode;
  variant?: "solid" | "outline";
  className?: string;
};

const styles = {
  solid: "bg-cream text-ink hover:opacity-90",
  outline: "border border-cream/60 text-cream hover:bg-cream/10",
};

export default function WhatsAppButton({
  message,
  children,
  variant = "solid",
  className = "",
}: WhatsAppButtonProps) {
  return (
    <a
      href={whatsappLink(message)}
      target="_blank"
      rel="noopener noreferrer"
      className={`block rounded-full px-4 py-2 text-center font-medium ${styles[variant]} ${className}`}
    >
      {children}
    </a>
  );
}
