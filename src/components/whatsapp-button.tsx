import { siteConfig } from "@/lib/site";

export function WhatsAppButton() {
  const message = encodeURIComponent(
    "Hello AMANO Technologies, I would like to discuss a project.",
  );

  return (
    <a
      className="whatsapp-float"
      href={`https://wa.me/${siteConfig.whatsapp}?text=${message}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with AMANO Technologies on WhatsApp"
    >
      <svg
        viewBox="0 0 32 32"
        width="30"
        height="30"
        aria-hidden="true"
        focusable="false"
      >
        <path
          fill="currentColor"
          d="M16.02 3.2A12.78 12.78 0 0 0 5.1 22.68L3.23 29.5l6.98-1.83A12.79 12.79 0 1 0 16.02 3.2Zm0 23.32a10.5 10.5 0 0 1-5.35-1.47l-.38-.23-4.14 1.08 1.11-4.04-.25-.41a10.53 10.53 0 1 1 9.01 5.07Zm5.77-7.88c-.32-.16-1.87-.92-2.16-1.03-.29-.1-.5-.16-.71.16-.21.32-.82 1.03-1 1.24-.19.21-.37.24-.69.08-.32-.16-1.34-.49-2.55-1.58-.94-.84-1.58-1.88-1.77-2.2-.19-.32-.02-.49.14-.65.14-.14.32-.37.47-.55.16-.18.21-.32.32-.53.1-.21.05-.39-.03-.55-.08-.16-.71-1.71-.97-2.34-.26-.62-.52-.53-.71-.54h-.61c-.21 0-.55.08-.84.39-.29.32-1.1 1.08-1.1 2.63 0 1.55 1.13 3.05 1.29 3.26.16.21 2.23 3.4 5.4 4.77.75.32 1.34.52 1.8.67.76.24 1.45.21 2 .13.61-.09 1.87-.76 2.13-1.5.26-.74.26-1.37.18-1.5-.08-.13-.29-.21-.61-.37Z"
        />
      </svg>
      <span>Chat on WhatsApp</span>
    </a>
  );
}
