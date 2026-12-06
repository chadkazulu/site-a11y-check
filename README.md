# Site accessibility check (axe-core)

A weekly, read-only accessibility scan of nine home pages managed for Shasta Builders Exchange:
empiredrywallandframing.com, thetradeschool.org, whitebearconstruction.com, sbecfund.org, empirepaintingcompany.com, numafinancialservices.com, mobilehomes4less.com, shastabuilds.com and tasteofredding.org (the last four added 6 Dec 2026).

A full-site scan (every page in a site's sitemap) runs on demand: **Actions** > *Full-site accessibility scan (axe-core)* > **Run workflow** > pick a site. `taste-of-redding-staging` is temporary, for the rebuild before launch.

- **When:** Wednesdays at about 12:17 pm Pacific (1:17 pm in summer), before Claude's weekly SEO + accessibility check. To scan now: **Actions** tab > *Weekly accessibility scan (axe-core)* > **Run workflow**.
- **What:** each home page as a logged-out visitor, at phone (Pixel 7) and desktop (1366 px) size, with [axe-core](https://github.com/dequelabs/axe-core) rules for WCAG 2.0, 2.1 and 2.2 levels A and AA, plus axe best practices. The scan only reads the pages; it never logs in or changes anything.
- **Results:** `reports/latest.md` (summary) and `reports/latest.json` (full detail), plus a dated copy each week. The summary also shows on each run's page in the Actions tab.
- **Reading it:** "Clean" means no violations. "Needs review" lists items axe can't decide on its own, usually text over a photo (check by eye). "Blocked by host" means the hosting firewall or bot check answered instead of the site; the scan waits 75 seconds and tries once more first.

Automated tools find about a third to a half of accessibility problems. A person still needs to check wording, keyboard use and how the page sounds in a screen reader.
