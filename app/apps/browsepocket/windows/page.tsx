import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { FeatureGrid } from "@/components/apps/feature-grid";
import { StatusBadge } from "@/components/apps/status-badge";
import { Markdown } from "@/components/content/markdown";
import { SITE_URL, SUPPORT_EMAIL } from "@/lib/constants";
import { getWindowsApp } from "@/lib/content";
import { appThemeStyle } from "@/lib/utils";

const PATH = "/apps/browsepocket/windows";
// The screenshots are whole windows on a 1920-pixel-wide screen.
const SHOT = { width: 1920, height: 1020 };
const FRAME = "overflow-hidden rounded-xl border border-white/15 bg-card shadow-2xl shadow-black/30";

export async function generateMetadata(): Promise<Metadata> {
  const app = await getWindowsApp("browsepocket");
  const description = `${app.name}: ${app.tagline}, from SouMoster. No account and no ads.`;
  return {
    title: app.name,
    description,
    alternates: { canonical: PATH },
    openGraph: { title: app.name, description, url: PATH },
  };
}

export default async function BrowsePocketWindowsPage() {
  const app = await getWindowsApp("browsepocket");
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: app.name,
    description: app.tagline,
    applicationCategory: "BrowserApplication",
    operatingSystem: "Windows 10, Windows 11",
    softwareVersion: app.version,
    url: `${SITE_URL}${PATH}`,
    author: { "@type": "Organization", name: "SouMoster", url: SITE_URL },
  };

  return (
    <article style={appThemeStyle(app)} className="app-theme">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <section className="relative overflow-hidden pt-28 pb-12">
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse at 80% 20%, color-mix(in srgb, var(--app) 28%, transparent), transparent 55%)",
          }}
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="eyebrow">Web · Windows</p>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <h1 className="headline text-4xl sm:text-6xl">{app.name}</h1>
            <StatusBadge status={app.status} />
          </div>
          <p className="mt-4 max-w-xl text-lg text-muted">{app.tagline}</p>
          <ul className="mt-6 flex flex-wrap gap-2">
            {[...app.highlights, app.requirements].map((chip) => (
              <li key={chip} className="rounded-full border border-border px-3 py-1 text-sm text-muted">
                {chip}
              </li>
            ))}
          </ul>
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm font-semibold">
            <Link href="/apps/browsepocket" className="text-primary underline-offset-4 hover:underline">
              BrowsePocket for Android
            </Link>
            <a href="#privacy-facts-title" className="text-primary underline-offset-4 hover:underline">
              Privacy at a glance
            </a>
            <Link href={`${PATH}/privacy`} className="text-primary underline-offset-4 hover:underline">
              Privacy policy
            </Link>
          </div>
          <div className={`mt-10 ${FRAME}`}>
            <Image src={app.hero.src} alt={app.hero.alt} {...SHOT} priority className="h-auto w-full" sizes="(min-width: 1280px) 1216px, 100vw" />
          </div>
        </div>
      </section>

      <div className="mx-auto flex max-w-7xl flex-col gap-16 px-4 py-8 sm:px-6 lg:px-8">
        <section aria-labelledby="screens-title">
          <h2 id="screens-title" className="headline text-3xl">
            On the PC
          </h2>
          <ul className="mt-6 grid gap-6 md:grid-cols-2">
            {app.screenshots.map((shot) => (
              <li key={shot.src}>
                <figure>
                  <a href={shot.src} target="_blank" rel="noopener noreferrer" className={`block ${FRAME}`}>
                    <Image src={shot.src} alt={shot.alt} {...SHOT} className="h-auto w-full" sizes="(min-width: 768px) 600px, 100vw" />
                  </a>
                  <figcaption className="mt-2 text-sm text-muted">{shot.caption}</figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="about-app-title">
          <h2 id="about-app-title" className="headline text-3xl">
            About {app.name}
          </h2>
          <div className="mt-4 max-w-3xl">
            <Markdown html={app.bodyHtml} />
          </div>
        </section>

        <FeatureGrid features={app.features} />

        <section aria-labelledby="privacy-facts-title">
          <h2 id="privacy-facts-title" className="headline scroll-mt-28 text-3xl">
            Privacy at a glance
          </h2>
          <dl className="mt-6 divide-y divide-border rounded-2xl border border-border">
            {app.facts.map((fact) => (
              <div key={fact.label} className="grid gap-1 px-4 py-3 sm:grid-cols-[220px_1fr] sm:items-baseline">
                <dt className="text-sm text-muted">{fact.label}</dt>
                <dd className="font-medium">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section aria-labelledby="questions-title">
          <h2 id="questions-title" className="headline text-3xl">
            Questions
          </h2>
          <div className="mt-6 divide-y divide-border rounded-2xl border border-border">
            {app.faqs.map((faq) => (
              <details key={faq.q} className="px-4 py-3">
                <summary className="cursor-pointer font-medium">{faq.q}</summary>
                <p className="mt-2 max-w-3xl text-sm text-muted">{faq.a}</p>
              </details>
            ))}
          </div>
          <p className="mt-6 text-sm text-muted">
            Anything else:{" "}
            <a className="text-primary" href={`mailto:${SUPPORT_EMAIL}`}>
              {SUPPORT_EMAIL}
            </a>
          </p>
        </section>
      </div>
    </article>
  );
}
