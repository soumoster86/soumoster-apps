/**
 * How the Pocket apps connect. Every link here was checked against the Android source: the sending app has the
 * action, and the receiving app's manifest accepts what is sent. Add a link only when both are true.
 *
 * via "ai":     the app can use AIPocket as its AI, on the same phone.
 * via "button": a button or menu item in the sending app opens the other app.
 * via "share":  Android's own share or open menu carries it, and the other app is in the list.
 */
export type LinkVia = "ai" | "button" | "share";

export interface PocketLink {
  from: string;
  to: string;
  via: LinkVia;
  what: string;
}

/** Apps with the service PocketHub's Back Up All calls. The others are opened to make their backup inside. */
const BACKS_UP_FOR_HUB = [
  "aipocket",
  "browsepocket",
  "calendarpocket",
  "expensepocket",
  "feedpocket",
  "filepocket",
  "healthpocket",
  "notespocket",
  "photopocket",
  "playpocket",
  "readpocket",
  "scanpocket",
  "voicepocket",
];
const BACKS_UP_INSIDE = ["cardspocket", "passpocket", "toolspocket"];

export const POCKET_LINKS: PocketLink[] = [
  // PocketHub looking after the others' backups
  ...BACKS_UP_FOR_HUB.map((to): PocketLink => ({ from: "pockethub", to, via: "button", what: "Open it, or ask it to write its own encrypted backup into your folder." })),
  ...BACKS_UP_INSIDE.map((to): PocketLink => ({ from: "pockethub", to, via: "button", what: "Open it to make a backup inside the app." })),

  // AIPocket as the AI inside the other apps
  { from: "aipocket", to: "feedpocket", via: "ai", what: "Summarises an article, answers questions about it, writes a digest of your headlines and drafts mute rules." },
  { from: "aipocket", to: "notespocket", via: "ai", what: "Summarises or rewrites a note, fixes its spelling, suggests a title or turns it into a checklist." },
  { from: "aipocket", to: "readpocket", via: "ai", what: "Summarises a page or a whole PDF, answers questions about it, and explains or translates a passage." },
  { from: "aipocket", to: "scanpocket", via: "ai", what: "Summarises a scan, finds its key details and suggests a file name." },
  { from: "aipocket", to: "voicepocket", via: "ai", what: "Turns a transcript into a title, a summary and a list of to-dos." },
  { from: "aipocket", to: "browsepocket", via: "ai", what: "Summarises a web page, answers questions about it and explains text you select." },
  { from: "aipocket", to: "calendarpocket", via: "ai", what: "Makes events from text in any language, sums up your week and finds free time." },
  { from: "aipocket", to: "photopocket", via: "ai", what: "Describes a photo, answers questions about it, suggests captions and searches in plain words." },
  { from: "aipocket", to: "expensepocket", via: "ai", what: "Fills in an entry from a sentence, writes up your month and answers questions about your numbers." },
  { from: "aipocket", to: "filepocket", via: "ai", what: "Summarises or explains a text file, and turns a plain sentence into a file search." },
  { from: "aipocket", to: "toolspocket", via: "ai", what: "Finds the right tool from a description, writes out a sum and explains a reading." },
  { from: "aipocket", to: "healthpocket", via: "ai", what: "Explains a lab term in plain words, drafts questions for your doctor and sums up the last 30 days, after names, phone numbers and addresses are taken out." },
  { from: "aipocket", to: "playpocket", via: "ai", what: "Explains and translates subtitles, answers questions about a paused frame and searches your library in plain words." },

  // AIPocket handing its own answers on
  { from: "aipocket", to: "notespocket", via: "button", what: "Save an answer as a note." },
  { from: "aipocket", to: "calendarpocket", via: "button", what: "Add an event it found in your text." },
  { from: "aipocket", to: "browsepocket", via: "button", what: "Search the web for your question." },
  { from: "aipocket", to: "readpocket", via: "button", what: "Open a PDF attached to a chat." },

  { from: "feedpocket", to: "notespocket", via: "button", what: "Save an article, your highlights or an AI digest as a note." },
  { from: "feedpocket", to: "browsepocket", via: "button", what: "Open the original page, or watch a YouTube video." },
  { from: "feedpocket", to: "playpocket", via: "button", what: "Play a podcast episode or video you downloaded." },
  { from: "feedpocket", to: "calendarpocket", via: "button", what: "Turn an article into an event to remember." },

  { from: "playpocket", to: "voicepocket", via: "button", what: "Transcribe an audio file." },
  { from: "playpocket", to: "notespocket", via: "button", what: "Save a timestamped note or a transcript." },
  { from: "playpocket", to: "scanpocket", via: "button", what: "Read a QR code or text from a video frame." },
  { from: "playpocket", to: "filepocket", via: "button", what: "Show the folder a file is in." },
  { from: "playpocket", to: "calendarpocket", via: "button", what: "Add a reminder to carry on watching." },

  { from: "browsepocket", to: "notespocket", via: "button", what: "Send a page link, selected text or an AI summary to a note." },
  { from: "browsepocket", to: "readpocket", via: "button", what: "Download a PDF and open it to read." },
  { from: "browsepocket", to: "filepocket", via: "button", what: "Show a download in its folder." },

  { from: "voicepocket", to: "notespocket", via: "button", what: "Save a transcript, or a summary with its to-dos." },
  { from: "voicepocket", to: "calendarpocket", via: "button", what: "Add a to-do as an event." },
  { from: "voicepocket", to: "playpocket", via: "button", what: "Play the recording." },
  { from: "voicepocket", to: "aipocket", via: "button", what: "Open the transcript in a chat to ask about it." },

  { from: "healthpocket", to: "scanpocket", via: "button", what: "Scan a prescription or a lab report straight into your records." },
  { from: "healthpocket", to: "readpocket", via: "button", what: "Open a lab report or prescription PDF to read it." },
  { from: "healthpocket", to: "calendarpocket", via: "button", what: "Put a follow-up visit on the calendar." },
  { from: "healthpocket", to: "notespocket", via: "button", what: "Save a visit's notes, or an AI answer, as a note." },
  { from: "healthpocket", to: "cardspocket", via: "button", what: "Open it to keep insurance and ID cards." },

  { from: "photopocket", to: "playpocket", via: "button", what: "Play the videos in your timeline." },
  { from: "photopocket", to: "notespocket", via: "button", what: "Save a photo, or the text found in it, as a note." },
  { from: "photopocket", to: "calendarpocket", via: "button", what: "Add an event from the text on a photographed ticket." },
  { from: "photopocket", to: "filepocket", via: "button", what: "Show the folder a photo is in." },
  { from: "photopocket", to: "healthpocket", via: "share", what: "Share a photo of a prescription or a report to keep it with your records." },

  { from: "filepocket", to: "playpocket", via: "button", what: "Play audio and video files." },
  { from: "filepocket", to: "readpocket", via: "button", what: "Open a PDF to mark up or sign." },
  { from: "filepocket", to: "notespocket", via: "button", what: "Save a text file as a note." },
  { from: "filepocket", to: "voicepocket", via: "share", what: "Share an audio file to have it transcribed." },
  { from: "filepocket", to: "aipocket", via: "share", what: "Share a PDF or photo to ask about it." },
  { from: "filepocket", to: "healthpocket", via: "share", what: "Share a PDF or photo to keep it with your records." },

  { from: "toolspocket", to: "notespocket", via: "button", what: "Save a result or a reading as a note." },
  { from: "toolspocket", to: "filepocket", via: "button", what: "Send a photo from the AR tape measure." },

  { from: "toolspocket", to: "expensepocket", via: "button", what: "Offer your share of a split bill as a draft entry." },
  { from: "toolspocket", to: "calendarpocket", via: "button", what: "Add a date you worked out as a reminder." },

  { from: "scanpocket", to: "toolspocket", via: "button", what: "Split the bill on a scanned receipt." },

  { from: "calendarpocket", to: "notespocket", via: "button", what: "Start meeting notes with the time and place filled in." },

  { from: "scanpocket", to: "readpocket", via: "share", what: "Share a scanned PDF to mark up or fill in." },
  { from: "scanpocket", to: "notespocket", via: "share", what: "Share the text read from a page." },
  { from: "scanpocket", to: "cardspocket", via: "share", what: "Share a picture of a card to start a new one." },
  { from: "scanpocket", to: "filepocket", via: "share", what: "Share a scan to save it in a folder you pick." },
  { from: "scanpocket", to: "healthpocket", via: "share", what: "Share a scanned prescription or report to keep it in the vault." },

  { from: "readpocket", to: "calendarpocket", via: "share", what: "Share a ticket's text to start an event." },
  { from: "readpocket", to: "notespocket", via: "share", what: "Share a passage to keep it as a note." },

  { from: "notespocket", to: "calendarpocket", via: "share", what: "Share a note to turn it into an event." },
  { from: "expensepocket", to: "notespocket", via: "share", what: "Share your month's write-up to keep it as a note." },
  { from: "cardspocket", to: "calendarpocket", via: "share", what: "Add the date and venue on a ticket to your calendar." },
];

