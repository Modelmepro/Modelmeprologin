# Google Play: what the founder does

The Android project is in `android/`. Package name: `com.modelmepro.app`. App name: Model Me Pro.

A signed release bundle is built at:

`android/app/build/outputs/bundle/release/app-release.aab`

It is signed with a local upload key that is not in git:

- `android/upload-keystore.jks`
- `android/keystore.properties` (alias `modelmepro`, and the password)

Copy both files off this machine and store them privately before uploading. If those files are lost, do not upload this bundle. Create a new keystore, put it in `keystore.properties`, and run `npm run android:bundle` again.

Nothing has been uploaded. No Play Console account was created.

## 1. Google Play Console account

Only the founder can do this. Sign up at [Google Play Console](https://play.google.com/console), pay the one-time registration fee, and finish identity verification. Create the app there with the package name `com.modelmepro.app`.

## 2. App signing

Turn on Play App Signing when the console asks. Google holds the app signing key. The keystore above is only the upload key.

Use the same upload key for every future bundle. To rebuild:

```bash
npm run android:bundle
```

`android/keystore.properties` must be present. `storeFile` is `upload-keystore.jks`, next to that properties file.

## 3. Store listing

In the console, complete the listing before review:

- App name, short description, and full description
- Icon (512×512), feature graphic, and phone screenshots
- A privacy policy URL the founder hosts
- Content rating questionnaire
- Data safety: the demo stores the shopper’s name, email, and plan in on-device storage only. No card is charged, and this app does not send that demo purchase to a server
- Target audience and news declaration, if asked

Then upload the `.aab` from the console. That upload is the founder’s step, not part of this project.
