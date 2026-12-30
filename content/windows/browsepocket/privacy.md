---
updated: "2026-12-29"
---

BrowsePocket for Windows is a desktop web browser by SouMoster. This is the privacy policy for the app, as of version 0.9.13. BrowsePocket for Android and this website have their own policies.

In short: there is no account, no ads and no analytics, and SouMoster receives none of your data. What you do in BrowsePocket is stored on your PC. Some features contact services run by others, and each is described below.

## What stays on your PC

BrowsePocket keeps these on your PC, in its own app storage:

- your history, bookmarks, reading list and its offline copies, and the list of downloads
- your open tabs, so they can be restored, and any sessions you save
- site settings, search engines and preferences
- the icons of sites you have visited, and counts of the ads and trackers blocked
- the home page widgets you add, with your tasks and sticky note
- the web engine's own data, such as cookies, site storage and cached files

Saving passwords is off unless you turn it on; the web engine then keeps them in BrowsePocket's profile. In normal windows, the web engine may also remember what you type into forms, such as your name or address, so it can fill it in again. There is no sync.

## The web engine

BrowsePocket shows web pages with Microsoft Edge WebView2, which Microsoft provides and updates. The engine may send Microsoft diagnostic data and crash reports according to your Windows setting, under Settings → Privacy & security → Diagnostics & feedback.

Microsoft Defender SmartScreen is on by default. It checks sites and downloads with Microsoft to warn you about phishing and malware, which means Microsoft may receive information about the addresses you visit and the files you download. You can turn it off in BrowsePocket's Settings. Microsoft handles this data under the [Microsoft Privacy Statement](https://privacy.microsoft.com/privacystatement).

## Websites you visit

The sites you open receive what any browser sends them, such as your IP address and the cookies they have set, and handle it under their own policies. By default BrowsePocket blocks third-party cookies, removes known tracking parameters from web addresses, and asks sites not to sell or share your data by sending Global Privacy Control and Do Not Track. You can change these in Settings.

A site can use your camera, microphone, location or clipboard, or show notifications, only if it asks and you allow it. Windows' own privacy settings also apply. Notifications appear as Windows notifications and may stay in the notification centre.

## Searching

What you search for goes to the search engine you chose, DuckDuckGo unless you pick another. Search suggestions are off until you turn them on. When they are on, what you type in the address bar goes to that search engine as you type.

## Content blocking

Ads, trackers and cookie banners are blocked on your PC using EasyList and EasyPrivacy, which come with the app. When BrowsePocket starts and its copy is more than a week old, it fetches the latest lists from easylist.to. The request carries nothing about your browsing, though like any web request it shows the server your IP address. Cookie banners are hidden and never clicked. Warnings about look-alike addresses are worked out on your PC.

## Home page widgets

The home page shows the widgets you add. The calendar, tasks, sticky note, tip of the day and privacy counts work on your PC and send nothing. Three widgets contact a service, and each is off until you add it:

- **Weather.** The place name you search for is sent to Open-Meteo, and later that place's coordinates, to get the forecast. Your PC's own location is not used.
- **News.** BrowsePocket reads the feeds you choose from the sites that publish them.
- **Currency converter.** BrowsePocket fetches the European Central Bank's daily exchange rates from Frankfurter (frankfurter.dev), at most every 6 hours. The request does not include your currencies or amounts; the conversion is done on your PC.

These requests carry no cookies, but each service sees your IP address and that the request came from BrowsePocket. Results are kept on your PC.

## AI features

AI features are optional and off until you add your own OpenAI or Google Gemini API key. Each key is encrypted on your PC with Windows data protection and is sent only to the service it belongs to, including when you test it. **Summarise** and **Ask** send the page's text and title, plus your question; very long pages are cut to their first part. **Explain** sends the text you selected and the page's title. Nothing is sent automatically. OpenAI or Google, whichever you chose, handles it under its own terms and privacy policy, and usage is billed to your account with that service. If your Gemini key is a free one, Google may use what you send to improve its products, and people may review it. SouMoster never receives your key or the text. To stop, remove the key in Settings.

## Secure DNS and proxy

Secure DNS is off unless you choose a service: Cloudflare, Google, Quad9 or another you enter. That service then receives the names of the sites you open, in order to look up their addresses, and handles them under its own policy. It applies to web pages, not to BrowsePocket's own requests such as weather, exchange rates or AI. If you set a proxy, your traffic goes through it, and whoever runs it can see which sites you contact.

## Other programs

- **Internet Download Manager.** If it is installed and you send it a download, or choose to send it every download, BrowsePocket gives it the file's address, the page's address and the cookies for the file's address. This also works from private windows, and Internet Download Manager keeps its own list.
- **Extensions** are off by default and not used in private windows. One you add can read or change the pages its permissions cover, and handles that data under its own policy.
- **Sharing.** A link or page goes to another app or device only when you share it, send it to your phone, open it in Microsoft Edge or follow a link into another app. Edge saves pages you open in it in its own history.
- **Screenshots** stay in memory until you copy or save them. A copied screenshot goes to the Windows clipboard.
- **Read aloud** uses voices installed in Windows.

## Private windows

Pages in private windows are not added to history, saved tabs, saved sessions, site icons or blocked counts. Their cookies and site data are discarded when the last private window closes. Their downloads are listed only until then, and any still running are cancelled; files already saved stay on your PC. Search suggestions, AI, extensions, site notifications and home page widgets are not offered there. Private windows do not hide your browsing from the sites you visit, your network, your DNS service or a proxy.

## App lock

You can lock BrowsePocket with a PIN or Windows Hello. The PIN is stored only as a salted hash, and Windows checks Windows Hello. The lock keeps people out of BrowsePocket's windows; it does not encrypt the files on your PC.

## Backups

A backup is a file you choose where to keep. It holds your bookmarks, reading list, pinned sites, site settings, search engines and preferences, plus your history and offline copies if you include them. Cookies, passwords, form entries, open tabs, saved sessions, your tasks and sticky note, your AI key and lock settings are never in it. If you set a password, the file is encrypted with AES-256, and the password is not stored. Without a password, anyone who has the file can read it.

## Keeping and deleting your data

Your data stays on your PC until you delete it.

- **Clear browsing data** (Ctrl+Shift+Delete) removes history, cookies and site data, cached files, saved passwords, the downloads list and, if you tick it, remembered form entries. Check the time range, which starts at the last hour.
- Clearing history also removes site icons and the site and tracker names in the blocked counts. The totals stay until you choose **Reset the counts**.
- Bookmarks, reading list items, saved sessions, tasks and the sticky note are deleted where you see them.
- Settings can clear history, cookies or cached files when the last window closes. After a crash or a Windows shutdown, this happens the next time you close BrowsePocket normally.
- Uninstalling BrowsePocket removes its app storage, including everything listed above.

Files you saved yourself, such as downloads, screenshots, PDFs and backups, stay until you delete them. SouMoster holds no BrowsePocket data, so there is nothing to request from us.

## Changes

If the app's handling of data changes, this page and its date will be updated.

## Contact

Questions about this policy: soumoster@gmail.com.
