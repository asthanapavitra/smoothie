import { motion } from "framer-motion";
import { useState } from "react";

export default function Navbar() {
  const [active, setActive] = useState("Home");

  const links = ["Home", "About", "Shop", "Contact"];

  return (
   <motion.nav
  initial={{ y: -80, opacity: 0 }}
  animate={{ y: 0, opacity: 1 }}
  transition={{ duration: 0.6, ease: "easeOut" }}
  className="absolute top-6 left-1/2 -translate-x-1/2 
             w-[90%] max-w-6xl flex items-center 
             justify-between px-8 py-2
             bg-transparent
             rounded-full
             z-50"
>
      {/* Logo */}
      <h1 className="text-white font-semibold text-lg tracking-wide">
        Smoothify
      </h1>

      {/* Center Links */}
      <div className="relative flex gap-2 bg-white/10 p-1 rounded-full">
        {links.map((link) => (
          <button
            key={link}
            onClick={() => setActive(link)}
            className="relative px-6 py-2 text-sm font-medium text-white rounded-full z-10"
          >
            {active === link && (
              <motion.span
                layoutId="active-pill"
                className="absolute inset-0 bg-white rounded-full"
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
              />
            )}
            <span
              className={`relative z-20 ${
                active === link ? "text-black" : "text-white"
              }`}
            >
              {link}
            </span>
          </button>
        ))}
      </div>

      {/* Profile Icon */}
      <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center text-white">
        👤
      </div>
    </motion.nav>
  );
}