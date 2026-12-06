---
updated: "2026-12-06"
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

PhotoPocket declares the internet permission solely for optional AI Vision features, which are **off by default**. If you enter your own OpenAI API key in Settings and explicitly tap **Describe**, **Extract Text**, or **Natural-Language Search**, the key is wrapped with Android Keystore locally and requests go directly from your device to OpenAI's API.

For image vision actions, PhotoPocket shows a preview and waits for your confirmation before resizing an EXIF-free preview (`<= 1024 px`) and sending only that preview or your search prompt to OpenAI under their terms and privacy policy. SouMoster never sees your API key, images or prompts.

## Other Pocket apps and backups

You can optionally hand off videos to PlayPocket, recognised text to NotesPocket, scanned documents to ScanPocket, or folder paths to FilePocket. When you choose one of these actions, only that item is passed to the app you selected under Android's share/view intents.

PhotoPocket sets `android:allowBackup="false"` so Android cloud backup does not copy your library index, keys or Vault. You can manually export encrypted `.photopocket` backup archives (AES-256-GCM) to a folder of your choice, containing metadata, albums and edit recipes—and optionally encrypted Vault files or selected albums.

## Deleting your data

Uninstalling PhotoPocket or clearing its storage in Android Settings removes the database, search index, preferences and Vault files stored inside the app's private directory. Originals in shared storage, exported copies and manual `.photopocket` backup files stay where you saved them until you delete them. A forgotten Vault or App Lock PIN cannot be recovered because SouMoster holds no account or recovery data.

## Contact

Questions about this policy: [soumoster@gmail.com](mailto:soumoster@gmail.com).
