"use client";

import Link from "next/link";
import { useMemo, useState, type ReactNode } from "react";
import { AppTile } from "@/components/ecosystem/app-tile";
import { POCKET_LINKS, POCKET_ROLES, type PocketLink } from "@/lib/ecosystem";
import type { AppRecord } from "@/lib/schema";
import { appThemeStyle, cn } from "@/lib/utils";

export type MapApp = Pick<AppRecord, "slug" | "name" | "icon" | "accent">;

const HUB = "aipocket";
const CENTRE = 50;
const RING_RADIUS = 41;

/** Neighbours on the ring are apps that often hand things to each other, which keeps the lines short. */
const RING = [
  "notespocket",
  "feedpocket",
  "playpocket",
  "browsepocket",
  "filepocket",
  "readpocket",
  "scanpocket",
  "cardspocket",
  "healthpocket",
  "passpocket",
  "pockethub",
  "photopocket",
  "toolspocket",
  "expensepocket",
  "voicepocket",
  "calendarpocket",
];

interface Point {
  x: number;
  y: number;
}

function positionOf(slug: string, ring: string[]): Point {
  if (slug === HUB) return { x: CENTRE, y: CENTRE };
  const angle = (ring.indexOf(slug) / ring.length) * Math.PI * 2 - Math.PI / 2;
  return { x: CENTRE + RING_RADIUS * Math.cos(angle), y: CENTRE + RING_RADIUS * Math.sin(angle) };
}

/** A curve from one tile's edge to the other's, and the arrowhead at its end. */
function edgeShape(from: Point, to: Point, fromRadius: number, toRadius: number) {
  const mid = { x: (from.x + to.x) / 2, y: (from.y + to.y) / 2 };
  const length = Math.hypot(to.x - from.x, to.y - from.y);
  const side = { x: -(to.y - from.y) / length, y: (to.x - from.x) / length };
  const touchesHub = (from.x === CENTRE && from.y === CENTRE) || (to.x === CENTRE && to.y === CENTRE);
  const midToCentre = Math.hypot(mid.x - CENTRE, mid.y - CENTRE);

  // Ring lines bow inward. The sideways shift keeps a pair of opposite links apart.
  const shift = touchesHub ? 5 : 4;
  const pull = touchesHub ? 0 : 0.35;
  let control = {
    x: mid.x + (CENTRE - mid.x) * pull + side.x * shift,
    y: mid.y + (CENTRE - mid.y) * pull + side.y * shift,
  };
  if (!touchesHub && midToCentre < 24) {
    // This one would run under AIPocket, so its halfway point is moved clear of the tile.
    const out = midToCentre < 1 ? side : { x: (mid.x - CENTRE) / midToCentre, y: (mid.y - CENTRE) / midToCentre };
    control = { x: 2 * (CENTRE + out.x * 19) - mid.x, y: 2 * (CENTRE + out.y * 19) - mid.y };
  }

  const points: Point[] = [];
  for (let step = 0; step <= 60; step += 1) {
    const t = step / 60;
    const point = {
      x: (1 - t) ** 2 * from.x + 2 * (1 - t) * t * control.x + t ** 2 * to.x,
      y: (1 - t) ** 2 * from.y + 2 * (1 - t) * t * control.y + t ** 2 * to.y,
    };
    const clearOfStart = Math.hypot(point.x - from.x, point.y - from.y) >= fromRadius;
    const clearOfEnd = Math.hypot(point.x - to.x, point.y - to.y) >= toRadius;
    if (clearOfStart && clearOfEnd) points.push(point);
  }

  const tip = points[points.length - 1] ?? to;
  const before = points[points.length - 4] ?? from;
  const angle = Math.atan2(tip.y - before.y, tip.x - before.x);
  const corner = (turn: number) =>
    `${(tip.x - 2.4 * Math.cos(angle + turn)).toFixed(2)},${(tip.y - 2.4 * Math.sin(angle + turn)).toFixed(2)}`;

  return {
    line: `M${points.map((point) => `${point.x.toFixed(2)} ${point.y.toFixed(2)}`).join("L")}`,
    head: `${tip.x.toFixed(2)},${tip.y.toFixed(2)} ${corner(0.5)} ${corner(-0.5)}`,
  };
}

