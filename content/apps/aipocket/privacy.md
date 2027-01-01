---
updated: "2027-01-01"
---

AIPocket is an Android app by SouMoster that runs open language models on your phone. This is the privacy policy for the app. The website has its own policy.

## What stays on the phone

Your chats, the files you attach, your settings and your profile name and photo are stored on your device. SouMoster does not offer an account, and the app does not show ads, use analytics or send crash reports. With a model on your phone, the questions you ask and the answers you get are produced on the phone and are not sent to an AI service. The one exception is a chat you switch to OpenAI or Google Gemini with your own key, described below. SouMoster never receives your questions or answers.

## Models

A model is a file you choose to download. The download starts only when you tap it, and it comes from huggingface.co or hf.co, the hosts the app allows, including when you paste a link of your own. The host sees the request for that file, as any website would. A model you add from your phone's files is copied into the app's private storage and goes nowhere.

With a model on your phone, chat, attached files, tools, voice questions and read aloud use no network.

## Online models with your own key

This is optional and off until you add an OpenAI or Google Gemini key in Settings. A chat uses an online model only after you pick it for that chat and accept a notice of what is sent. The app never switches a chat by itself, never for incognito chats and never for requests from other Pocket apps.

When a chat uses an online model, your message, the earlier messages in that chat, your About you, remembered facts and Answer style, the chat's instructions, the photos you attach, and passages from attached files and web pages are sent directly from your phone to OpenAI or Google. Audio is not sent. You are asked before photos are sent, and you can choose to send only the words read from them.

OpenAI or Google handles what it receives under its own terms and privacy policy, and usage is billed to your account. With free Gemini use, Google may use what it receives to improve its products, and people may read it. Your key is encrypted on the phone, is sent only to the service it belongs to and is never in a backup. Removing the key returns that service's chats to the model on the phone.

## Online search

Online search is on when you install the app, and it uses Wikipedia unless you pick another service. When a question is about something recent or changing, such as news, prices or scores, or when the model cannot answer it, the app searches online by itself. In Settings you can switch off Search automatically, so the app offers a search and waits for your tap, or switch online search off altogether. The globe button searches for the one question you send next.

What is sent is a short search line made from your question, with emails, links, long numbers and key-like text removed. For a short follow-up such as "and the runner-up?", the chat's title is added so the search makes sense. The app shows the search line while it searches. No chat history, file text, name or device identifier is sent.

The search goes to the service you picked in Settings: Wikipedia, a SearXNG server of your own, Brave or Tavily. Brave and Tavily need a key of your own, which the app keeps encrypted with the Android Keystore and leaves out of backups. The app then fetches a few of the pages found and reads them on the phone to write the answer. Those services and sites see your internet address and the search, and handle them under their own privacy policies.

## Weather, exchange rates and news

For a question about the weather, an exchange rate or the news, the app asks a source made for it, with no key:

- **Weather:** Open-Meteo receives the place name in your question, then that place's coordinates. The app does not use your phone's location.
- **Exchange rates:** Frankfurter receives the two currency codes. The amount of money stays on the phone.
- **News:** Google News receives the news topic, if there is one, and the country set in your phone's language settings, so the headlines suit where you are.

These follow the same rule as online search: they happen by themselves while Search automatically is on, and otherwise when you tap to search. You can switch off Weather, rates and news in the online search settings, and such questions then go to your search service instead. Each source sees your internet address and what it was asked, under its own privacy policy.

## Research and saved web pages

Research the web makes several short searches for one question and reads more pages than an ordinary search, from the same search service. When you save a web page to your library, by its address or from an answer's sources, the app fetches that page and keeps its text on your phone. The site sees your internet address, as it would for a browser.

## Topic packs

A topic pack is downloaded only when you tap one in the knowledge library or type a topic and tap Get. The app asks English Wikipedia for those articles and keeps their text on your phone. Wikipedia sees your internet address and the article titles or the topic you typed, under its own privacy policy. Topic packs are offered only while online search is switched on.

