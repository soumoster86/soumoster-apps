import Link from "next/link";
import { AppTile } from "@/components/ecosystem/app-tile";
import { JOURNEYS } from "@/lib/ecosystem";
import type { AppRecord } from "@/lib/schema";
import { appThemeStyle } from "@/lib/utils";

/** The first journey from the ecosystem page, with the way to the rest. */
export function EcosystemTeaser({ apps }: { apps: AppRecord[] }) {
  const journey = JOURNEYS[0];
  if (!journey) return null;

  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8" aria-labelledby="ecosystem-title">
      <h2 id="ecosystem-title" className="headline text-3xl sm:text-4xl">
        Better together
      </h2>
      <p className="mt-3 max-w-2xl text-muted">
        The apps hand things to each other. This is how the morning news becomes a note you keep.
      </p>
      <ol className="mt-8 grid gap-6 md:grid-cols-3">
        {journey.steps.map((step) => {
          const app = apps.find((item) => item.slug === step.app);
          return app ? (
            <li key={step.app} style={appThemeStyle(app)} className="app-theme flex gap-4">
              <AppTile icon={app.icon} />
              <div className="min-w-0">
                <h3 className="font-semibold">{app.name}</h3>
                <p className="mt-1 text-sm text-muted">{step.text}</p>
              </div>
            </li>
          ) : null;
        })}
      </ol>
      <Link href="/ecosystem" className="mt-8 inline-flex rounded-xl border border-border px-5 py-3 text-sm font-semibold">
        See how the apps connect
      </Link>
    </section>
  );
}
