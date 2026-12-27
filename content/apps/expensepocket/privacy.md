---
updated: "2026-12-27"
---

ExpensePocket is an Android app by SouMoster for a personal ledger and wealth tracker. This is the privacy policy for the app. The website has its own policy.

## What stays on the phone

Entries, categories, budgets, bill reminders, assets and liabilities are stored in a database on the device. SouMoster does not offer an account, and the app does not show ads.

The app does request the internet permission. It is used only for two optional features below: sync, and AI with your own OpenAI key. Nothing is sent to a server run by SouMoster.

## Bank messages

Reading bank SMS is off until you turn it on. The app then asks for permission to read messages and to receive them. A matching message becomes a suggestion on the phone. You choose whether to save it. A notification on the lock screen says that a transaction is waiting and does not show the amount or the name.

## Sync

If you paste a Neon connection string, ExpensePocket syncs the ledger to that database when the app opens and when you leave it after a change. The string has to start with `postgresql://` or `postgres://`. It is kept in the app's private settings. Android cloud backup includes the ledger database and leaves that settings file out. A direct phone-to-phone transfer can still carry the string.

## Questions and insights

A short entry such as "Tea 40" is read by the app itself. The AI features are optional and stay off until you turn them on in Settings. You choose where they run: in AIPocket on the same phone, or at OpenAI with your own API key. This is what each one uses:

- **Filling an entry from a longer sentence:** the sentence you typed, today's date and the names of your categories.
- **Insights:** the month's totals and category amounts, compared with earlier months. While AI is on, this happens by itself when you open Insights, unless amounts are hidden.
- **Monthly summary:** the same kind of totals with your budgets, when you tap Summarise.
- **Ask your data:** your question, the last few messages of that chat, and your totals by month and by category for each year.

The notes on your entries and your bank messages are not included. Where the rest goes depends on your choice:

- **With AIPocket:** this is passed to the AIPocket app on the same phone, and a model there answers offline. It is not uploaded. You need AIPocket installed with a model downloaded, and it has [its own privacy policy](/apps/aipocket/privacy).
- **With OpenAI:** this goes directly from your phone to OpenAI over an encrypted connection, and OpenAI handles it under its own terms and privacy policy. Your key stays on the phone, is sent only to OpenAI, and is left out of Android cloud backup. Usage is billed to your OpenAI account.

SouMoster never receives your key or your numbers. To stop, set AI to Off in Settings.

## Backup and export

You can share a copy of the phone database as a file. Import replaces the database on that phone. Savings figures are calculated when you look at them. They are not stored as their own record.

## App lock

If you turn app lock on, ExpensePocket asks the phone to check your fingerprint or PIN. That check stays on the device. While the lock is on, the app also asks Android to keep its contents out of screenshots.

## Contact

Questions about this policy: [soumoster@gmail.com](mailto:soumoster@gmail.com).
