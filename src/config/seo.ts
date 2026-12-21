import type { Metadata } from "next";
import { site } from "@/config/site";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: site.title,
  description: site.description,
  keywords: site.keywords,
  applicationName: site.name,
  alternates: { canonical: "/" },
  icons: { icon: "/favicon.ico" },
  openGraph: {
    type: "website",
    siteName: site.name,
    title: site.title,
    description: site.description,
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    site: "@solixdb",
    title: site.title,
    description: site.description,
  },
};

export const jsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: site.name,
  url: site.url,
  description: site.description,
  applicationCategory: "DeveloperApplication",
  operatingSystem: "Any",
  offers: { "@type": "Offer", price: 0, priceCurrency: "USD" },
  sameAs: Object.values(site.links),
};

export const llmsTxt = `# ${site.name}

> ${site.description}

Tagline: "Your edge is time."

## What it does today

- Replays every Stellar ledger since Soroban launched (February 2024) from the public Stellar data lake
- Downloads ledger ranges in parallel and delivers them in ledger order
- Resumes from a checkpoint after a crash or restart
- Follows new ledgers live as they close
- Publishes an open ledger archive from January 2026 on at archive.solixdb.com
- Written in Rust, licensed MIT OR Apache-2.0

## In development

- Lookup API with a free tier: Soroban contract events, transactions and account history from January 2026 on, past the roughly 7-day window a stock RPC node keeps
- A verify command that checks Soroban events against the Stellar ledger hash chain
- Pay-per-lookup in USDC over a Soroban payment channel, on testnet first

## Links

- [Website](${site.url})
- [Pitch](${site.url}/pitch): the problem, what we are building, and how it stays sustainable
- [Stellar engine source](https://github.com/SolixDB/stellar-engine)
- [GitHub organization](${site.links.github})
- [X](${site.links.x})
`;
