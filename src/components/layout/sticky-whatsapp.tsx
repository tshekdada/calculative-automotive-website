export function StickyWhatsApp() {
  return (
    <a
      href="https://wa.me/447869701476"
      className="bg-whatsapp hover:bg-whatsapp-dark focus:ring-whatsapp/30 fixed right-4 bottom-4 z-50 inline-flex size-14 items-center justify-center rounded-full text-white shadow-lg transition-colors focus:ring-4 focus:outline-none md:right-6 md:bottom-6"
      aria-label="WhatsApp Calculative Automotive on +44 7869 701476"
    >
      <WhatsAppIcon />
    </a>
  )
}

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-7" aria-hidden="true">
      <path
        fill="currentColor"
        d="M12 2a9.8 9.8 0 0 0-8.5 14.7L2.3 22l5.4-1.2A9.8 9.8 0 1 0 12 2Zm0 2a7.8 7.8 0 0 1 6.6 11.9 7.8 7.8 0 0 1-9.9 2.8l-.3-.2-3 .7.7-2.9-.2-.3A7.8 7.8 0 0 1 12 4Zm-3.1 3.9c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.4s1 2.8 1.2 3c.1.2 2 3.2 4.9 4.3 2.4.9 2.9.7 3.4.7.5-.1 1.7-.7 1.9-1.4.2-.7.2-1.2.2-1.4-.1-.1-.2-.2-.5-.4l-1.8-.9c-.3-.1-.5-.2-.7.2l-.8 1c-.1.2-.3.2-.6.1-.3-.1-1.1-.4-2.1-1.3-.8-.7-1.3-1.6-1.5-1.9-.2-.3 0-.4.1-.6l.4-.5c.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5L10.7 8c-.2-.5-.4-.5-.6-.5H9Z"
      />
    </svg>
  )
}