export function PocketMap({ apps, children }: { apps: MapApp[]; children: ReactNode }) {
  const [selected, setSelected] = useState("healthpocket");
  const bySlug = useMemo(() => new Map(apps.map((app) => [app.slug, app])), [apps]);

  const { nodes, edges } = useMemo(() => {
    // An app added later still gets a place, at the end of the ring.
    const ring = [
      ...RING.filter((slug) => bySlug.has(slug)),
      ...apps.map((app) => app.slug).filter((slug) => slug !== HUB && !RING.includes(slug)),
    ];
    const radius = (slug: string) => (slug === HUB ? 10.5 : 7.6);
    const pairs = new Map(POCKET_LINKS.map((link) => [`${link.from}-${link.to}`, link]));
    return {
      nodes: apps.map((app) => ({ app, at: positionOf(app.slug, ring) })),
      edges: [...pairs].map(([key, link]) => ({
        key,
        from: link.from,
        to: link.to,
        ...edgeShape(positionOf(link.from, ring), positionOf(link.to, ring), radius(link.from), radius(link.to)),
      })),
    };
  }, [apps, bySlug]);

  const current = bySlug.get(selected);
  if (!current) return null;

  const gives = POCKET_LINKS.filter((link) => link.from === selected);
  const gets = POCKET_LINKS.filter((link) => link.to === selected);
  const connected = new Set([selected, ...gives.map((link) => link.to), ...gets.map((link) => link.from)]);
  const active = edges.filter((edge) => edge.from === selected || edge.to === selected);

  return (
    <div className="grid gap-x-14 gap-y-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:grid-rows-[auto_1fr]">
      <div>{children}</div>

      <div className="mx-auto w-full max-w-[640px] lg:col-start-2 lg:row-span-2 lg:row-start-1">
        <div role="group" aria-label="Pick an app to see its links" className="relative aspect-square w-full">
          <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full" aria-hidden="true">
            <g fill="none" stroke="var(--muted)" strokeWidth="0.25" opacity="0.35">
              {edges.map((edge) => (
                <path key={edge.key} d={edge.line} />
              ))}
            </g>
            <g key={selected}>
              {active.map((edge) => {
                const sender = bySlug.get(edge.from);
                return sender ? (
                  <g key={edge.key} className="app-theme" style={appThemeStyle(sender)}>
                    <path d={edge.line} pathLength={1} fill="none" stroke="var(--app)" strokeWidth="0.6" className="map-line" />
                    <polygon points={edge.head} fill="var(--app)" className="map-head" />
                  </g>
                ) : null;
              })}
            </g>
          </svg>

          {nodes.map(({ app, at }) => {
            const hub = app.slug === HUB;
            const isSelected = app.slug === selected;
            return (
              <button
                key={app.slug}
                type="button"
                aria-pressed={isSelected}
                aria-label={app.name}
                onClick={() => setSelected(app.slug)}
                style={{ ...appThemeStyle(app), left: `${at.x.toFixed(2)}%`, top: `${at.y.toFixed(2)}%` }}
                className={cn(
                  "app-theme absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer rounded-2xl transition-opacity duration-300",
                  connected.has(app.slug) ? "opacity-100" : "opacity-55 hover:opacity-100",
                )}
              >
                <AppTile
                  icon={app.icon}
                  className={cn(
                    hub ? "h-14 w-14 rounded-2xl sm:h-20 sm:w-20" : "h-10 w-10 sm:h-14 sm:w-14 sm:rounded-2xl",
                    isSelected && "border-2 border-[var(--app)] bg-[color:color-mix(in_srgb,var(--app)_30%,var(--card))]",
                  )}
                  glyphClassName={hub ? "h-7 w-7 sm:h-10 sm:w-10" : "h-5 w-5 sm:h-7 sm:w-7"}
                />
                <span
                  className={cn(
                    "absolute top-full left-1/2 mt-0.5 -translate-x-1/2 rounded bg-background px-1 text-[11px] leading-4 sm:text-[13px]",
                    isSelected ? "font-semibold text-[var(--app)]" : "text-foreground",
                  )}
                >
                  {app.name.replace("Pocket", "")}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <section style={appThemeStyle(current)} className="app-theme min-w-0 lg:col-start-1 lg:row-start-2" aria-labelledby="map-selected">
        <p role="status" className="sr-only">
          {current.name} selected. Gives to {new Set(gives.map((link) => link.to)).size} apps, gets from{" "}
          {new Set(gets.map((link) => link.from)).size}.
        </p>
        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          <h2 id="map-selected" className="text-2xl font-semibold text-[var(--app)]">
            {current.name}
          </h2>
          <Link href={`/apps/${current.slug}`} className="text-sm font-semibold underline underline-offset-4">
            See the {current.name} page
          </Link>
        </div>
        <p className="mt-2 text-muted">{POCKET_ROLES[current.slug]}</p>
        <div
          key={selected}
          tabIndex={0}
          role="region"
          aria-label={`Links for ${current.name}`}
          className="mt-5 grid content-start gap-6 lg:max-h-[22rem] lg:overflow-y-auto lg:pr-3 lg:[scrollbar-width:thin]"
        >
          <LinkList title="What it gives" links={gives} side="to" bySlug={bySlug} onPick={setSelected} empty={`${current.name} only receives. It sends nothing on.`} />
          <LinkList title="What it gets" links={gets} side="from" bySlug={bySlug} onPick={setSelected} empty={`Nothing is sent to ${current.name}.`} />
        </div>
      </section>
    </div>
  );
}

function LinkList({
  title,
  links,
  side,
  bySlug,
  onPick,
  empty,
}: {
  title: string;
  links: PocketLink[];
  side: "from" | "to";
  bySlug: Map<string, MapApp>;
  onPick: (slug: string) => void;
  empty: string;
}) {
  return (
    <div>
      <h3 className="text-base font-semibold">{title}</h3>
      {links.length === 0 ? <p className="mt-2 text-sm text-muted">{empty}</p> : null}
      <ul className="mt-2 space-y-3">
        {links.map((link) => {
          const other = bySlug.get(link[side]);
          if (!other) return null;
          return (
            <li key={`${link.from}-${link.to}-${link.via}`} style={appThemeStyle(other)} className="app-theme flex gap-3">
              <AppTile icon={other.icon} className="h-9 w-9" />
              <p className="min-w-0 text-sm text-muted">
                <button
                  type="button"
                  onClick={() => onPick(other.slug)}
                  className="cursor-pointer font-semibold text-foreground underline-offset-4 hover:underline"
                >
                  {other.name}
                </button>
                <span className="block">
                  {link.what}
                  {link.via === "share" ? " Uses Android's share or open menu." : null}
                </span>
              </p>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
