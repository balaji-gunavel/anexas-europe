import { MessageCircle } from "lucide-react";

export function WhatsAppWidget() {
  const number = "919008665253";
  const msg = encodeURIComponent(
    "Hi ANEXAS, I'd like to know more about your certifications and corporate training programs.",
  );
  return (
    <a
      href={`https://wa.me/${number}?text=${msg}`}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-3 text-sm font-semibold text-white shadow-elevated transition-transform hover:scale-[1.03]"
      aria-label="Chat on WhatsApp"
    >
      <MessageCircle className="h-4 w-4" />
      <span className="hidden sm:inline">Chat with an advisor</span>
    </a>
  );
}