# Updating the GitHub profile

GitHub displays README.md on the account overview. All animations are local SVGs. Run node art.mjs to regenerate the banner, node illustrations.mjs for the three illustrations and node panels.mjs for the skills, navigation and experience panels. Run node --test before pushing.

The daily refresh uses public contribution dates as targets for a snake. Each dot is an active day, arranged by week and weekday. No empty cells are drawn. The generator checks that every target is visited. GitHub supplies the full calendar below the profile. If the calendar is unavailable the previous image stays in place.
