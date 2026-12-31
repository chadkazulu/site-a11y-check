# Accessibility scan (axe-core), 2026-12-31

Read-only scan of each home page as a logged-out visitor, phone (Pixel 7) and desktop (1366 px), WCAG 2.0-2.2 A/AA plus axe best practices.

| Site | View | Result | Violations | Needs review | Passed rules |
|---|---|---|---|---|---|
| Empire Drywall | phone | Clean | 0 | color-contrast (10) | 48 |
| Empire Drywall | desktop | Clean | 0 | color-contrast (16) | 47 |
| The Trade School | phone | Clean | 0 | color-contrast (15, text over photo) | 43 |
| The Trade School | desktop | Clean | 0 | color-contrast (15, text over photo) | 44 |
| White Bear Construction | phone | Clean | 0 | color-contrast (12, text over photo) | 49 |
| White Bear Construction | desktop | Clean | 0 | color-contrast (18, text over photo) | 48 |
| SBE Community Fund | phone | Clean | 0 | color-contrast (3, text over photo) | 44 |
| SBE Community Fund | desktop | Clean | 0 | color-contrast (10) | 45 |
| Empire Painting | phone | Clean | 0 | color-contrast (4, text over photo) | 50 |
| Empire Painting | desktop | Clean | 0 | color-contrast (11, text over photo) | 49 |
| Numa Financial | phone | Clean | 0 | color-contrast (6, text over photo) | 48 |
| Numa Financial | desktop | Clean | 0 | color-contrast (14, text over photo) | 47 |
| MobileHomes4Less | phone | Clean | 0 | color-contrast (20, text over photo) | 43 |
| MobileHomes4Less | desktop | Clean | 0 | color-contrast (20, text over photo) | 43 |
| Shasta Builds | phone | **Issues** | 2 | color-contrast (7) | 26 |
| Shasta Builds | desktop | **Issues** | 2 | color-contrast (7) | 26 |
| Taste of Redding | phone | Clean | 0 | color-contrast (7) | 41 |
| Taste of Redding | desktop | Clean | 0 | color-contrast (7) | 42 |

## Shasta Builds (phone)

- **Document should have one main landmark** (landmark-one-main, moderate, 1 element) https://dequeuniversity.com/rules/axe/4.10/landmark-one-main?application=playwright
  - `html`: Fix all of the following:   Document does not have a main landmark

- **All page content should be contained by landmarks** (region, moderate, 1 element) https://dequeuniversity.com/rules/axe/4.10/region?application=playwright
  - `#main-content`: Fix any of the following:   Some page content is not contained by landmarks

## Shasta Builds (desktop)

- **Document should have one main landmark** (landmark-one-main, moderate, 1 element) https://dequeuniversity.com/rules/axe/4.10/landmark-one-main?application=playwright
  - `html`: Fix all of the following:   Document does not have a main landmark

- **All page content should be contained by landmarks** (region, moderate, 1 element) https://dequeuniversity.com/rules/axe/4.10/region?application=playwright
  - `#main-content`: Fix any of the following:   Some page content is not contained by landmarks
