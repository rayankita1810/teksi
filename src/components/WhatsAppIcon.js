import React from "react";

function WhatsAppIcon() {
  return (
    <a
      href="https://wa.me/15551234567"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-4 right-4 z-40"
    >
      <img
        src="https://cdn-icons-png.flaticon.com/128/2504/2504957.png"
        alt="WhatsApp"
        className="w-12 h-12 rounded-full shadow-lg"
      />
    </a>
  );
}

export default WhatsAppIcon;
