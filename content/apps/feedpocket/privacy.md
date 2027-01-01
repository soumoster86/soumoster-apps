---
updated: "2027-01-01"
---

FeedPocket is an Android app by SouMoster for following websites, blogs, podcasts and channels through their RSS, Atom, RDF and JSON feeds. This is the privacy policy for the app. The website has its own policy.

## What stays on the phone

Your subscriptions, folders, downloaded stories, saved links, highlights and margin notes, Smart Feeds and mute rules, reading progress, reading stats and settings are stored in the app's private storage on your device. SouMoster does not offer an account, and the app does not show ads, use analytics or send crash reports. Search, rules and reading stats are worked out on the phone.

## Fetching feeds

FeedPocket has no SouMoster server in between. When you add a feed or when it syncs, the app asks the site that publishes the feed for it directly, the same way a browser asks for a page. That site sees your IP address, the app's name in the request, and the usual conditional headers that let it reply "nothing new". Pictures, site icons and full articles you open or download come from the publisher, or from wherever the publisher's own feed points.

Background sync runs on the schedule you choose in Settings and can be limited to Wi-Fi. The starter directory of suggested feeds is bundled inside the app, so browsing it sends nothing.

## The Reader

Articles open in a Reader that runs no JavaScript and blocks the page from loading anything the app has not checked. Tracking tags such as `utm_*` and `fbclid` are removed from links before they open. You can switch on Block remote images to hide pictures that have not been downloaded.

## Read Aloud and notifications

Read Aloud uses the text-to-speech voice already on your phone; FeedPocket does not send the article anywhere to be spoken. New-story notifications are off until you switch them on for a feed, and the headline widget can hide headlines on the lock screen.

## Optional AI

The AI features are off until you turn them on in Settings. You choose where they run: in AIPocket on the same phone, or at OpenAI or Google Gemini with your own API key.

When you tap Summarize or ask a question about an article, the article's title and text are used, up to a limit, along with your question. For a digest, the app first shows you the headlines, their sources and short excerpts, and uses them only after you confirm. For a rule draft, only the sentence you type is used. Nothing happens automatically or in the background.

- **With AIPocket:** this is passed to the AIPocket app on the same phone, and a model there answers offline. It is not uploaded. You need AIPocket installed with a model downloaded, and it has [its own privacy policy](/apps/aipocket/privacy).
- **With OpenAI or Google Gemini:** this goes directly from your phone to the service you chose over an encrypted connection, and OpenAI or Google handles it under its own terms and privacy policy. Your key is encrypted with Android Keystore, stays on the phone and is sent only to the service it belongs to. Usage is billed to your account with that service. If your Gemini key is a free one, Google may use what you send to improve its products, and people may review it.

SouMoster never sees your key, the articles or your questions. To stop, switch off the AI tools in Settings. You can remove a saved key there too.

## Other Pocket apps

If BrowsePocket, PlayPocket, NotesPocket or CalendarPocket is installed, FeedPocket can hand a link, an episode, your highlights or an article to remember to it when you choose that action. Only the item you chose is passed, through Android's normal sharing.

## App Lock

You can lock FeedPocket with your phone's fingerprint, face or screen lock, or with a PIN. A PIN is stored only as a salted hash on the phone. With App Lock on, you can also hide FeedPocket from screenshots and the recent apps view.

## Backups and exports

Android cloud backup is switched off for FeedPocket. You can export your subscriptions as an OPML file, your highlights as Markdown, or everything as a `.feedpocket` backup file, protected with a password if you set one (AES-256-GCM). These files go only where you save or share them.

## Deleting your data

Uninstalling FeedPocket or clearing its storage in Android Settings removes your feeds, stories, highlights, settings and saved API key. Files you exported stay where you put them until you delete them. A forgotten PIN cannot be reset, because there is no account to recover it from.

## PocketHub

PocketHub is a separate Pocket app with [its own privacy policy](/apps/pockethub/privacy). FeedPocket answers it only when both are signed with the same key. PocketHub can ask which version of FeedPocket is installed, whether its app lock is on, whether a backup password is saved and, where the app records it, when the last backup was made.

To let PocketHub start backups, you save a backup password in FeedPocket. This is off until you do. The password is kept on the phone, encrypted with a key held by the Android Keystore, and is never given to PocketHub. You can turn it off in the same place. A backup started this way holds the same data as a .feedpocket backup you make yourself. It is encrypted with that password and written to the folder you chose in PocketHub. Keep the password, because restoring needs it.

## Contact

Questions about this policy: [soumoster@gmail.com](mailto:soumoster@gmail.com).