/** One sentence each: what this app brings to the others. */
export const POCKET_ROLES: Record<string, string> = {
  aipocket: "The assistant the others call on. Download one model here and the other apps can use it, with no key and no connection.",
  notespocket: "Where things end up. Nearly every other app can leave something here, so later you look in one place.",
  calendarpocket: "Turns words into dates. A ticket, an article or a spoken to-do becomes an event with a reminder.",
  feedpocket: "Brings the outside in. News, podcasts and videos arrive here, then go to the app that suits them.",
  browsepocket: "The door to the web. Links from other apps open here with ads and trackers blocked.",
  readpocket: "The desk for PDFs. Downloads, scans and attachments come here to be read, marked up and signed.",
  scanpocket: "Gets paper into the phone, as a PDF, a picture or text the other apps can use.",
  voicepocket: "Gets speech into the phone, as text you can search, summarise and pass on.",
  healthpocket: "The home for health papers. Scans, PDFs and photos arrive sealed in a vault, and visits go out as events and notes.",
  passpocket: "Stands on its own. Your passwords stay in its vault: it has no internet access, shares nothing with the other apps and fills sign-ins through Android autofill.",
  photopocket: "Your gallery, and a way in for whatever you photographed: text, tickets and videos.",
  filepocket: "The shelf underneath. It finds any file and opens it in the app made for it.",
  playpocket: "The player for the rest. Episodes, recordings, clips and files from other apps play here.",
  toolspocket: "Measures and calculates, then keeps the result as a note instead of a number you forget.",
  expensepocket: "Your ledger. AIPocket explains the month without your totals leaving the phone.",
  cardspocket: "The locked drawer. It takes a card from a scan and has no internet permission at all.",
  pockethub: "The front door. It opens the others and gathers their backups into one file, without decrypting them and with no internet access.",
};

