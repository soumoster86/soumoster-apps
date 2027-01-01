---
updated: "2027-01-01"
---

FilePocket is an Android app by SouMoster for browsing, opening, moving and cleaning the files on your phone. This is the privacy policy for the app. The website has its own policy.

## All files access

If you allow it, FilePocket can read and change the files in your phone's shared storage, SD cards and USB drives. That is what a file manager is for, and Android requires this permission for it. FilePocket uses it only to show you your files and to do what you ask. Android keeps other apps' private folders out of reach, so FilePocket can't see inside them. If you decline, you can pick individual folders to use instead.

## What stays on the phone

Your files stay where they are. To search quickly, FilePocket keeps a list of file names, sizes, dates and folders in its private storage, but never what's inside your files. Favourites, recently opened files, your place in each file, thumbnails and preferences are also stored on the device. SouMoster does not offer an account, and the app does not show ads, use analytics or send crash reports. SouMoster never receives your files, their names or your activity. If you use the AI features below with your own OpenAI or Gemini key, the text involved goes to the service you chose.

## Trash

Files you delete move to a hidden folder on the same storage and are permanently deleted after the number of days you choose, 30 by default. You can restore them or empty the trash at any time. If you uninstall FilePocket, anything still in the trash stays in its hidden `.FilePocketTrash` folder until you delete it.

## Network drives

The app has the internet permission for network drives you add yourself and to reach OpenAI or Google Gemini if you choose it for the optional AI features below, and it connects to nothing else. When you copy to or from a drive, your files and login go directly between your phone and the server you chose, over SMB, SFTP, FTP or FTPS. Plain FTP is not encrypted, and FilePocket warns you when you choose it. What happens on your server is up to whoever runs it. Each drive's password is encrypted with a key held in Android's Keystore.

## AI features

AI features are optional and stay off until you turn them on in Settings. You choose where they run: in AIPocket on the same phone, or at OpenAI or Google Gemini with your own API key.

When you tap Summarise or Explain on an open text file, that file's text and type, such as .csv, are used, up to a limit. When you describe a search, only the words you typed are used. File names, locations, the search index and your other files are not, and the search itself runs on the phone. Nothing happens automatically or in the background.

- **With AIPocket:** this is passed to the AIPocket app on the same phone, and a model there answers offline. It is not uploaded. You need AIPocket installed with a model downloaded, and it has [its own privacy policy](/apps/aipocket/privacy).
- **With OpenAI or Google Gemini:** this goes directly from your phone to the service you chose over an encrypted connection, and OpenAI or Google handles it under its own terms and privacy policy. The app asks you to agree the first time. Your key is encrypted on the phone, is sent only to the service it belongs to, and is left out of Android backups and device-to-device transfer. Usage is billed to your account with that service. If your Gemini key is a free one, Google may use what you send to improve its products, and people may review it.

SouMoster never receives your key or the text. To stop, set AI to Off in Settings. You can remove a saved key there too.

## Sharing and other apps

Apart from network drives and AI actions, a file leaves FilePocket only when you share it or open it in another app, such as PlayPocket, ReadPocket or NotesPocket. That app gets access to that file only, and handles it under its own privacy policy. FilePocket never runs the files it shows you.

## App lock

If you turn app lock on, FilePocket asks the phone to check your fingerprint, face or screen lock, or asks for a PIN you set. The phone's check stays on the device. For a PIN, only a salted hash is stored.

## Backups and deleting your data

Your search index, history, trash records, drive passwords and OpenAI and Gemini keys are left out of Android backups and device-to-device transfer. Preferences may move with Android's backup, including the hash of an app PIN if you use one. To remove the app's own data, use Android Settings → Apps → FilePocket → Storage → Clear storage. SouMoster holds no FilePocket data, so there is nothing to request from us.

## Your own backups

In Settings you can also save a backup file yourself. It holds your favourites, network drives and preferences, never your files, drive passwords, app lock, history or trash. It is encrypted with a password you choose and goes only where you save it.

## PocketHub

PocketHub is a separate Pocket app with [its own privacy policy](/apps/pockethub/privacy). FilePocket answers it only when both are signed with the same key. PocketHub can ask which version of FilePocket is installed, whether its app lock is on, whether a backup password is saved and, where the app records it, when the last backup was made.

To let PocketHub start backups, you save a backup password in FilePocket. This is off until you do. The password is kept on the phone, encrypted with a key held by the Android Keystore, and is never given to PocketHub. You can turn it off in the same place. A backup started this way holds your favourites, network drives and preferences, but not your files, drive passwords or app lock. It is encrypted with that password and written to the folder you chose in PocketHub. Keep the password, because restoring needs it.

## Contact

Questions about this policy: [soumoster@gmail.com](mailto:soumoster@gmail.com).
