# Profile maintenance

GitHub chooses local SVGs for the visitor’s display width and color preference. The lines, project icons and skill accents stop moving when the visitor requests reduced motion. GitHub provides the only contribution calendar.

The technology marks in marks.json come from [Simple Icons 14.15.0](https://github.com/simple-icons/simple-icons/tree/14.15.0). See ICONS-LICENSE.md. Java uses the OpenJDK mark. The JavaScript, SQL, API, folder and peak symbols and the project illustrations are drawn in work-art.mjs.

Edit design.mjs, regenerate with node design.mjs and check the result with node --test. Keep contact information and private documents out of the repository.

The summary workflow reads public pin names and the last 30 daily contribution counts from GitHub. One rotating card labels each pin with the number of its direct link below. The rotating label and clickable SVG footer share the same timing settings. Browser loading can offset individual images slightly. The workflow updates the numbered links in the marked README section on main when pins change. The activity highlight refreshes daily. The small line represents counts by day with a linear scale. Private credentials, commit text and private repository names are never inputs. If parsing fails, the previous dated images stay visible.

The profile-data branch stores only four rendered summary images. Use the Refresh profile summary workflow on main to update them on demand. For local testing, put the two public HTML responses in site/pins.html and site/calendar.html and run node summary.mjs --render. Never commit the downloaded HTML.