export interface JourneyStep {
  app: string;
  text: string;
}

export interface Journey {
  title: string;
  gain: string;
  steps: JourneyStep[];
}

export const JOURNEYS: Journey[] = [
  {
    title: "The morning news, kept",
    gain: "You read one page instead of a long list of headlines, and it is still there next week.",
    steps: [
      { app: "feedpocket", text: "Collects new stories from the sites you follow. Ask for a digest and check the headlines it will use." },
      { app: "aipocket", text: "Writes the digest on your phone. No key, no server." },
      { app: "notespocket", text: "Tap To NotesPocket and the digest becomes a note you can label and search." },
    ],
  },
  {
    title: "A lecture you can search",
    gain: "An hour of talking becomes a page of notes and a few dates.",
    steps: [
      { app: "voicepocket", text: "Records the talk and turns it into text, in Airplane Mode if you like." },
      { app: "aipocket", text: "Writes a title, a summary and the to-dos it heard." },
      { app: "notespocket", text: "Keeps the summary with its to-do list." },
      { app: "calendarpocket", text: "Takes any to-do that needs a day. You choose the time." },
    ],
  },
  {
    title: "A paper ticket, sorted",
    gain: "The ticket is on your phone and the evening is on your calendar.",
    steps: [
      { app: "scanpocket", text: "Photographs the ticket and cleans up the picture." },
      { app: "cardspocket", text: "Share the picture here to keep it in an encrypted wallet, offline." },
      { app: "calendarpocket", text: "Add to calendar fills in the event, the venue and the time." },
    ],
  },
  {
    title: "A long PDF from the web",
    gain: "You find the part that matters and keep only that.",
    steps: [
      { app: "browsepocket", text: "Downloads the PDF and hands it straight over." },
      { app: "readpocket", text: "Opens it to read, highlight and sign." },
      { app: "aipocket", text: "Answers a question about it from inside ReadPocket." },
      { app: "notespocket", text: "Share the passage you need and it becomes a note." },
    ],
  },
  {
    title: "A podcast for the train",
    gain: "No streaming, no signal, no second podcast account.",
    steps: [
      { app: "feedpocket", text: "Follows the show by its feed and downloads the episode." },
      { app: "playpocket", text: "Plays it offline, with the screen off." },
    ],
  },
  {
    title: "A photo with words in it",
    gain: "Text you photographed stops being stuck in a picture.",
    steps: [
      { app: "photopocket", text: "Reads the text in a photo of a ticket or a document." },
      { app: "calendarpocket", text: "Turns a ticket's date and place into an event for you to check." },
      { app: "notespocket", text: "Keeps the rest as text you can edit." },
    ],
  },
  {
    title: "A prescription, on schedule",
    gain: "The paper becomes a reminder, and the follow-up is already on your calendar.",
    steps: [
      { app: "scanpocket", text: "Photographs the prescription and cleans up the picture." },
      { app: "healthpocket", text: "Share the scan here to keep it sealed in the vault, then add the medicines and their reminders." },
      { app: "calendarpocket", text: "Takes the follow-up visit, with the doctor and clinic filled in. You choose the time." },
    ],
  },
  {
    title: "A lab report, explained",
    gain: "You walk into the appointment knowing what to ask.",
    steps: [
      { app: "healthpocket", text: "Reads the report on the phone, charts the values over time and keeps the PDF encrypted." },
      { app: "aipocket", text: "Explains the terms in plain words, from a copy with your name and numbers taken out. You check it before it goes." },
      { app: "notespocket", text: "Tap Save to NotesPocket to keep the explanation and your questions." },
    ],
  },
  {
    title: "Moving to a new phone",
    gain: "One file to carry instead of a backup from every app.",
    steps: [
      { app: "pockethub", text: "Back Up All, then bundle the backups into one encrypted .pockethub snapshot. On the new phone, verify it and save out each app's file." },
      { app: "notespocket", text: "Import its file here, and do the same in your other apps, ticking each one off." },
    ],
  },
  {
    title: "What this month cost",
    gain: "A plain explanation of your spending, written where the numbers already are.",
    steps: [
      { app: "expensepocket", text: "Adds up the month from the entries in your ledger." },
      { app: "aipocket", text: "Writes it up from the totals, on the phone." },
      { app: "notespocket", text: "Share the write-up here to compare with next month." },
    ],
  },
  {
    title: "Will the sofa fit?",
    gain: "The measurement is with you in the shop.",
    steps: [
      { app: "toolspocket", text: "Measures the wall with the AR tape and takes a photo of it." },
      { app: "filepocket", text: "Saves the photo in the folder you pick." },
      { app: "notespocket", text: "Keeps the measurement itself as a note." },
    ],
  },
];

