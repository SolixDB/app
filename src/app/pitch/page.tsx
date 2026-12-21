import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PitchControls } from "@/components/PitchControls";
import { site } from "@/config/site";

const description =
  "The SolixDB pitch: Stellar history you can look up and check, built in the open.";

export const metadata: Metadata = {
  title: `Pitch | ${site.name}`,
  description,
  alternates: { canonical: "/pitch" },
  openGraph: {
    type: "website",
    siteName: site.name,
    title: `Pitch | ${site.name}`,
    description,
    url: "/pitch",
  },
  twitter: {
    card: "summary_large_image",
    site: "@solixdb",
    title: `Pitch | ${site.name}`,
    description,
  },
};

const problems = [
  {
    title: "Seven days, then gone",
    body: "Stock RPC keeps about a week of events and transactions.",
  },
  { title: "Horizon is on its way out", body: "Apps on it have to move their history somewhere." },
  {
    title: "Infinite scroll stops at ledgers",
    body: "The data lake reaches raw ledgers only. Decode it yourself.",
  },
  { title: "Full history means a warehouse", body: "SQL in BigQuery. A new stack, not an API." },
  { title: "Or run your own indexer", body: "Months to build. Servers forever." },
  {
    title: "So teams cut corners",
    body: "Wallets with no history. Dashboards that start last Tuesday.",
  },
];

const steps = [
  { title: "Look it up", body: "Contract events, a transaction or an account's history." },
  {
    title: "Check it",
    body: "One verify command tests Soroban events against Stellar's hash chain.",
  },
  { title: "Pay per lookup", body: "Free to start. Heavy users pay in USDC, with no signup." },
];

const built = [
  { title: "Reads the public data lake", body: "No archive node to babysit." },
  { title: "Replays in parallel", body: "Parallel downloads, delivered in order." },
  { title: "Resumes from a checkpoint", body: "Crash, restart, carry on." },
  { title: "Follows the tip", body: "Live ledgers, one after another, forever." },
];

const customers = [
  { title: "Wallets", body: "Account history that goes back months, not days." },
  { title: "DeFi and dashboards", body: "Charts that start at launch, not last week." },
  { title: "Exchanges and custodians", body: "Reconciliation and audit trails." },
  { title: "Explorers and analytics", body: "Every event, queryable and live." },
  { title: "Trading teams", body: "Backtest on history. Act on the live stream." },
];

const comparison = [
  { name: "Stock RPC", history: "~7 days", api: "Standard RPC", ops: "None", open: "Yes" },
  { name: "Data warehouse", history: "Full", api: "SQL", ops: "New stack", open: "No" },
  { name: "Third-party APIs", history: "Full", api: "Vendor-specific", ops: "None", open: "No" },
  { name: "Own indexer", history: "Full", api: "Yours to build", ops: "Heavy", open: "Yours" },
  { name: "SolixDB", history: "Jan 2026 on*", api: "Simple REST*", ops: "None", open: "Yes" },
];

const tiers = [
  { name: "Open source", price: "Free", body: "Self-host the Rust engine. Every line public." },
  {
    name: "Hosted",
    price: "Free tier",
    body: "A public endpoint any Stellar developer can use. Heavy users pay for volume.",
  },
  { name: "Enterprise", price: "Contract", body: "Dedicated deployment, SLAs, custom exports." },
];

const deliverables = [
  {
    title: "Lookup API",
    body: "Contract events, transactions and account history, with a free tier.",
  },
  { title: "Verify command", body: "Shows whether any Soroban event is missing from an answer." },
  { title: "Pay per lookup", body: "A USDC payment channel on Soroban. Testnet first." },
  { title: "Capped program keys", body: "Let your own program pay, up to a limit you set." },
];

const SLIDE_COUNT = 10;

function Slide({
  eyebrow,
  title,
  children,
  className = "",
}: {
  eyebrow?: string;
  title?: React.ReactNode;
  children?: React.ReactNode;
  className?: string;
}) {
  return (
    <section
      data-slide
      className={`relative flex min-h-svh snap-start flex-col justify-center overflow-hidden ${className}`}
    >
      <div className="mx-auto w-full max-w-7xl px-6 pt-28 pb-20 sm:px-8">
        {eyebrow && (
          <p className="text-sm font-semibold uppercase tracking-[0.14em] text-brand">{eyebrow}</p>
        )}
        {title && (
          <h2 className="mt-4 max-w-4xl text-[40px] font-medium leading-[0.95] tracking-[-0.05em] sm:text-[64px]">
            {title}
          </h2>
        )}
        {children}
      </div>
    </section>
  );
}

