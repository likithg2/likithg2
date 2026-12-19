# Updating the profile

The README is rendered by GitHub. The linked Project line is deployed by .github/workflows/publish.yml. The site uses no tracking, account data or external script libraries.

Edit art.mjs and run node art.mjs to regenerate the banner. Run node --test to verify motion preferences and self-contained assets. Edit app.js and README.md together when changing project links. Run node --check app.js before committing.

The daily build converts public GitHub calendar colors into a grid. Its lower line sums daily color levels by week. It does not claim exact commit counts. The workflow retains a checked-in fallback on upstream errors. To refresh the fallback, save the public contribution page locally and create the site directory, pipe the saved HTML into node activity.mjs and copy site/activity.svg to activity.svg. Keep that HTML outside the repository.

Design references include the community Awesome GitHub Profile README collection, DenverCoder1's readme-typing-svg and Platane's snk. The artwork and code here are original.