export const ECOSYSTEM_FAQS = [
  {
    q: "Do I have to install all of them?",
    a: "No. Every app works by itself. Start with the one you need, and each one you add gives the others another place to send things.",
  },
  {
    q: "What happens if the other app isn't installed?",
    a: "The button is hidden, or Android's own share menu opens so you can pick a different app. Nothing breaks.",
  },
  {
    q: "What gets passed between the apps?",
    a: "Only the item you chose: one note, one file, one link. The other app gets that and nothing else, and nothing passes through a SouMoster server, because there isn't one.",
  },
  {
    q: "How do I turn on AIPocket inside another app?",
    a: "Install AIPocket and download a model in it. Then open the other app's AI settings and choose AIPocket on this phone. VoicePocket needs no setting: tap Summarise. AI stays off in the others until you choose it.",
  },
  {
    q: "Why does AIPocket say it can't connect?",
    a: "Android lets the apps share AI only when both were signed by SouMoster with the same key. Install them all from the same place, and check that AIPocket has a model downloaded.",
  },
  {
    q: "Does AIPocket see my health records?",
    a: "Only what you choose to send. In HealthPocket you tap an AI task, and the text first has names, phone numbers, email addresses and addresses taken out. You see and can edit that copy before it goes, and with AIPocket it stays on the phone.",
  },
  {
    q: "Which apps never use AI?",
    a: "CardsPocket, PassPocket and PocketHub. The first two hold your cards and passwords, and PocketHub only looks after apps and backup files. None has internet access or sends anything to AIPocket.",
  },
];