function Grid({
  items,
  columns = "sm:grid-cols-2 lg:grid-cols-3",
}: {
  items: { title: string; body: string }[];
  columns?: string;
}) {
  return (
    <div
      className={`mt-12 grid gap-px overflow-hidden border border-white/10 bg-white/10 ${columns}`}
    >
      {items.map((item) => (
        <div key={item.title} className="bg-ink p-6 sm:p-8">
          <h3 className="text-lg font-semibold tracking-[-0.03em] sm:text-xl">{item.title}</h3>
          <p className="mt-2 text-base font-medium leading-snug tracking-[-0.02em] text-white/45">
            {item.body}
          </p>
        </div>
      ))}
    </div>
  );
}

function DitherBand() {
  return (
    <div aria-hidden className="absolute inset-x-0 bottom-0 h-40 bg-brand">
      <Image
        src="/hero-cta-bg-hover.webp"
        alt=""
        fill
        sizes="100vw"
        className="object-cover mix-blend-multiply"
      />
    </div>
  );
}

export default function PitchPage() {
  return (
    <div data-pitch>
      <header className="fixed inset-x-0 top-0 z-50 bg-ink/80 backdrop-blur-sm">
        <nav className="mx-auto flex h-20 w-full max-w-7xl items-center justify-between px-6 sm:px-8">
          <Link href="/" aria-label="SolixDB home">
            <Image
              src="/logo.png"
              alt={site.name}
              width={104}
              height={28}
              priority
              className="h-7 w-auto"
            />
          </Link>
          <PitchControls total={SLIDE_COUNT} />
        </nav>
      </header>

      <main>
        <Slide>
          <h1 className="text-[52px] font-medium leading-[0.85] tracking-[-0.06em] sm:text-[clamp(52px,10.5vw,128px)]">
            Your edge
            <br />
            is time.
          </h1>
          <p className="mt-10 max-w-2xl text-lg font-medium leading-tight tracking-[-0.03em] text-white/70 sm:text-2xl">
            Every Stellar ledger since Soroban launched, replayed and followed live. Open source, in
            Rust.
          </p>
          <DitherBand />
        </Slide>

        <Slide eyebrow="The problem" title="RPC forgets after a week.">
          <Grid items={problems} />
          <p className="mt-6 text-sm font-medium text-white/35">
            Sources: Stellar developer docs on RPC retention (default 120,960 ledgers) and the
            Horizon to RPC migration guide.
          </p>
        </Slide>

        <Slide eyebrow="What we're building" title="Look it up. Check it yourself.">
          <ol className="mt-12 grid gap-10 sm:grid-cols-3">
            {steps.map((step, i) => (
              <li key={step.title} className="border-t border-white/15 pt-6">
                <span className="text-5xl font-medium tracking-[-0.05em] text-brand">{i + 1}</span>
                <h3 className="mt-6 text-2xl font-semibold tracking-[-0.04em]">{step.title}</h3>
                <p className="mt-2 text-lg font-medium leading-snug tracking-[-0.02em] text-white/45">
                  {step.body}
                </p>
              </li>
            ))}
          </ol>
          <p className="mt-14 text-xl font-medium tracking-[-0.03em] sm:text-2xl">
            No signup. No warehouse. <span className="text-brand">No indexer to run.</span>
          </p>
        </Slide>

        <Slide eyebrow="What's built" title="The engine already runs.">
          <p className="mt-6 max-w-2xl text-lg font-medium leading-snug tracking-[-0.03em] text-white/45 sm:text-xl">
            Open-source Rust. Replays every Stellar ledger since Soroban launched in February 2024,
            then keeps up live. An open archive is also online, from January 2026 on.
          </p>
          <Grid items={built} columns="sm:grid-cols-2 lg:grid-cols-4" />
        </Slide>

        <Slide eyebrow="Who it's for" title="Anyone who needs yesterday.">
          <Grid items={customers} columns="sm:grid-cols-2 lg:grid-cols-5" />
          <p className="mt-10 max-w-3xl text-lg font-medium leading-snug tracking-[-0.03em] text-white/70 sm:text-xl">
            Each of them is rebuilding the same history on their own. Build it once, in the open,
            and the whole ecosystem gets it.
          </p>
        </Slide>

        <Slide eyebrow="The landscape" title="Simple lookups. Open files. Open source.">
          <div className="mt-10 grid gap-px overflow-hidden border border-white/10 bg-white/10 sm:hidden">
            {comparison.map((row) => {
              const ours = row.name === site.name;
              return (
                <div key={row.name} className="bg-ink p-5">
                  <h3
                    className={`text-lg font-semibold tracking-[-0.03em] ${ours ? "text-brand" : ""}`}
                  >
                    {row.name}
                  </h3>
                  <dl className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2 text-sm font-medium tracking-[-0.02em]">
                    {[
                      ["History", row.history],
                      ["Interface", row.api],
                      ["Ops burden", row.ops],
                      ["Open source", row.open],
                    ].map(([label, value]) => (
                      <div key={label}>
                        <dt className="text-white/35">{label}</dt>
                        <dd className={ours ? "text-white" : "text-white/60"}>{value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              );
            })}
          </div>
          <div className="mt-12 hidden sm:block">
            <table className="w-full text-left text-base font-medium tracking-[-0.02em] sm:text-lg">
              <thead className="text-sm uppercase tracking-[0.1em] text-white/35">
                <tr>
                  <th className="pb-4 font-semibold" />
                  <th className="pb-4 font-semibold">History</th>
                  <th className="pb-4 font-semibold">Interface</th>
                  <th className="pb-4 font-semibold">Ops burden</th>
                  <th className="pb-4 font-semibold">Open source</th>
                </tr>
              </thead>
              <tbody>
                {comparison.map((row) => {
                  const ours = row.name === site.name;
                  return (
                    <tr
                      key={row.name}
                      className={`border-t border-white/10 ${ours ? "text-white" : "text-white/45"}`}
                    >
                      <td className={`py-5 font-semibold ${ours ? "text-brand" : "text-white"}`}>
                        {row.name}
                      </td>
                      <td className="py-5">{row.history}</td>
                      <td className="py-5">{row.api}</td>
                      <td className="py-5">{row.ops}</td>
                      <td className="py-5">{row.open}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <p className="mt-6 text-sm font-medium text-white/35">
            * The lookup API is in development. The archive starts in January 2026 today, and the
            backfill to Soroban&apos;s launch in February 2024 is under way.
          </p>
        </Slide>

        <Slide eyebrow="How it lasts" title="Free to use. Sustained by hosting.">
          <div className="mt-12 grid gap-px overflow-hidden border border-white/10 bg-white/10 sm:grid-cols-3">
            {tiers.map((tier) => (
              <div key={tier.name} className="bg-ink p-6 sm:p-8">
                <p className="text-sm font-semibold uppercase tracking-[0.14em] text-white/35">
                  {tier.name}
                </p>
                <p className="mt-4 text-5xl font-medium tracking-[-0.05em]">{tier.price}</p>
                <p className="mt-4 text-base font-medium leading-snug tracking-[-0.02em] text-white/45">
                  {tier.body}
                </p>
              </div>
            ))}
          </div>
          <p className="mt-10 max-w-3xl text-lg font-medium leading-snug tracking-[-0.03em] text-white/70 sm:text-xl">
            Open source makes it everyone&apos;s. Hosting keeps it running.
          </p>
        </Slide>

        <Slide eyebrow="Why now" title="Every app needs a new home for history.">
          <div className="mt-12 grid gap-10 sm:grid-cols-3">
            {[
              ["Horizon", "is heading for deprecation. Its users must migrate."],
              ["RPC", "is the new standard, and it keeps about a week."],
              ["Soroban", "apps are maturing. Their history keeps growing."],
            ].map(([lead, rest]) => (
              <p
                key={lead}
                className="border-t border-white/15 pt-6 text-xl font-medium leading-snug tracking-[-0.03em] text-white/45 sm:text-2xl"
              >
                <span className="text-white">{lead}</span> {rest}
              </p>
            ))}
          </div>
        </Slide>

        <Slide eyebrow="Roadmap" title="What ships next.">
          <Grid items={deliverables} columns="sm:grid-cols-2 lg:grid-cols-4" />
          <p className="mt-10 max-w-3xl text-lg font-medium leading-snug tracking-[-0.03em] text-white/70 sm:text-xl">
            Everything ships open source under MIT or Apache-2.0. The missing piece of
            Stellar&apos;s data stack.
          </p>
        </Slide>

        <Slide>
          <h2 className="text-[52px] font-medium leading-[0.85] tracking-[-0.06em] sm:text-[clamp(52px,10.5vw,128px)]">
            Your edge
            <br />
            <span className="text-brand">is time.</span>
          </h2>
          <div className="mt-12 flex flex-wrap gap-x-10 gap-y-4 text-xl font-semibold tracking-[-0.04em] sm:text-2xl">
            <Link href="/" className="hover:text-brand">
              solixdb.com
            </Link>
            <a
              href={site.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-brand"
            >
              GitHub
            </a>
            <a
              href={site.links.x}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-brand"
            >
              X
            </a>
          </div>
          <DitherBand />
        </Slide>
      </main>
    </div>
  );
}
