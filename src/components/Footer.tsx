import React from "react";

const LINKS = [
  { label: "GITHUB", href: "https://github.com/Partha-zzz" },
  { label: "LINKEDIN", href: "https://www.linkedin.com/in/partha-sarathi-sarkar-7385a8367/" },
  { label: "EMAIL", href: "mailto:atomic.here007@gmail.com" },
];

const TILES = ["hover:bg-[#FFD600]", "hover:bg-[#635BFF] hover:text-white"];

export default function Footer() {
  return (
    <footer className="w-full mt-16 md:mt-24 border-t-3 border-line bg-paper text-fg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-10">
        {/* Oversized name; each letter is a key you can poke */}
        <div aria-label="Partha" role="img" className="grid grid-cols-6 border-3 border-line rounded-2xl overflow-hidden divide-x-3 divide-line">
          {"PARTHA".split("").map((letter, i) => (
            <span
              key={i}
              aria-hidden="true"
              className={`group/letter flex items-end justify-center overflow-hidden font-extrabold leading-[0.78] text-[17vw] xl:text-[218px] pt-[0.18em] pb-[0.1em] select-none transition-colors duration-150 hover:text-ink ${TILES[i % 2]}`}
            >
              <span className="block transition-transform duration-200 ease-out group-hover/letter:-translate-y-[0.09em] group-hover/letter:-rotate-6">{letter}</span>
            </span>
          ))}
        </div>

        <div className="mt-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-5 font-mono text-sm font-bold">
          <span>BUILT WITH CODE + CURIOSITY ⚡</span>
          <ul className="flex flex-wrap gap-3">
            {LINKS.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  {...(link.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="block px-3 py-1.5 border-2 border-line rounded hover:bg-[#FFD600] hover:text-ink transition-colors"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <span className="text-mute">© 2026 PARTHA</span>
        </div>
      </div>
    </footer>
  );
}
