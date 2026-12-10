import Link from "next/link";
import Image from "next/image";
import { site } from "@/config/site";

const socialLinks = [
  {
    label: "X",
    href: site.links.x,
    icon: (
      <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
  {
    label: "GitHub",
    href: site.links.github,
    icon: (
      <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
      </svg>
    ),
  },
];

const footerColumns = [
  {
    title: "Open Source",
    links: [{ href: site.links.github, label: "GitHub" }],
  },
  {
    title: "Connect",
    links: [{ href: site.links.x, label: "X (Twitter)" }],
  },
];

export function Footer() {
  return (
    <footer className="flex w-full justify-center px-6 pt-12 pb-10 sm:px-8">
      <div className="flex w-full max-w-7xl flex-col gap-8">
        <div className="flex flex-col gap-10 pb-6 lg:flex-row lg:justify-between">
          <div>
            <Link href="/" aria-label="SolixDB home" className="group inline-flex items-center">
              <Image
                src="/logo.png"
                alt="SolixDB"
                width={104}
                height={28}
                className="h-7 w-auto group-hover:opacity-70"
              />
            </Link>
            <p className="mt-5 max-w-[220px] text-base font-medium leading-relaxed tracking-[-0.03em] text-white/45">
              The open-source Rust data layer for blockchains
            </p>
          </div>

          <div className="flex gap-16 lg:gap-24">
            {footerColumns.map((column) => (
              <div key={column.title} className="flex flex-col items-start">
                <h3 className="text-lg font-semibold tracking-[-0.05em] text-white">
                  {column.title}
                </h3>
                <div className="mt-5 flex flex-col items-start">
                  {column.links.map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[17px] font-medium leading-8 tracking-[-0.03em] text-white/55 transition duration-150 ease-out hover:text-white"
                    >
                      {link.label}
                    </a>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-8">
          <div className="flex flex-col gap-6 border-white/10 md:border-t md:pt-8 lg:flex-row lg:items-center lg:justify-between">
            <p className="text-[15px] font-medium tracking-[-0.03em] text-white/40">
              © {new Date().getFullYear()} {site.name}. All rights reserved.
            </p>
            <div className="hidden items-center gap-3 md:flex">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-11 w-11 items-center justify-center rounded-full bg-white/[0.05] text-white transition duration-150 ease-out hover:-translate-y-0.5 hover:bg-white/[0.1] active:translate-y-0"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
