import type { Metadata } from "next";
import Link from "next/link";
import { Markdown } from "@/components/content/markdown";
import { SUPPORT_EMAIL } from "@/lib/constants";
import { getWindowsApp, getWindowsPolicy } from "@/lib/content";
import { formatDate } from "@/lib/utils";

const PATH = "/apps/browsepocket/windows/privacy";

export async function generateMetadata(): Promise<Metadata> {
  const app = await getWindowsApp("browsepocket");
  return {
    title: `${app.name} privacy policy`,
    description: `Privacy policy for ${app.name}, a desktop web browser by SouMoster.`,
    alternates: { canonical: PATH },
  };
}

export default async function BrowsePocketWindowsPrivacyPage() {
  const app = await getWindowsApp("browsepocket");
  const policy = await getWindowsPolicy("browsepocket");

  return (
    <article className="mx-auto max-w-3xl px-4 pt-28 pb-20 sm:px-6">
      <p className="eyebrow">Privacy policy</p>
      <h1 className="headline mt-3 text-4xl sm:text-5xl">{app.name}</h1>
      <p className="mt-3 text-sm text-muted">Last updated {formatDate(policy.updated)}</p>
      <div className="mt-8">
        <Markdown html={policy.html} />
      </div>
      <p className="mt-10 text-sm text-muted">
        Questions: <a className="text-primary" href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>
        {" · "}
        <Link href="/apps/browsepocket/windows" className="text-primary">
          Back to {app.name}
        </Link>
        {" · "}
        <Link href="/privacy" className="text-primary">
          Website privacy
        </Link>
      </p>
    </article>
  );
}