## Projects, documents and searching your chats

A project's name and instructions stay on the phone and are included in backups. The document preview of a web page has no network access, cannot read files, and runs its scripts only if you turn them on. Searching your chats by meaning happens on the phone.

## Files, photos and voice

A file you attach is copied into private storage and read on the phone. Text in a photo or a picture-only PDF is read by text recognition on the phone. A voice question uses the phone's own speech recognition and does not go to a cloud service, and the app asks for the microphone the first time you tap the microphone button. Voice chat uses the same on-device recognition and voice, and listens only while its window says it is listening. Read aloud uses the voice engine already on the phone.

## Your profile

A name and a photo are optional. They are kept in a folder on the phone, used only for the greeting on the chat list, never put in a prompt, and left out of backups.

## What AIPocket remembers

When you state a fact about yourself, such as where you live, the app may show a Remember button under the answer. The fact is saved only if you tap it. Saved facts stay on the phone, are added to the prompt of your chats along with About you, and are included in backups. You can change or remove them in Settings. Incognito chats never show the button.

## Locking and incognito chats

App Lock is optional. Its PIN of 4 to 8 digits is stored only as a salted hash, and it is not part of a backup. Incognito chats are never saved to the database and are hidden from screenshots and the recent-apps view. You can also hide the whole app from screenshots.

## Answering other Pocket apps

Other Pocket apps, such as NotesPocket or PhotoPocket, can ask AIPocket to answer for them when you choose AIPocket in their AI settings. The app passes the text for that request and, sometimes a small picture: a photo from PhotoPocket, a page from ScanPocket or ReadPocket, or a paused video frame from PlayPocket. A model on your phone answers, and the answer goes back to the app that asked. These requests use no network and never start an online search.

AIPocket does not add these requests to your chats or keep them afterwards, and it deletes its temporary copy of a picture once the request ends. Android lets only apps signed by the same developer connect, and AIPocket refuses requests while it is locked. What each app passes is described in its own privacy policy.

## Pocket actions, reports and other apps

Pocket actions are off by default. When you turn them on, the model may suggest a note, an event or a web search, and nothing happens until you tap the suggestion. That hands only the text you chose to NotesPocket, CalendarPocket or your browser, which handle it under their own policies.

Report response saves a note about an answer on your phone. Write e-mail opens your own mail app with just that one exchange, and you decide whether to send it.

## Permissions

AIPocket asks to use the internet and check the network state, for model downloads, online search, topic packs, saving web pages and the online models you add a key for. It asks to show notifications, and runs a foreground service while a model downloads or an answer is being written. A notification tells you when an answer is ready and does not show its text. It asks for the microphone only when you use voice input. It asks for no contacts, location, camera or storage permission.

## Backups and deleting your data

A backup is one `.aipocket` file saved where you choose, and you can protect it with a password. It holds your chats, projects, settings and files, and leaves out the model, your profile, your PIN and your search and AI service keys. Android's cloud backup and device-to-device transfer are turned off for the app.

To remove everything the app keeps, uninstall it or use Android Settings → Apps → AIPocket → Storage → Clear storage. Backup files and anything you shared stay where you saved or sent them until you delete them. SouMoster holds no AIPocket data, so there is nothing to request from us. A forgotten PIN cannot be reset.

## PocketHub

PocketHub is a separate Pocket app with [its own privacy policy](/apps/pockethub/privacy). AIPocket answers it only when both are signed with the same key. PocketHub can ask which version of AIPocket is installed, whether its app lock is on, whether a backup password is saved and, where the app records it, when the last backup was made.

To let PocketHub start backups, you save a backup password in AIPocket. This is off until you do. The password is kept on the phone, encrypted with a key held by the Android Keystore, and is never given to PocketHub. You can turn it off in the same place. A backup started this way holds your chats, settings, attached files and knowledge library. It is encrypted with that password and written to the folder you chose in PocketHub. Keep the password, because restoring needs it.

## Contact

Questions about this policy: soumoster@gmail.com.
