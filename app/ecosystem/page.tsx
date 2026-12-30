import type { Metadata } from "next";
import Link from "next/link";
import { AppTile } from "@/components/ecosystem/app-tile";
import { PocketMap } from "@/components/ecosystem/pocket-map";
import { getApps, type AppContent } from "@/lib/content";
import { ECOSYSTEM_FAQS, JOURNEYS, POCKET_LINKS, POCKET_ROLES } from "@/lib/ecosystem";
import { appThemeStyle, countWord } from "@/lib/utils";

const description =
  "How the Pocket apps work together: AIPocket summarises your FeedPocket news, NotesPocket keeps it, and every other hand-off between the apps, with no account.";

export const metadata: Metadata = {
  title: "The Pocket ecosystem",
  description,
  alternates: { canonical: "/ecosystem" },
  openGraph: { title: "The Pocket ecosystem", description, url: "/ecosystem" },
};

/** Stops the build when the map names an app the catalogue does not have, or misses one it does. */
function checkSlugs(bySlug: Map<string, AppContent>) {
  const named = [
    ...POCKET_LINKS.flatMap((link) => [link.from, link.to]),
    ...JOURNEYS.flatMap((journey) => journey.steps.map((step) => step.app)),
    ...Object.keys(POCKET_ROLES),
  ];
  const unknown = named.filter((slug) => !bySlug.has(slug));
  const missing = [...bySlug.keys()].filter((slug) => !POCKET_ROLES[slug]);
  if (unknown.length > 0) throw new Error(`lib/ecosystem.ts names apps that do not exist: ${unknown.join(", ")}`);
  if (missing.length > 0) throw new Error(`lib/ecosystem.ts has no role for: ${missing.join(", ")}`);
}

