# Accessibility scan (axe-core), 2026-12-10

Read-only scan of each home page as a logged-out visitor, phone (Pixel 7) and desktop (1366 px), WCAG 2.0-2.2 A/AA plus axe best practices.

| Site | View | Result | Violations | Needs review | Passed rules |
|---|---|---|---|---|---|
| Empire Drywall | phone | Clean | 0 | color-contrast (8) | 48 |
| Empire Drywall | desktop | Clean | 0 | color-contrast (15) | 47 |
| The Trade School | phone | Clean | 0 | color-contrast (15, text over photo) | 43 |
| The Trade School | desktop | Clean | 0 | color-contrast (15, text over photo) | 44 |
| White Bear Construction | phone | Clean | 0 | color-contrast (6, text over photo) | 49 |
| White Bear Construction | desktop | Clean | 0 | color-contrast (13, text over photo) | 48 |
| SBE Community Fund | phone | Clean | 0 | color-contrast (3, text over photo) | 44 |
| SBE Community Fund | desktop | Clean | 0 | color-contrast (10) | 45 |
| Empire Painting | phone | Clean | 0 | color-contrast (4, text over photo) | 50 |
| Empire Painting | desktop | Clean | 0 | color-contrast (11, text over photo) | 49 |
| Numa Financial | phone | **Issues** | 1 | color-contrast (5, text over photo) | 48 |
| Numa Financial | desktop | Clean | 0 | color-contrast (9, text over photo) | 47 |
| MobileHomes4Less | phone | **Issues** | 9 | color-contrast (20, text over photo) | 31 |
| MobileHomes4Less | desktop | **Issues** | 10 | color-contrast (20, text over photo) | 36 |
| Shasta Builds | phone | **Issues** | 2 | color-contrast (7) | 26 |
| Shasta Builds | desktop | **Issues** | 2 | color-contrast (7) | 26 |
| Taste of Redding | phone | **Issues** | 3 | color-contrast (10, text over photo) | 40 |
| Taste of Redding | desktop | **Issues** | 3 | color-contrast (10, text over photo) | 42 |

## Numa Financial (phone)

- **Heading levels should only increase by one** (heading-order, moderate, 1 element) https://dequeuniversity.com/rules/axe/4.10/heading-order?application=playwright
  - `.et_pb_blurb_0 > .et_pb_blurb_content > .et_pb_blurb_container > h3`: Fix any of the following:   Heading order invalid

## MobileHomes4Less (phone)

