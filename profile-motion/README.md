# Profile motion

This optional Chromium extension animates the existing GitHub elements on the likithg2 overview page. Only browsers with the extension see these effects. The public profile README works independently.

1. Keep this folder in a permanent location. If you downloaded a ZIP, extract it first.
2. Open `edge://extensions` or `chrome://extensions`. Enable Developer mode, choose **Load unpacked**, then select the folder containing manifest.json.
3. Open or reload [Likith's profile](https://github.com/likithg2) directly and scroll to Pinned. If you came from a different GitHub page using internal navigation, reload the profile.

The mint trail follows calendar cells in order by week. Visited green days fade until the next loop. Hover a date to see its original value. The pin accents and activity highlights leave links and counts intact. The animation pauses offscreen for the calendar. System reduced motion disables the effects.

No sign-in, network calls, storage, or GitHub API token are needed. Only the rendered page is used. GitHub layout changes may require selector updates. Disable or remove the extension and reload the page to return to the original view.
