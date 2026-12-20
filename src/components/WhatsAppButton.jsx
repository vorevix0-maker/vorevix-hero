import { FaWhatsapp } from "react-icons/fa";
import { trackContactClick } from "../lib/analytics";
import { WHATSAPP_URL } from "../lib/contactInfo";
import { getPathname } from "../lib/pathname";
import "./WhatsAppButton.css";

export default function WhatsAppButton() {
  if (getPathname() === "/dashboard") return null;

  return (
    <a
      className="whatsapp-button"
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Vorevix on WhatsApp"
      onClick={() => trackContactClick("whatsapp_floating")}
    >
      <FaWhatsapp size={28} aria-hidden="true" />
    </a>
  );
}
