"use client";

import { useState } from "react";
import {
  FaWhatsapp,
  FaInstagram,
  FaLinkedinIn,
  FaLink,
  FaXmark,
  FaEnvelope,
} from "react-icons/fa6";
import { SITE_CONFIG as c } from "../siteConfig";
const links = [
  [FaLinkedinIn, "LinkedIn", c.socials.triopathLinkedInUrl],
  [FaInstagram, "Instagram", c.socials.trimargaInstagramUrl],
  [FaEnvelope, "Email", "mailto:" + c.email],
  [FaWhatsapp, "WhatsApp", c.whatsappUrl],
];
export default function SocialOrbit() {
  const [open, set] = useState(false);
  return (
    <div className="socialOrbit" data-open={open}>
      <button
        aria-label={open ? "Close social links" : "Open social links"}
        aria-expanded={open}
        onClick={() => set(!open)}
      >
        {open ? <FaXmark /> : <FaLink />}
      </button>
      {links.map(([Icon, title, url], i) => (
        <a
          key={title}
          href={url}
          aria-label={title}
          aria-hidden={!open}
          tabIndex={open ? 0 : -1}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            "--i": i,
          }}
        >
          <Icon />
        </a>
      ))}
    </div>
  );
}
