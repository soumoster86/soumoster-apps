const pillars = [
  {
    title: "Private by default",
    body: "No SouMoster account. Scans, playlists, photos, notes, the ledger, your files, your readings, your browsing, your private events, your cards, your AI chats, the feeds you follow, your medicines and health records and your passwords stay on the phone.",
  },
  {
    title: "Works offline",
    body: "Open a photo, PDF, note or video without signing in. ExpensePocket and PhotoPocket reach a server only when you add your own connection, or an OpenAI or Gemini key, and FilePocket reaches only the network drives you add, unless you give it an OpenAI or Gemini key too. ToolsPocket fetches public currency rates, and its AR tool runs on Google's ARCore. BrowsePocket can save pages to read offline. CalendarPocket works out its Panchang on the phone, CardsPocket, PassPocket and PocketHub have no internet permission at all, AIPocket answers on the phone in Airplane Mode too, for itself and for the Pocket apps you connect to it, FeedPocket keeps the stories it has synced to read offline, and HealthPocket keeps its records in an encrypted vault and goes online only if you add an OpenAI or Gemini key of your own.",
  },
  {
    title: "Built to last",
    body: "Each app keeps one privacy page at a URL that a Play listing can point at for good.",
  },
];

export function Pillars() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8" aria-labelledby="pillars-title">
      <h2 id="pillars-title" className="headline text-3xl sm:text-4xl">
        A quieter kind of studio
      </h2>
      <ul className="mt-8 grid gap-4 md:grid-cols-3">
        {pillars.map((pillar) => (
          <li key={pillar.title} className="glass rounded-2xl p-6">
            <h3 className="font-heading text-xl font-semibold">{pillar.title}</h3>
            <p className="mt-2 text-sm text-muted">{pillar.body}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