- **Elements must meet minimum color contrast ratio thresholds** (color-contrast, serious, 12 elements) https://dequeuniversity.com/rules/axe/4.10/color-contrast?application=playwright
  - `.et_first_mobile_item > a[aria-current="page"][href$="mobilehomes4less.com/"]`: Fix any of the following:   Element has insufficient color contrast of 3.73 (foreground color: #ffffff, background color: #d76037, font size: 10.5pt (14px), font weight: bold). Expected contrast ratio of 4.5:1
  - `a[href="tel:5305281400"]`: Fix any of the following:   Element has insufficient color contrast of 2.47 (foreground color: #2ea3f2, background color: #f3f3f3, font size: 11.3pt (15px), font weight: normal). Expected contrast ratio of 4.5:1
  - `.et_pb_button_one`: Fix any of the following:   Element has insufficient color contrast of 1.84 (foreground color: #ffffff, background color: #f3b41b, font size: 15.0pt (20px), font weight: normal). Expected contrast ratio of 4.5:1
  - `.et_pb_text_13 > .et_pb_text_inner > h2`: Fix any of the following:   Element has insufficient color contrast of 1.84 (foreground color: #ffffff, background color: #f3b41b, font size: 30.0pt (40px), font weight: bold). Expected contrast ratio of 3:1
  - `.et_pb_text_13 > .et_pb_text_inner > h5`: Fix any of the following:   Element has insufficient color contrast of 1.84 (foreground color: #ffffff, background color: #f3b41b, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1

- **Heading levels should only increase by one** (heading-order, moderate, 8 elements) https://dequeuniversity.com/rules/axe/4.10/heading-order?application=playwright
  - `.et_pb_blurb_0 > .et_pb_blurb_content > .et_pb_blurb_container > h4`: Fix any of the following:   Heading order invalid
  - `.et_pb_text_12 > .et_pb_text_inner > h5`: Fix any of the following:   Heading order invalid
  - `.et_pb_text_13 > .et_pb_text_inner > h5`: Fix any of the following:   Heading order invalid
  - `.et_pb_text_14 > .et_pb_text_inner > h5`: Fix any of the following:   Heading order invalid
  - `.et_pb_text_15 > .et_pb_text_inner > h5`: Fix any of the following:   Heading order invalid

- **Document should have one main landmark** (landmark-one-main, moderate, 1 element) https://dequeuniversity.com/rules/axe/4.10/landmark-one-main?application=playwright
  - `html`: Fix all of the following:   Document does not have a main landmark

- **Links must be distinguishable without relying on color** (link-in-text-block, serious, 1 element) https://dequeuniversity.com/rules/axe/4.10/link-in-text-block?application=playwright
  - `a[href="tel:5305281400"]`: Fix any of the following:   The link has insufficient color contrast of 2.08:1 with the surrounding text. (Minimum contrast is 3:1, link text: #2ea3f2, surrounding text: #666666)   The link has no styling (such as underline) to distinguish it from the surrounding text

- **Links must have discernible text** (link-name, serious, 2 elements) https://dequeuniversity.com/rules/axe/4.10/link-name?application=playwright
  - `.et-pb-arrow-prev`: Fix all of the following:   Element is in tab order and does not have accessible text Fix any of the following:   Element does not have text that is visible to screen readers   aria-label attribute does not exist or is empty   aria-labelledby attribute does not exist, references elements that do not
  - `.et-pb-arrow-next`: Fix all of the following:   Element is in tab order and does not have accessible text Fix any of the following:   Element does not have text that is visible to screen readers   aria-label attribute does not exist or is empty   aria-labelledby attribute does not exist, references elements that do not

- **Zooming and scaling must not be disabled** (meta-viewport, critical, 1 element) https://dequeuniversity.com/rules/axe/4.10/meta-viewport?application=playwright
  - `meta[name="viewport"]`: Fix any of the following:   user-scalable on <meta> tag disables zooming on mobile devices

- **Page should contain a level-one heading** (page-has-heading-one, moderate, 1 element) https://dequeuniversity.com/rules/axe/4.10/page-has-heading-one?application=playwright
  - `html`: Fix all of the following:   Page must have a level-one heading

- **All page content should be contained by landmarks** (region, moderate, 10 elements) https://dequeuniversity.com/rules/axe/4.10/region?application=playwright
  - `.et_pb_column_0`: Fix any of the following:   Some page content is not contained by landmarks
  - `.dsm-typing`: Fix any of the following:   Some page content is not contained by landmarks
  - `.et_pb_slide_0`: Fix any of the following:   Some page content is not contained by landmarks
  - `.et-pb-controllers`: Fix any of the following:   Some page content is not contained by landmarks
  - `.et_pb_section_3`: Fix any of the following:   Some page content is not contained by landmarks

- **All touch targets must be 24px large, or leave sufficient space** (target-size, serious, 2 elements) https://dequeuniversity.com/rules/axe/4.10/target-size?application=playwright
  - `.et-pb-active-control`: Fix any of the following:   Target has insufficient size (7px by 7px, should be at least 24px by 24px)   Target has insufficient space to its closest neighbors. Safe clickable space has a diameter of 10px instead of at least 24px.
  - `.et-pb-controllers > a[href="#"]:nth-child(2)`: Fix any of the following:   Target has insufficient size (7px by 7px, should be at least 24px by 24px)   Target has insufficient space to its closest neighbors. Safe clickable space has a diameter of 10px instead of at least 24px.

## MobileHomes4Less (desktop)

- **Elements must meet minimum color contrast ratio thresholds** (color-contrast, serious, 11 elements) https://dequeuniversity.com/rules/axe/4.10/color-contrast?application=playwright
  - `a[href="tel:5305281400"]`: Fix any of the following:   Element has insufficient color contrast of 2.47 (foreground color: #2ea3f2, background color: #f3f3f3, font size: 11.3pt (15px), font weight: normal). Expected contrast ratio of 4.5:1
  - `.et_pb_button_one`: Fix any of the following:   Element has insufficient color contrast of 1.84 (foreground color: #ffffff, background color: #f3b41b, font size: 15.0pt (20px), font weight: normal). Expected contrast ratio of 4.5:1
  - `.et_pb_text_13 > .et_pb_text_inner > h2`: Fix any of the following:   Element has insufficient color contrast of 1.84 (foreground color: #ffffff, background color: #f3b41b, font size: 30.0pt (40px), font weight: bold). Expected contrast ratio of 3:1
  - `.et_pb_text_13 > .et_pb_text_inner > h5`: Fix any of the following:   Element has insufficient color contrast of 1.84 (foreground color: #ffffff, background color: #f3b41b, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1
  - `.et_pb_text_13 > .et_pb_text_inner > p > .expolorer_btn`: Fix any of the following:   Element has insufficient color contrast of 1.84 (foreground color: #ffffff, background color: #f3b41b, font size: 10.5pt (14px), font weight: normal). Expected contrast ratio of 4.5:1

- **Heading levels should only increase by one** (heading-order, moderate, 8 elements) https://dequeuniversity.com/rules/axe/4.10/heading-order?application=playwright
  - `.et_pb_blurb_0 > .et_pb_blurb_content > .et_pb_blurb_container > h4`: Fix any of the following:   Heading order invalid
  - `.et_pb_text_12 > .et_pb_text_inner > h5`: Fix any of the following:   Heading order invalid
  - `.et_pb_text_13 > .et_pb_text_inner > h5`: Fix any of the following:   Heading order invalid
  - `.et_pb_text_14 > .et_pb_text_inner > h5`: Fix any of the following:   Heading order invalid
  - `.et_pb_text_15 > .et_pb_text_inner > h5`: Fix any of the following:   Heading order invalid

- **Form elements should have a visible label** (label-title-only, serious, 1 element) https://dequeuniversity.com/rules/axe/4.10/label-title-only?application=playwright
  - `input`: Fix all of the following:   Only title used to generate label for form element

- **Document should have one main landmark** (landmark-one-main, moderate, 1 element) https://dequeuniversity.com/rules/axe/4.10/landmark-one-main?application=playwright
  - `html`: Fix all of the following:   Document does not have a main landmark

- **Links must be distinguishable without relying on color** (link-in-text-block, serious, 1 element) https://dequeuniversity.com/rules/axe/4.10/link-in-text-block?application=playwright
  - `a[href="tel:5305281400"]`: Fix any of the following:   The link has insufficient color contrast of 2.08:1 with the surrounding text. (Minimum contrast is 3:1, link text: #2ea3f2, surrounding text: #666666)   The link has no styling (such as underline) to distinguish it from the surrounding text

- **Links must have discernible text** (link-name, serious, 2 elements) https://dequeuniversity.com/rules/axe/4.10/link-name?application=playwright
  - `.et-pb-arrow-prev`: Fix all of the following:   Element is in tab order and does not have accessible text Fix any of the following:   Element does not have text that is visible to screen readers   aria-label attribute does not exist or is empty   aria-labelledby attribute does not exist, references elements that do not
  - `.et-pb-arrow-next`: Fix all of the following:   Element is in tab order and does not have accessible text Fix any of the following:   Element does not have text that is visible to screen readers   aria-label attribute does not exist or is empty   aria-labelledby attribute does not exist, references elements that do not

- **Zooming and scaling must not be disabled** (meta-viewport, critical, 1 element) https://dequeuniversity.com/rules/axe/4.10/meta-viewport?application=playwright
  - `meta[name="viewport"]`: Fix any of the following:   user-scalable on <meta> tag disables zooming on mobile devices

- **Page should contain a level-one heading** (page-has-heading-one, moderate, 1 element) https://dequeuniversity.com/rules/axe/4.10/page-has-heading-one?application=playwright
  - `html`: Fix all of the following:   Page must have a level-one heading

- **All page content should be contained by landmarks** (region, moderate, 10 elements) https://dequeuniversity.com/rules/axe/4.10/region?application=playwright
  - `.et_pb_column_0`: Fix any of the following:   Some page content is not contained by landmarks
  - `.dsm-typing`: Fix any of the following:   Some page content is not contained by landmarks
  - `.et_pb_slide_0`: Fix any of the following:   Some page content is not contained by landmarks
  - `.et-pb-controllers`: Fix any of the following:   Some page content is not contained by landmarks
  - `.et_pb_section_3`: Fix any of the following:   Some page content is not contained by landmarks

- **All touch targets must be 24px large, or leave sufficient space** (target-size, serious, 2 elements) https://dequeuniversity.com/rules/axe/4.10/target-size?application=playwright
  - `.et-pb-active-control`: Fix any of the following:   Target has insufficient size (7px by 7px, should be at least 24px by 24px)   Target has insufficient space to its closest neighbors. Safe clickable space has a diameter of 10px instead of at least 24px.
  - `.et-pb-controllers > a[href="#"]:nth-child(2)`: Fix any of the following:   Target has insufficient size (7px by 7px, should be at least 24px by 24px)   Target has insufficient space to its closest neighbors. Safe clickable space has a diameter of 10px instead of at least 24px.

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

## Taste of Redding (phone)

- **Elements must meet minimum color contrast ratio thresholds** (color-contrast, serious, 10 elements) https://dequeuniversity.com/rules/axe/4.10/color-contrast?application=playwright
  - `.vc_col-sm-3.wpb_column.vc_column_container:nth-child(1) > .vc_column-inner > .wpb_wrapper > .wpb_text_column > .wpb_wrapper > p > a > strong`: Fix any of the following:   Element has insufficient color contrast of 3.17 (foreground color: #1b98e0, background color: #ffffff, font size: 12.0pt (16px), font weight: bold). Expected contrast ratio of 4.5:1
  - `.vc_col-sm-3.wpb_column.vc_column_container:nth-child(2) > .vc_column-inner > .wpb_wrapper > .wpb_text_column > .wpb_wrapper > p > a > strong`: Fix any of the following:   Element has insufficient color contrast of 3.17 (foreground color: #1b98e0, background color: #ffffff, font size: 12.0pt (16px), font weight: bold). Expected contrast ratio of 4.5:1
  - `.vc_col-sm-3.wpb_column.vc_column_container:nth-child(3) > .vc_column-inner > .wpb_wrapper > .wpb_text_column > .wpb_wrapper > p > a > strong`: Fix any of the following:   Element has insufficient color contrast of 3.17 (foreground color: #1b98e0, background color: #ffffff, font size: 12.0pt (16px), font weight: bold). Expected contrast ratio of 4.5:1
  - `.vc_col-sm-3.wpb_column.vc_column_container:nth-child(4) > .vc_column-inner > .wpb_wrapper > .wpb_text_column > .wpb_wrapper > p > a > strong`: Fix any of the following:   Element has insufficient color contrast of 3.17 (foreground color: #1b98e0, background color: #ffffff, font size: 12.0pt (16px), font weight: bold). Expected contrast ratio of 4.5:1
  - `.us_custom_cda6f729 > a`: Fix any of the following:   Element has insufficient color contrast of 2.59 (foreground color: #1b98e0, background color: #e8e8e8, font size: 22.5pt (30px), font weight: normal). Expected contrast ratio of 3:1

- **Links must be distinguishable without relying on color** (link-in-text-block, serious, 3 elements) https://dequeuniversity.com/rules/axe/4.10/link-in-text-block?application=playwright
  - `a[href$="dignityhealth.org/"]`: Fix any of the following:   The link has insufficient color contrast of 2.01:1 with the surrounding text. (Minimum contrast is 3:1, link text: #666666, surrounding text: #999999)   The link has no styling (such as underline) to distinguish it from the surrounding text
  - `p > a:nth-child(2)`: Fix any of the following:   The link has insufficient color contrast of 2.01:1 with the surrounding text. (Minimum contrast is 3:1, link text: #666666, surrounding text: #999999)   The link has no styling (such as underline) to distinguish it from the surrounding text
  - `.privacy-policy-link`: Fix any of the following:   The link has insufficient color contrast of 1.8:1 with the surrounding text. (Minimum contrast is 3:1, link text: #1b98e0, surrounding text: #666666)   The link has no styling (such as underline) to distinguish it from the surrounding text

- **All page content should be contained by landmarks** (region, moderate, 1 element) https://dequeuniversity.com/rules/axe/4.10/region?application=playwright
  - `.l-cookie-message`: Fix any of the following:   Some page content is not contained by landmarks

## Taste of Redding (desktop)

- **Elements must meet minimum color contrast ratio thresholds** (color-contrast, serious, 12 elements) https://dequeuniversity.com/rules/axe/4.10/color-contrast?application=playwright
  - `.ush_btn_2 > .w-btn-label`: Fix any of the following:   Element has insufficient color contrast of 3.17 (foreground color: #ffffff, background color: #1b98e0, font size: 12.8pt (17px), font weight: bold). Expected contrast ratio of 4.5:1
  - `a[aria-current="page"] > .w-nav-title`: Fix any of the following:   Element has insufficient color contrast of 3.17 (foreground color: #1b98e0, background color: #ffffff, font size: 12.0pt (16px), font weight: normal). Expected contrast ratio of 4.5:1
  - `.vc_col-sm-3.wpb_column.vc_column_container:nth-child(1) > .vc_column-inner > .wpb_wrapper > .wpb_text_column > .wpb_wrapper > p > a > strong`: Fix any of the following:   Element has insufficient color contrast of 3.17 (foreground color: #1b98e0, background color: #ffffff, font size: 12.8pt (17px), font weight: bold). Expected contrast ratio of 4.5:1
  - `.vc_col-sm-3.wpb_column.vc_column_container:nth-child(2) > .vc_column-inner > .wpb_wrapper > .wpb_text_column > .wpb_wrapper > p > a > strong`: Fix any of the following:   Element has insufficient color contrast of 3.17 (foreground color: #1b98e0, background color: #ffffff, font size: 12.8pt (17px), font weight: bold). Expected contrast ratio of 4.5:1
  - `.vc_col-sm-3.wpb_column.vc_column_container:nth-child(3) > .vc_column-inner > .wpb_wrapper > .wpb_text_column > .wpb_wrapper > p > a > strong`: Fix any of the following:   Element has insufficient color contrast of 3.17 (foreground color: #1b98e0, background color: #ffffff, font size: 12.8pt (17px), font weight: bold). Expected contrast ratio of 4.5:1

- **Links must be distinguishable without relying on color** (link-in-text-block, serious, 3 elements) https://dequeuniversity.com/rules/axe/4.10/link-in-text-block?application=playwright
  - `a[href$="dignityhealth.org/"]`: Fix any of the following:   The link has insufficient color contrast of 2.01:1 with the surrounding text. (Minimum contrast is 3:1, link text: #666666, surrounding text: #999999)   The link has no styling (such as underline) to distinguish it from the surrounding text
  - `p > a:nth-child(2)`: Fix any of the following:   The link has insufficient color contrast of 2.01:1 with the surrounding text. (Minimum contrast is 3:1, link text: #666666, surrounding text: #999999)   The link has no styling (such as underline) to distinguish it from the surrounding text
  - `.privacy-policy-link`: Fix any of the following:   The link has insufficient color contrast of 1.8:1 with the surrounding text. (Minimum contrast is 3:1, link text: #1b98e0, surrounding text: #666666)   The link has no styling (such as underline) to distinguish it from the surrounding text

- **All page content should be contained by landmarks** (region, moderate, 1 element) https://dequeuniversity.com/rules/axe/4.10/region?application=playwright
  - `.l-cookie-message`: Fix any of the following:   Some page content is not contained by landmarks