export default async function EcosystemPage() {
  const apps = await getApps();
  const bySlug = new Map(apps.map((app) => [app.slug, app]));
  checkSlugs(bySlug);

  const aiLinks = POCKET_LINKS.filter((link) => link.via === "ai");
  const appCount = countWord(apps.length);
  const unreleased = apps.every((app) => app.status === "in-development" || app.status === "coming-soon");

  const partners = (slug: string, side: "to" | "from") => {
    const other = side === "to" ? "from" : "to";
    const slugs = new Set(POCKET_LINKS.filter((link) => link[other] === slug).map((link) => link[side]));
    return apps.filter((app) => slugs.has(app.slug));
  };

  return (
    <div className="mx-auto max-w-7xl px-4 pt-28 pb-20 sm:px-6 lg:px-8">
      <PocketMap apps={apps.map(({ slug, name, icon, accent }) => ({ slug, name, icon, accent }))}>
        <h1 className="headline text-4xl text-balance sm:text-5xl">
          {appCount} small apps that hand things to each other
        </h1>
        <p className="mt-5 max-w-xl text-lg text-muted">
          Each Pocket app does one job. Together they finish it: AIPocket summarises the news in FeedPocket, and
          NotesPocket keeps the summary. Pick an app to see what it gives and what it gets.
        </p>
      </PocketMap>

      <section className="mt-24" aria-labelledby="journeys-title">
        <h2 id="journeys-title" className="headline text-3xl sm:text-4xl">
          One thing, from start to finish
        </h2>
        <p className="mt-3 max-w-2xl text-muted">
          What a few of the apps do when they are on the same phone. You tap each step, and nothing moves by itself.
        </p>
        <ul className="mt-6">
          {JOURNEYS.map((journey) => (
            <li key={journey.title} className="grid gap-6 border-t border-border py-8 lg:grid-cols-[17rem_minmax(0,1fr)] lg:gap-12">
              <div>
                <h3 className="text-xl font-semibold">{journey.title}</h3>
                <p className="mt-2 text-sm text-muted">{journey.gain}</p>
              </div>
              <ol className="grid gap-0 md:auto-cols-fr md:grid-flow-col">
                {journey.steps.map((step, index) => {
                  const app = bySlug.get(step.app)!;
                  const last = index === journey.steps.length - 1;
                  return (
                    <li
                      key={step.app}
                      style={appThemeStyle(app)}
                      className="app-theme relative flex gap-4 pb-6 last:pb-0 md:block md:pr-6 md:pb-0"
                    >
                      {last ? null : (
                        <span
                          aria-hidden="true"
                          className="absolute top-10 bottom-0 left-5 w-px bg-[var(--app)] opacity-60 md:top-5 md:right-0 md:bottom-auto md:left-10 md:h-px md:w-auto"
                        />
                      )}
                      <AppTile icon={app.icon} className="relative" />
                      <div className="min-w-0 md:mt-3">
                        <Link href={`/apps/${app.slug}`} className="font-heading font-semibold underline-offset-4 hover:underline">
                          {app.name}
                        </Link>
                        <p className="mt-1 text-sm text-muted">{step.text}</p>
                      </div>
                    </li>
                  );
                })}
              </ol>
            </li>
          ))}
        </ul>
      </section>

      <section
        style={appThemeStyle(bySlug.get("aipocket")!)}
        className="app-theme mt-16 grid gap-10 rounded-3xl bg-[color:color-mix(in_srgb,var(--app)_10%,var(--background))] p-6 sm:p-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-14"
        aria-labelledby="ai-title"
      >
        <div>
          <h2 id="ai-title" className="headline text-3xl sm:text-4xl">
            One AI for {countWord(aiLinks.length).toLowerCase()} apps
          </h2>
          <p className="mt-4 text-muted">
            You could give every app its own AI key and let each one send your text to a server. Or you download one
            model in AIPocket and the others use it.
          </p>
          <p className="mt-4 text-muted">
            It runs on the phone, so a note, a scan or a month of spending is read without being uploaded. It works
            in Airplane Mode, and it costs nothing per question. Most of these apps also accept your own OpenAI or Gemini key if
            you prefer that. AI stays optional: every app does its own job without it.
          </p>
          <Link
            href="/apps/aipocket"
            className="mt-6 inline-flex rounded-xl border border-[var(--app)] px-5 py-3 text-sm font-semibold"
          >
            See the AIPocket page
          </Link>
        </div>
        <ul className="grid gap-x-8 gap-y-6 sm:grid-cols-2">
          {aiLinks.map((link) => {
            const app = bySlug.get(link.to)!;
            return (
              <li key={link.to} style={appThemeStyle(app)} className="app-theme flex gap-3">
                <AppTile icon={app.icon} />
                <div className="min-w-0">
                  <h3 className="font-semibold">{app.name}</h3>
                  <p className="mt-0.5 text-sm text-muted">{link.what}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="mt-24" aria-labelledby="roles-title">
        <h2 id="roles-title" className="headline text-3xl sm:text-4xl">
          Why each one is worth having
        </h2>
        <p className="mt-3 max-w-2xl text-muted">
          Start with the app you need today. Each one you add gives the rest somewhere new to send things.
        </p>
        <ul className="mt-6">
          {apps.map((app) => (
            <li
              key={app.slug}
              id={app.slug}
              style={appThemeStyle(app)}
              className="app-theme grid scroll-mt-24 gap-x-10 gap-y-4 border-t border-border py-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]"
            >
              <div className="flex gap-4">
                <AppTile icon={app.icon} className="h-12 w-12" glyphClassName="h-6 w-6" />
                <div className="min-w-0">
                  <h3 className="text-lg font-semibold">
                    <Link href={`/apps/${app.slug}`} className="underline-offset-4 hover:underline">
                      {app.name}
                    </Link>
                  </h3>
                  <p className="mt-1 text-muted">{POCKET_ROLES[app.slug]}</p>
                </div>
              </div>
              <dl className="grid content-start gap-2 text-sm">
                <Partners label="Gives to" apps={partners(app.slug, "to")} />
                <Partners label="Gets from" apps={partners(app.slug, "from")} />
              </dl>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-20" aria-labelledby="questions-title">
        <h2 id="questions-title" className="headline text-3xl sm:text-4xl">
          Before you install a few
        </h2>
        <dl className="mt-8 grid gap-x-12 gap-y-8 md:grid-cols-2">
          {ECOSYSTEM_FAQS.map((faq) => (
            <div key={faq.q}>
              <dt className="font-heading font-semibold">{faq.q}</dt>
              <dd className="mt-2 text-muted">{faq.a}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-12 flex flex-wrap items-center gap-x-5 gap-y-3">
          <Link href="/apps" className="rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-white">
            See all {appCount.toLowerCase()} apps
          </Link>
          {unreleased ? (
            <p className="text-sm text-muted">The apps are still in development, so some hand-offs may change before release.</p>
          ) : null}
        </div>
      </section>
    </div>
  );
}

function Partners({ label, apps }: { label: string; apps: AppContent[] }) {
  return (
    <div className="grid grid-cols-[5rem_minmax(0,1fr)] gap-3">
      <dt className="text-muted">{label}</dt>
      <dd>{apps.length > 0 ? apps.map((app) => app.name).join(", ") : "No other app"}</dd>
    </div>
  );
}
