---
updated: "2027-01-01"
---

PhotoPocket is an Android app by SouMoster for browsing photos, RAW images, videos and GIFs, editing non-destructively, scrubbing metadata and locking private files in a vault. This is the privacy policy for the app. The website has its own policy.

## Media and files access

PhotoPocket asks for storage access so it can index and display the photos and videos on your phone:

- **Full Mode (optional):** Android's All files access lets the app scan folders directly, toggle `.nomedia` visibility, rename files, and move items cleanly into the Private Vault or 30-day Trash.
- **Reduced Mode:** If you decline All files access, PhotoPocket reads the photos and videos you allow through Android's media permissions (`READ_MEDIA_IMAGES`, `READ_MEDIA_VIDEO`, `READ_MEDIA_VISUAL_USER_SELECTED`) or individual folders you pick with the system folder chooser.

SouMoster never receives your photos, videos, file names or folder structure.

## What stays on the phone

Your photo library index, virtual albums, user tags, captions, non-destructive `EditRecipe` adjustments and crops, settings and cleanup analysis are stored locally inside the app's Room database on your phone.

- **On-device ML indexing & places:** Optional background indexing uses bundled ML Kit Text Recognition and Image Labeling models alongside an offline bundled city gazetteer (`cities_15k.bin`) to let you search by words, scenes and cities in Airplane Mode. Nothing leaves the device for indexing.
- **No account, ads or analytics:** SouMoster does not offer an account, and PhotoPocket contains no advertising SDKs, analytics or crash-reporting trackers.

## Non-destructive edits and Privacy Share

Adjustments, presets and crops are stored as lightweight parameters alongside your photo ID and never modify the original image file. Exporting a copy creates a new JPEG or WebP file on the device.

When you use **Privacy Share** (or the Quick Settings tile), PhotoPocket removes GPS coordinates, camera make/model serials and exact timestamps losslessly from JPEG segments—or writes a freshly encoded scrubbed copy when baking edits—before passing a temporary shared file URI to the app you choose. Temporary share cache files stay in private app cache until cleaned.

## Private Vault and App Lock

Files moved into the Private Vault are encrypted on-device using AES-256-GCM. Encryption keys are wrapped with Android Keystore and, if you configure a Vault PIN, additionally gated with PBKDF2-HMAC-SHA256. Decrypted images are rendered in memory without writing plaintext thumbnails to cache, and Vault screens set `FLAG_SECURE` to block screenshots and recent-app previews.

Optional whole-app lock protects PhotoPocket with Android biometric/device credentials or a salted PBKDF2 PIN hash stored only on the phone.

## Optional AI features

All AI features are **off by default**. In Settings you choose where they run: in AIPocket on the same phone, or at OpenAI or Google Gemini with your own API key. PhotoPocket declares the internet permission solely to reach OpenAI or Google Gemini if you choose it.

For a photo, PhotoPocket first shows you an EXIF-free preview, resized to `<= 1024 px`. That preview is used only when you tap **Describe** or **Extract Text** or ask a question about the photo. A question also includes your earlier questions and answers about that photo. **Natural-Language Search** uses no photo. It uses the words you type, along with some of the city names, camera models and scene labels in your library, so your request can be matched to them.

- **With AIPocket:** this is passed to the AIPocket app on the same phone, and a model there answers offline. It is not uploaded. You need AIPocket installed with a model downloaded, and it has [its own privacy policy](/apps/aipocket/privacy). A question also includes text PhotoPocket has already read from the photo.
- **With OpenAI or Google Gemini:** this goes directly from your phone to the service you chose over an encrypted connection, and only when you tap. OpenAI or Google handles it under its own terms and privacy policy. Your key is encrypted with Android Keystore and is sent only to the service it belongs to. Usage is billed to your account with that service. If your Gemini key is a free one, Google may use what you send to improve its products, and people may review it.

Two more switches work only with AIPocket, can run in the background, and are off until you turn them on. Neither ever uses OpenAI or Gemini:

- **Suggest captions:** passes photo previews to AIPocket while the phone is charging and not in use. A caption or tag is added only when you approve it.
- **Search by meaning:** passes your photos' captions, tags, scene labels, places and recognised text to AIPocket, and later the words you search for, so a search can find related photos.

SouMoster never sees your API key, images or searches. To stop, set the AI mode to Off in Settings.

## Other Pocket apps and backups

You can optionally hand off videos to PlayPocket, photos or recognised text to NotesPocket, recognised text to CalendarPocket, or folder paths to FilePocket. When you choose one of these actions, only that item is passed to the app you selected under Android's share/view intents.

PhotoPocket sets `android:allowBackup="false"` so Android cloud backup does not copy your library index, keys or Vault. You can manually export encrypted `.photopocket` backup archives (AES-256-GCM) to a folder of your choice, containing metadata, albums and edit recipes—and optionally encrypted Vault files or selected albums.

## Deleting your data

Uninstalling PhotoPocket or clearing its storage in Android Settings removes the database, search index, preferences and Vault files stored inside the app's private directory. Originals in shared storage, exported copies and manual `.photopocket` backup files stay where you saved them until you delete them. A forgotten Vault or App Lock PIN cannot be recovered because SouMoster holds no account or recovery data.

## PocketHub

PocketHub is a separate Pocket app with [its own privacy policy](/apps/pockethub/privacy). PhotoPocket answers it only when both are signed with the same key. PocketHub can ask which version of PhotoPocket is installed, whether its app lock is on, whether a backup password is saved and, where the app records it, when the last backup was made.

To let PocketHub start backups, you save a backup password in PhotoPocket. This is off until you do. The password is kept on the phone, encrypted with a key held by the Android Keystore, and is never given to PocketHub. You can turn it off in the same place. A backup started this way holds your library details and, if you use it, the Vault, which has to be unlocked. Your ordinary photos and videos are not in it. It is encrypted with that password and written to the folder you chose in PocketHub. Keep the password, because restoring needs it.

## Contact

Questions about this policy: [soumoster@gmail.com](mailto:soumoster@gmail.com).
