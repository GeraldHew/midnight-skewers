# Midnight Skewers for iPhone

The game is in `www/`. Codemagic turns it into an iPhone app using `codemagic.yaml`, the same way as Snake Grove. You do not need a Mac.

## 1. Register the app with Apple
1. On developer.apple.com, open **Certificates, Identifiers & Profiles > Identifiers** and click **+**.
2. Choose **App IDs**, then **App**. Description `Midnight Skewers`, Bundle ID **Explicit**, `com.midnightskewers.app`. Make sure **Game Center** is ticked. Register it.
   To use another ID, change it in `codemagic.yaml` (after `BUNDLE_ID:`) and `capacitor.config.json` (after `"appId":`). It cannot change after the first upload.
3. On appstoreconnect.apple.com, open **Apps > + > New App**: iOS, name `Midnight Skewers`, the bundle ID above, SKU `midnightskewers1`.

## 2. Add the app in Codemagic
1. Add the `midnight-skewers` repository as an app. It uses the Apple key you already saved, `GDLV-Apple`.
2. Open its **Environment variables** and add the same signing key that you used for Snake Grove:
   name `CERTIFICATE_PRIVATE_KEY`, value: everything in your `ios_key` file, group `code-signing`, **Secret** ticked.
   Use the same file, not a new one: Apple limits how many certificates you can have.

## 3. Build
1. Click **Start new build > Midnight Skewers to TestFlight**.
2. When it appears in App Store Connect under **TestFlight**, add yourself under **Internal Testing** and install it with the TestFlight app.

If a build fails, copy the last 30 lines or so of the red step. Check that no keys are in the text before sharing it.

## 4. Game Center rankings
In App Store Connect, open the app's **Game Center** page and create these leaderboards. All are integer, best score, high to low.

| Name | Type | Leaderboard ID |
|---|---|---|
| Night market | Classic | `com.midnightskewers.market` |
| Harbour | Classic | `com.midnightskewers.harbour` |
| Daily challenge | Recurring, every 1 day | `com.midnightskewers.daily` |

The game works without them; the Ranks page then shows only the player's own best.

## Before you submit to the App Store
- Put your support email in `PRIVACY.md` and host it on a public page. Apple asks for a privacy policy link and a support link.
- Prepare screenshots, a description and the age rating answers.
- Stall war is against bots in this version.
