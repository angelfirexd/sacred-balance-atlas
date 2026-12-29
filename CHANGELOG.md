# Sacred Balance Research Atlas · Release history

[Open the team Atlas](https://sacred-balance-atlas.pages.dev/) · [Offline export](#v124) · [Online editing](#v123) · [Earlier milestones](#before-build-001)

The Atlas connects a worldwide map of interactive works and fulldome venues with project galleries, research notes and a 3D theatre. This history covers **53 numbered builds across 15 versions**. Dates follow the Atlas changelog. A single public release can include several builds.

| Version | Builds | Main change |
| --- | --- | --- |
| [v1.25](#v125) | 052–053 | A public welcome and guided tour |
| [v1.24](#v124) | 049–051 | Download the offline Atlas and browse release notes |
| [v1.23](#v123) | 048 | Add and edit projects and venues online |
| [v1.22](#v122) | 047 | Read the catalogue and search index from SQL |
| [v1.21](#v121) | 043–046 | Compare projects and preview media inside a 3D dome |
| [v1.20](#v120) | 034–042 | Follow a map point down to aerial photography |
| [v1.19](#v119) | 031–033 | Search across record types and explore a sharper globe |
| [v1.18](#v118) | 026–030 | Browse a full-screen gallery and enter the theatre |
| [v1.17](#v117) | 023–025 | Compare venue photos and technical specifications |
| [v1.16](#v116) | 020–022 | Explore the worldwide Fulldomes layer |
| [v1.15](#v115) | 008–019 | Choose map styles and resize the project reader |
| [v1.14](#v114) | 005–007 | Browse a map area or start a guided search |
| [v1.13](#v113) | 003–004 | Scan project covers and navigate by keyboard |
| [v1.12](#v112) | 002 | Read larger cards in light or dark mode |
| [v1.11](#v111) | 001 | Match online and offline editions by build number |

## v1.25

**A public welcome and guided tour.**

### Build 053 · 28 Dec 2026

Open a project from a map pin or group, preview it in Domeport, then close the project to return to the same map area. Your filters, project order and scroll position stay in place.

### Build 052 · 27 Dec 2026

Explore the public introduction to Sacred Balance Research Atlas. Take a quick tour of the globe, project comparisons and fulldome previews, then visit Domeport Vancouver or sign in for team research.

## v1.24

**Offline copies and release history.** Editors can save a current snapshot of the whole catalogue. Every reader can browse the history of the edition they have open.

### Build 051 · 27 Dec 2026

A dot by the footer version signals an update. Open the changelog to see what changed since your last visit or show only new builds. The globe pauses while you scroll through the notes. The footer links to Angel Hurtado’s portfolio and GitHub.

### Build 050 · 27 Dec 2026

Select the version in the footer to see what changed in each build. Search the notes or filter by version, even offline. The same history appears on GitHub after each verified Atlas release.

### Build 049 · 27 Dec 2026

Choose **Edit atlas → Offline ZIP → Download ZIP** to save the entire catalogue, including projects outside your current filters. The Atlas reads the latest saved project and venue records from SQL and records the time of the snapshot. If that read fails, you can retry without accepting a stale copy.

The ZIP includes local photographs, 126 circular stills, 75 Domeport clips and the original media credits. External media keep their links and still need a connection. Extract the full archive and open `index.html` to browse offline.

## v1.23

**Editing inside the Atlas.** The team can update records without republishing the site.

### Build 048 · 27 Dec 2026

Editors can add projects and fulldome venues or revise an open card. The forms cover location sources, technical specifications, research notes, media links and credits. Saving creates an encrypted revision. Other readers see the changes after reloading. If another editor saves first, the original draft stays open for review.

## v1.22

**A shared SQL catalogue.** The hosted Atlas draws its research data from Cloudflare D1.

### Build 047 · 27 Dec 2026

Connected project cards, venue profiles, the fulldome directory and the search index to SQL. The browser ranks searches locally, keeping typed queries on the device. A verified copy of the release remains available during database outages. Existing bookmarks, shared links and theatre references keep their destinations.

## v1.21

**From a project card to a seat in the dome.** Researchers can compare works, save their findings and check how circular images and films fill a theatre.

### Build 046 · 27 Dec 2026

Added 28 records, bringing the catalogue to 387 projects. The theatre gained 59 silent clips for comparison, and 92 more online videos became available for 3D viewing. Large video collections support search, credits, transfer sizes and playback on demand.

### Build 045 · 27 Dec 2026

Added a fulldome video filter and title search across 18 online sources in eight records. Viewers can open an artist’s original player and return to the same card. They can also test an authorized local domemaster, a circular video prepared for dome projection, without uploading it.

### Build 044 · 23 Dec 2026

Expanded Domeport previews to 67 circular images across 24 records and 16 short motion loops across nine records. Play, pause or scrub a loop and compare the view from different seats. The extracted offline edition supports these previews.

### Build 043 · 23 Dec 2026

Opened the first ten reviewed circular stills from seven projects in the 3D theatre, including offline. Added side-by-side comparison of two to four projects and portable collections for notes, questions and camera views. Readers can switch between stops in a city without losing their place or their earlier filters.

## v1.20

**From globe to neighbourhood.** The map combines local surveys, satellite imagery and vector geography as the camera approaches a project.

### Build 042 · 23 Dec 2026

Reduced requests around the edges of French city views by using wider photographs there. The centre keeps its detail and starts loading earlier during a fast desktop zoom.

### Build 041 · 23 Dec 2026

Opening a French city directly now starts with a single overview while detailed local imagery loads. The first request for backup imagery gets a reserved slot before the browser asks for more.

### Build 040 · 23 Dec 2026

Prioritized French survey images that cover several visible areas at once. Desktop browsers can fetch more local detail in parallel, while phones, slower connections and data-saving modes retain their earlier limits.

### Build 039 · 23 Dec 2026

Reserved download capacity for local surveys and detailed aerial imagery when a background map responds slowly. This lets coastal and street-level photographs begin loading sooner.

### Build 038 · 23 Dec 2026

Stopped requesting a second image at the same scale when a municipal photograph already covers the view. Added wider coverage at screen edges and dropped requests for the previous destination when the user reverses a zoom.

### Build 037 · 23 Dec 2026

Kept sharper imagery on screen when a lower-resolution image arrives late. Dragging and rapid zooming load detail just ahead of the camera. Incoming images update the ground independently of project lists and dome markers.

### Build 036 · 23 Dec 2026

Added optional ArcGIS World Imagery to fill gaps in city and venue photography. Local surveys take priority where available. The map credits the imagery in view and keeps a backup image visible while finer detail arrives.

### Build 035 · 23 Dec 2026

Extended survey coverage beyond the immediate surroundings of indexed projects. Updated aerial photography in western Canada and kept the previous view visible while sharper images load during a drag. Local city maps remain available offline.

### Build 034 · 22 Dec 2026

Selecting a point brings the camera closer to its documented location in one continuous move. Regional colours fade at city scale to reveal the landscape. Added a route into the 3D theatre from search or a project stop, with a return to the same card.

## v1.19

**A new home on Cloudflare Pages.** The redesign brought project discovery, venue search and the 3D globe together.

### Build 033 · 22 Dec 2026

Upgraded all six world views to 6,144 × 3,072 pixels. Each map loads on first use while the previous map and its credits remain visible. Major elevation contours stay in view during movement, with finer lines returning when the camera settles.

### Build 032 · 22 Dec 2026

Extended light mode to the welcome screen, sky, map controls and legend. Added sharper coastlines and reduced blocky shading over oceans. On phones, search expands while typing. Multi-word city searches lead to the corresponding tour stop, and imported favorites update across tabs.

### Build 031 · 22 Dec 2026

Moved the hosted Atlas to Cloudflare Pages and added a way to import favorites from the earlier site. Introduced an expandable shaded globe, illustrated guided search and one search field for projects, people, papers, places, technologies and venues. Six new entries brought the catalogue to 359 projects.

## v1.18

**Gallery joins Globe and List.** The catalogue can be explored visually from the first screen, independently of the current map area.

### Build 030 · 15 Dec 2026

Added the first direct link from a venue card to Domeport Vancouver. The theatre opens in a new tab with the Atlas theme, and its return link leads back to the venue.

### Build 029 · 14 Dec 2026

Matched the featured open-dome event’s project cover to its official YouTube thumbnail across the Atlas so readers can recognize the same film in the index and on the card.

### Build 028 · 11 Dec 2026

Made the official 2026 film the first preview on a featured open-dome event card. Earlier recordings remain available in the gallery alongside it.

### Build 027 · 11 Dec 2026

Made room for up to three covers per row in the index by moving research shortcuts into Filters. Gallery, Globe and List retain filter selections. Closing a card restores the previous map area and scroll position, including the phone index.

### Build 026 · 11 Dec 2026

Introduced a full-width, scrollable gallery for all 353 projects. Search and filters carry over from the map, Play follows the displayed order, and closing a card returns to its row.

## v1.17

**Venue cards with photographs and specifications.** Readers can compare the physical spaces and understand the evidence behind each entry.

### Build 025 · 8 Dec 2026

The Fulldomes directory shows every match in one continuous list. Returning from a venue restores the same row. The welcome screen introduces the worldwide venue map and the specifications available on each card.

### Build 024 · 8 Dec 2026

Standardized venue notes and programme descriptions in English while preserving original names, titles and credits. The notes distinguish announced screenings from confirmed ones and flag uncertain locations or disputed measurements.

### Build 023 · 8 Dec 2026

Added a key for individual and grouped dome pins and a credited local photograph for all 1,276 venues. Cards lead with available dimensions, screen coverage, tilt, seating, projection and resolution. Opening dates and upgrades appear separately. Population density remains available for sorting.

## v1.16

**A worldwide directory of fulldome venues.** A separate map layer lets readers explore where works could be shown alongside the projects already in the Atlas.

### Build 022 · 8 Dec 2026

Introduced a consistent 3D dome model with a circular base at neighbourhood scale and flat pins at wider views. Improved waterfront geography and added a venue in North Vancouver, bringing the directory to 1,276.

### Build 021 · 8 Dec 2026

Opening a venue pauses the project tour. Resume continues from the same work, while Locate on globe ends the tour and moves to the venue. A venue card also provides access to a project marker directly beneath the dome.

### Build 020 · 8 Dec 2026

Mapped 1,275 venues with searchable names and cities, source links, pin accuracy and programme history. Added dated references to 72 projects and geographic references to eight. The catalogue reached 353 projects across 682 locations. Retired the manual voting workflow.

## v1.15

**A closer look at the map and the work.** Six map styles, a resizable reader and guided discovery made it easier to move from a place to its projects.

### Build 019 · 8 Dec 2026

Added a welcome screen explaining the research preview before the first question. Visitors can start guided search or browse the globe. The Atlas globe icon now identifies the site and reports in browser tabs, including offline.

### Build 018 · 8 Dec 2026

Reordered the project finder around themes, visual impact and interactivity, then technology. Readers can combine several levels of visual impact and participation. Dome and venue format remain available in Filters.

### Build 017 · 8 Dec 2026

Reduced the gap beneath the main preview credits and the More media button to 16 pixels, bringing the assessment closer to the preview.

### Build 016 · 8 Dec 2026

Placed the assessment and description directly beneath the main preview and credits. Research papers keep a prominent link between the two. The gallery follows the description, ahead of venue details and the bookmark.

### Build 015 · 8 Dec 2026

Synchronized the reader and globe during opening and closing. Both start gently, move fastest halfway through and slow into place over half a second.

### Build 014 · 8 Dec 2026

Shortened the reader’s opening and closing motion to 500 milliseconds on desktop and mobile.

### Build 013 · 8 Dec 2026

Extended the reader animation to 700 milliseconds and gave it a gradual start and finish in both directions.

### Build 012 · 8 Dec 2026

Added a 420-millisecond slide from the right on desktop and from below on portrait phones. Reversing direction midway continues from the current position. The map remains visible behind the panel, and reduced-motion settings skip the slide.

### Build 011 · 8 Dec 2026

The finder now waits until the last answer to show matches. Readers can review their choices, revise answers or skip straight to the Atlas. The project reader gained a short transition and moved extra media closer to the cover.

### Build 010 · 7 Dec 2026

Removed road and river overlays from all six map styles to make project locations easier to read. Coastlines, lakes, building outlines and connections between venues remain visible.

### Build 009 · 7 Dec 2026

Added sharper vector geography as countries come into view. The reader gained a draggable edge and remembers its width. Map boundaries and pins stay aligned during motion and resizing. The first venue-specific dome symbols and counts were removed.

### Build 008 · 7 Dec 2026

Added six offline map styles, a selector for 248 cities and detailed geography in 14 neighbourhoods. Introduced early dome markers and a prominent autoplay bar showing the current project, timing, Pause and Resume.

## v1.14

**Explore the area in view.** Map movement can narrow the index to nearby projects, with a separate option for the worldwide catalogue.

### Build 007 · 7 Dec 2026

Enlarged the photos and titles in city groups. The number of cards adapts to the available map space. Start over resets the map, search, filters and guide while retaining favorites and the selected theme.

### Build 006 · 7 Dec 2026

All records clears the search, filters and dates to restore all 353 entries. The filter panel shows both local and worldwide counts. Added clearer ways to close the index and restore all results on phones.

### Build 005 · 7 Dec 2026

Introduced six geographic colours, an index that follows the visible map area, a three-question finder and a combined shortlist. Readers can sort by score or title, find research papers and check technology credits and title translations on a card.

## v1.13

**A cover-led index.** The visual design and reading controls became more consistent across the Atlas, the research reports and sign-in.

### Build 004 · 7 Dec 2026

Improved keyboard focus during playback and filtering. Opening media or following a source pauses the tour at the current work. Grouped map cards now leave room for the reader and page controls on small screens.

### Build 003 · 7 Dec 2026

Introduced two columns of covers on wider screens, with bookmarks directly on the images. Project readers open with the title, media and source credit. Inter typography, electric blue controls and periwinkle accents carry across both themes.

## v1.12

**More space for media.** Larger thumbnails and a wider reader give the work and its credits more room.

### Build 002 · 7 Dec 2026

Added light and dark modes that remember the reader’s preference. Touring projects show the current city and their full itinerary. On phones, readers can switch between the selected project and its map locations.

## v1.11

**Numbered editions.** The online Atlas and its offline copy share a release label.

### Build 001 · 7 Dec 2026

Added the version and build number to the footer in Globe and List. The build number advances with each publication. Larger changes also advance the version.

## Before build 001

- **7 Dec 2026** — Technology filters reached the project cards, table and exported results. Readers could combine techniques and inspect the evidence for each classification.
- **30 Nov 2026** — The first team editions brought together the encrypted Atlas, shareable filters, a timeline, project tours, credited media galleries and personal favorites. Touch controls made grouped map markers easier to browse on phones.
