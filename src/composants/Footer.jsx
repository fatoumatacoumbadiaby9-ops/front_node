import React from "react";

const Footer = () => {
  return (
    <footer
      className="w-full text-white py-5 px-10 text-center border-t border-white/10"
      style={{ background: 'linear-gradient(90deg, #6366f1, #8b5cf6, #ec4899, #f59e0b, #10b981)' }}>
      <p className="text-white/80 text-sm flex items-center justify-center gap-2">
        <span className="w-1.5 h-1.5 rounded-full bg-white/60 inline-block" />
        © 2026 Mini Stack Overflow · Tous droits réservés
        <span className="w-1.5 h-1.5 rounded-full bg-white/60 inline-block" />
      </p>
    </footer>
  );
};

export default Footer;