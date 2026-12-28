# Meta SDK — removed

**Train:** 3.3 (96). The iOS ads SDK is not linked. There is no analytics helper, no Facebook Info.plist keys, and no `fb` URL scheme. `LSApplicationQueriesSchemes` was already absent.

`SKAdNetworkItems` in `MathGames/Info.plist` still lists `v9wttpbfk9.skadnetwork` and `n38lu8286q.skadnetwork`. This build does not start an ads SDK and does not register or send attribution. The identifiers stay because a Data Not Collected privacy manifest does not require them to be deleted.

Do not re-add the package. The versioned privacy wording lives in `MathGames/WebContent/privacy.html` and is mirrored to `docs/privacy.html`.

**涉及付費／合規：** App Store Connect App Privacy for this binary should stay “Data Not Collected”. `PrivacyInfo.xcprivacy` declares no collected data types and `NSPrivacyTracking` = false. The only required-reason API entry is UserDefaults `CA92.1`, which the app uses for on-device progress and settings.
