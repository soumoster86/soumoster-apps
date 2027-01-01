---
updated: "2027-01-01"
---

HealthPocket is an Android app by SouMoster for keeping track of medicines, health readings, symptoms and medical records on the phone. This is the privacy policy for the app. The website has its own policy.

HealthPocket keeps your own information in order. It does not diagnose, and nothing it shows replaces advice from a doctor.

## What stays on the phone

Your profiles, medicines and dose history, readings, symptoms, visit notes, emergency card details, cycle entries if you turn them on, and settings are stored in the app's private storage on your device. SouMoster does not offer an account, and the app does not show ads, use analytics or send crash reports. Charts, search, reference ranges and lab-value reading are worked out on the phone.

## Records vault

Prescriptions, lab reports and other documents you add are encrypted before they are saved, with AES-256-GCM. A record is opened in memory, and the app leaves no unencrypted copy of it on the phone. Reading the text in a picture or PDF is done by a model that is part of the app, on the phone, and it sends nothing anywhere. If you open a PDF in another app, HealthPocket passes it over through a temporary link instead of saving an unencrypted copy.

## Reminders

Dose and refill reminders are scheduled on the phone with Android's alarms. The app asks for permission to post notifications and to set exact alarms. It has no access to your location, contacts or messages. With App Lock on, lock-screen privacy hides the medicine name and the amount in a reminder, and shows only that a reminder is due.

## Cycle tracker

The cycle tracker is off. It stays hidden, and nothing is kept for it, until you turn it on in Settings. Turning it off and choosing to hide it deletes what it stored.

## Optional AI

The AI features are off until you turn them on in Settings. You choose where they run: in AIPocket on the same phone, or at OpenAI or Google Gemini with your own API key. Nothing runs automatically or in the background. You tap a task, such as explaining terms, preparing questions for your doctor or summarising the last 30 days.

Before anything is sent, the app removes names, phone numbers, email addresses and street addresses from the text, and shows you the cleaned text. You can change it, and nothing is sent until you tap.

- **With AIPocket:** the text is passed to the AIPocket app on the same phone, and a model there answers offline. It is not uploaded. You need AIPocket installed with a model downloaded, and it has [its own privacy policy](/apps/aipocket/privacy).
- **With OpenAI or Google Gemini:** the text goes directly from your phone to the service you chose over an encrypted connection, and OpenAI or Google handles it under its own terms and privacy policy. Your key is encrypted with Android Keystore, stays on the phone and is sent only to the service it belongs to. Usage is billed to your account with that service. If your Gemini key is a free one, Google may use what you send to improve its products, and people may review it. Google asks people not to send personal or sensitive information that way, so use a paid key or AIPocket for health records.

This is why the app has the internet permission, and it is the only reason. SouMoster never sees your key, your records or your questions. To stop, set AI to Off in Settings. You can remove a saved key there too.

## Other Pocket apps

If ScanPocket, ReadPocket, CalendarPocket, NotesPocket or CardsPocket is installed, HealthPocket can open it, or hand it something, when you choose that action: a PDF to read, a follow-up visit for the calendar, or the notes from a visit. Only the item you chose is passed, through Android's normal sharing. HealthPocket also accepts a PDF, a photo or text that you share to it from another app, and keeps it in your records or visit notes.

## App Lock

You can lock HealthPocket with your phone's fingerprint, face or screen lock, or with a PIN. A PIN is stored only as a salted hash on the phone, with a lockout after five wrong tries. With App Lock on, the database is encrypted too, and screenshots and the recent apps view are blocked. A forgotten PIN cannot be reset, because there is no account to recover it from.

## Backups and exports

Android cloud backup is switched off for HealthPocket. You can make a backup file, protected with a password, with your data and your records. You can also make a summary PDF for a doctor, or a CSV file. These files go only where you save or share them, and a PDF or CSV is not encrypted. A backup does not include your OpenAI or Gemini key.

## Deleting your data

Uninstalling HealthPocket or clearing its storage in Android Settings removes your profiles, medicines, readings, records, settings and saved API key. Files you exported stay where you put them until you delete them.

## PocketHub

PocketHub is a separate Pocket app with [its own privacy policy](/apps/pockethub/privacy). HealthPocket answers it only when both are signed with the same key. PocketHub can ask which version of HealthPocket is installed, whether its app lock is on, whether a backup password is saved and, where the app records it, when the last backup was made.

To let PocketHub start backups, you save a backup password in HealthPocket. This is off until you do. The password is kept on the phone, encrypted with a key held by the Android Keystore, and is never given to PocketHub. You can turn it off in the same place. A backup started this way holds your data and your vault records. It is encrypted with that password and written to the folder you chose in PocketHub. Keep the password, because restoring needs it.

## Contact

Questions about this policy: [soumoster@gmail.com](mailto:soumoster@gmail.com).
