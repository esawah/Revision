import { FaWhatsapp } from "react-icons/fa"

export default function WhatsAppButton({ variant = "floating" }) {
  const phone = "62895352617228"
  const message = "Halo FD CV Solution, saya ingin bertanya."

  const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`

  if (variant === "footer") {
    return (
      <a
        href={url}
        target="_blank"
        className="inline-flex items-center gap-2 text-green-500 hover:underline"
      >
        <FaWhatsapp size={18} />
        <span>Chat via WhatsApp</span>
      </a>
    )
  }

  // default floating
  return (
    <a
      href={url}
      target="_blank"
      className="fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-full bg-green-500 px-4 py-3 text-white shadow-lg hover:bg-green-600"
    >
      <FaWhatsapp size={22} />
      <span className="hidden md:inline">WhatsApp</span>
    </a>
  )
}
