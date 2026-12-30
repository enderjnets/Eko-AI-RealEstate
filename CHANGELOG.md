# Changelog

## [0.147.2] — 2026-12-30

- Sales report: the lookup in Denver's registry may take up to 60 seconds (was 12). The first question about a neighbourhood often takes 15-18, and the owner then got the email without figures although the sales were there. The report is now prepared after the form has answered, so nobody waits for it on the page.
- The report email no longer writes a double period after the address.

## [0.147.1] — 2026-12-28

- Lead emails: the answer to a form now depends on what that form carried, not on a calculation saved in an earlier visit. An owner who had once used the calculator asked for recent sales and got the old rent-vs-buy numbers again; Clara also stayed silent on every later form from such a person.
- The rent-vs-buy email has an HTML half, laid out like the sales report. Same figures as the text half. The sales report's legal footer now sits in the same column as the rest.

## [0.147.0] — 2026-12-27

- Landing: with `intent=value` the consult section offers what the sales report sends, "What homes like yours actually sold for", instead of a value. With "Valuing" picked, the button, the line under it and the thank-you text say an email with recent sales is coming, or a note when there are not enough. "Selling", "Buying" and `/calculator` are unchanged.
- Instagram: the default comment DM (`IG_COMMENT_DM_TEXT`) offers the same.
- Deploy with the report switched on (`SOLD_REPORT_ORG_ID`, `SOLD_REPORT_AGENTS`): with it off, these texts promise an email that is never sent.

## [0.146.0] — 2026-12-26

- Valuation form: an address in Denver can be answered at once with an email of 2–3 similar recent sales, from the City and County of Denver's open data. No price opinion. A home outside Denver, or without enough similar sales, gets a short email with no figures. Off by default: `SOLD_REPORT_ORG_ID=0`; the names in the email come from `SOLD_REPORT_AGENTS`.
- Lead notices: with the report on, the agency hears about that lead when the homeowner answers, with the answer and the sales sent. The operator hears of every report sent, and of a plain "no thanks", which gets no automatic reply.

## [0.145.0] — 2026-12-25

- Valuation form: what you want comes first, then the address, then the email. "Valuing" now requires the address and the email only; first name, last name and phone are optional on `/`, `/fall` and `/calculator`. Before, the name was required and the address was labelled optional.
- New `/privacy` page, linked from the form and the home footer, describing what the site, the phone line and the Instagram DM keep.
- Instagram: "Comment HOME" is now read on the 100 most recent posts (`IG_MEDIA_LOOKBACK`, was 15), so the line also works on older reels that still get views.
- Content: a hook or caption that carries the writer's own instructions ("First line under 125 chars:", "CTA:") is a violation and cannot be published. Piece 200 went out with one on 8-dec.

## [0.144.1] — 2026-12-12

- Instagram: the comment DM now shows a short link (`https://www.denverhomestory.com/h/<piece>`) instead of the long tagged URL. The site's `/h/` redirect adds the same tags, so each lead still shows which video it came from.

## [0.144.0] — 2026-12-12

- Instagram: comment "HOME" on a post, get the valuation link by DM. Every minute (`IG_COMMENT_POLL_SECONDS`) the worker reads new comments on the @denverhomestory posts, among the 15 most recent (`IG_MEDIA_LOOKBACK`), whose caption says «Comment HOME», whatever the post's age; whoever writes HOME gets one private DM linking to the valuation page with UTMs. The 7-day reply window (`IG_REPLY_WINDOW_DAYS`) counts from the comment, not the post: an older HOME comment is recorded as expired and never answered. The DM must carry the organization's brokerage line from Settings (Colorado Rule 6.10), or nothing is sent and the operator is alerted. Limits: 60 per hour (`IG_COMMENT_DM_MAX_PER_HOUR`), one per person per post, no backlog from before activation; after three failed sends in a row, sending pauses for 30 minutes while comments keep being recorded as pending. Fifteen ticks in a row with a failed read alert the operator. Ticks are serialized per organization with a Postgres advisory lock. Off by default (`IG_COMMENT_DM_ENABLED=false`); it refuses to start if enabled without `IG_ACCESS_TOKEN` or `IG_USER_ID`.

## [0.143.60] — 2026-11-05

- Landing home: the opening of the film now carries the two ways out, "What's your home worth?" (`hero-open-value`, to the valuation form, attribution kept, `landing_variant=home-hero` when the URL has none) and the phone (`hero-open-call`), plus a dark scrim that fades with the caption so the text reads over the lit room, and the scroll hint on phones. Before, the only buttons sat at 79 % of four screens of scroll. Measured over 30 days: 40 of 89 human sessions landed on the home page.

## [0.143.59] — 2026-11-05

- Landing: every "what is your home worth" button (`start-sell-value`, `legend(s)-sell-value`, `legends-header-sell`, `legends-quiet-sell`, `legends-yours`) points at `/?intent=value#consult` (`VALUE_HREF`, attribution carried as before). With `intent=value` the consult section reads "What's your home worth today?" and the form starts on the Valuing chip, which shows the existing address line. "Talk" links keep the plain `/#consult`. Measured over the 30 days before: 89 human sessions, the one visitor who pressed a sell button landed under "Your search, our shortlist" with no chip picked and left in ten seconds; 0 leads. Event names unchanged.

## [0.143.58] — 2026-11-02

- Landing: `/legends` v2, approved by the owner from the design canvas after a look at series pages (The Pudding, 99% Invisible, Retro Report) and real-estate brands that publish (The Agency, Sotheby's). Every legend numbered in the series (`legendNumber`, the order of `LEGENDS`) with its distinct sources and archive photographs counted from the data (`legendStats`); series totals under the title (`seriesStats`: 20 · 162 · 56 today); Sloan's Lake featured as most watched (`LEGEND_FEATURED`); a filter by place (`LEGEND_AREA`: downtown 8, mountains 6, off limits 4, parks and lakes 2; places only, Fair Housing test on the labels); newest first; on a phone a compact list (page ~2,970 px against ~15,900). The sell offer moves to a quiet line on top, a "No. 21 · Your address" card after five legends and the full Start-here band after the list (`StartActions variant="band"`); event names unchanged, new ones `legends-quiet-sell`, `legends-yours`, `legends-header-sell`, `legends-filter-*`. Archives named as text (each cited at least once). Header with the site nav and a "What's my home worth?" button from 768 px.

## [0.143.57] — 2026-11-02

- Landing: `/ig` and `/instagram` land on `/legends` (were `/fall`, the autumn guide that expired on 1-nov; `bioLinks.test.ts` had been red since that date by design). Measured that day in Instagram's own insights: 1,613 profile visits in 30 days, 16 link taps; followers 87% aged 35+, 41% in Denver, Lakewood, Arvada, Centennial and Federal Heights. The expiry test becomes a guard that the bio never points at `/fall` again.
- Landing: `/legends` opens with the Start-here block (sell, buy, talk) above the list, with the URL's attribution carried into the calculator and the consult form (`landing_variant=legends` when the URL has none). The block is now one component, `StartActions`, shared with every legend page.
- Landing copy: selling comes first on `/start`, the legend pages and the index (`01 · Sell`, `02 · Buy`), titled "What is your home worth today?" / "¿Cuánto vale hoy tu casa?". Event names (`data-track`) are unchanged.
- Tests: the "every public page offers the number" check follows landing components down any number of levels, since the phone now lives in `StartActions`.

## [0.143.56] — 2026-10-31

- Publishing: `CONTENT_SLOT_TIKTOK` default `17:30,19:30` (was `08:30,17:30`), in `config.py`, `docker-compose.yml` and `.env.example`. Evidence (`content_publications`, 26 days): since 16-oct 12 of 13 TikTok posts at 08:30 failed with "TikTok flagged this post as potential spam", 4 of 5 at 17:30 went out; pieces 133→145 and 132→147 are the same video failing at 08:30 and publishing at 17:30. YouTube and Instagram slots unchanged.
- Publishing: `fit_tiktok_text` cuts a caption to TikTok's 2,200 characters (piece 142, 19-oct: `InvalidInputError`), dropping `Sources:`, `Photos:`, `Music:` lines first and never a line with the brokerage or AI disclosure.
- Ops: `backend/scripts/publicar_pieza.py` — upload + caption + publish date + submit (+ approve with `--approved-by`, the owner's written words) through the same HTTP routes as the console, with a one-hour session token minted in the container. Refuses a file whose sha256 differs from the copy the owner watched, a caption without the brokerage line or the AI disclosure, and a past date.

## [0.143.55] — 2026-10-31

- Landing: `/clocktower`, the spoken path of the new Daniels & Fisher Tower video (the first one opened and closed by Clara, the AI host), lands on its own legend page (`LEGEND_PAGES`) with the same `utm_campaign=legends` tags. Facts checked against two sources each (Denver Public Library, Historic Denver, NPS NRIS 69000040, Wikipedia, Basilica di San Marco); the height (325 vs 330+ ft) and the completion year (1911 vs 1912) disagree between sources and are given as such. Photos: public domain and CC BY 2.0 only.

## [0.143.54] — 2026-10-29

- Landing: `/mountfalcon`, the spoken path of the new Mount Falcon video, lands on its own legend page (`LEGEND_PAGES`) with the same `utm_campaign=legends` tags. Facts checked against two sources each: Walker sold Cosmopolitan to Hearst in 1905 (Morrison History, Wikipedia); Red Rocks bought from 1905, the Garden of the Titans opened May 31, 1906, Denver bought the park in 1927 (Red Rocks' own history, Wikipedia); the summer home for the presidents, J. B. Benedict, the Yule marble cornerstone shown in Denver in October 1911, Taft's remark, Wilson's trip announced for August 15, 1914, put off until October and October passed, ten cents per schoolchild (Francis Russell, American Heritage, 1973). The cornerstone's laying date conflicts (a plaque says July 4, 1914; American Heritage says it was still unlaid that October); the page gives both. The 1918 fire: lightning per most accounts, a "more sinister" cause per Morrison History's walking tour, attributed. Sale price of Cosmopolitan left out (reported as $400,000 and $1,000,000). Photographs: Walker c.1890 and a 2009 panorama of the ruins (public domain), the ruins by Nicolas Raymond (CC BY 2.0); the cornerstone's only Commons photo is CC BY-SA and is not used. Hero is a frame of our own 3D model.

## [0.143.53] — 2026-10-28

- Landing copy: the phone on `/start` and on the home page rings Clara (VAPI), who never said she was an AI unless asked, while the copy promised "a real person" (`start.talk.phoneBody`), "no assistant screening you" and "the same two people answer" (`landing.reach.*`) and "call and you'll get a person" (`landing.form.thanksBody`). Found on Ender's test call of 28-oct (lead 1282). Each now names Clara as an AI assistant and Natalia or Robbie as the people who call back, in English and Spanish. `phoneIsClara.test.ts` fails on the old wording and checks both languages. Clara's own greeting is a VAPI setting, outside this repo, and changes separately with the owner's yes.

## [0.143.52] — 2026-10-28

- Landing: `/sloanslake`, `/dia` and `/lookout` land on their own legend pages (`LEGEND_PAGES`) with the same `utm_campaign=legends` tags. They are the three most-watched videos (Sloan's Lake about 13,800 views on TikTok, the airport 4,200, Lookout Mountain 1,500) and the only ones with no page; their captions pointed at the bare domain, which TikTok does not make clickable. Text taken from the published narration (transcribed from the files on the server, since the production folders were lost with the scratchpad) and checked again today: Sloan's Lake Park Foundation, Denver7 quoting the Rocky Mountain News, David Forsyth on CPR (Roger on loan from the Central Park Zoo and still at the park in 1892); Colorado Encyclopedia, Wikipedia and the Denver Public Library for the airport and Luis Jiménez's *Mustang* (cost given both ways: "more than $6 billion" with expansions, $4.8 billion at opening); the Buffalo Bill Museum and Grave, the Denver Public Library, the Center of the West and Cody Yellowstone for Lookout Mountain (the 1948 reward is given to a Cody post by two sources and a Cheyenne post by the Center of the West; the page says so). Dates instead of the video's "five months" at the mortuary, since the library says six. No Commons photo of the sculpture survives (the file "Blue Mustang (26291493293)" is a Ford Mustang at an Ohio car show), so the airport page has one Highsmith photograph and a frame of our 3D model. Nothing about a neighbourhood; the Denver Public Library's Sloan's Lake page is not cited because its URL carries the word the Fair Housing test bans.

## [0.143.51] — 2026-10-20

- Landing: `/build`, the spoken path at the end of the exploded-house video ("Home, in six pieces"), lands on `/start` with the same video tags (`utm_source=video`, `utm_medium=spoken`, `utm_campaign=legends`, `utm_content=build`). It is not a legend page, so it is not in `LEGEND_PAGES`; a test pins its destination and tags and checks that `app/build` does not exist (the redirect would hide it).

## [0.143.50] — 2026-10-17

- Landing: `/brownpalace`, the fifteenth spoken legend path, lands on its own page (`/legends/brownpalace`, listed in `LEGEND_PAGES`) with the same `utm_campaign=legends` tags. `lib/legends.ts` gains the third video in the shorter format: the tunnel under Tremont Place between The Brown Palace (open since August 12, 1892) and the Navarre (built 1880; the Brinker Collegiate Institute, the Richelieu from 1889). The Navarre's 1977 National Register nomination describes a sealed rail passageway from the hotel to its steam heating plant, for coal; the "unseen passage" in the same form has no evidence, and Thomas J. Noel (SAH Archipedia) calls it a utility tunnel too tiny for hotel guests; the hotel's own history pages never mention the Navarre. The tunnel the Denver Post reported on December 15, 1957 went to the hotel's new addition (Denver Public Library index; Historic Hotels of America). Nothing about ghosts or the form's "ladies of the evening". Photographs: William Henry Jackson c.1898 and Carol M. Highsmith 2016 (Library of Congress, public domain); a frame of our own 3D model as the hero.

## [0.143.49] — 2026-10-16

- Publisher: a PUBLISHED piece is sent to the platforms it never reached, within `_COMPLETE_LOOKBACK` (7 days). A piece closes as PUBLISHED once every platform it goes to has answered, and nothing selected it again — so when its platforms grew after the close, the missing ones were lost for good. Piece 136 (the ski legend), 15-oct-2026: `CONTENT_GENERATED_PLATFORMS=instagram` dropped its YouTube and TikTok rows, waiting on full queues, and closed it on Instagram alone; the setting was emptied within the hour and those two never came back. `publish_approved` now also selects a PUBLISHED piece that went out somewhere in the last week and has a platform with no row (or a PENDING one); `publish_piece(completing=True)` passes it through the gate (`ensure_publishable(completing=True)` re-checks the text) and posts only those platforms. The piece stays PUBLISHED — `test_published_is_terminal` is untouched — and `_close_piece` now leaves any piece that is not PUBLISHING alone. Not sent again: a FAILED row (a verdict), a piece whose window has closed, a platform the setting does not send the piece to, anything older than a week (a channel connected later must not pull a backlog onto it). `generated_platforms()`'s docstring corrected: uploaded legends are GENERATED too, which is why the setting was reverted.

## [0.143.48] — 2026-10-16

- Landing: `/cheyenne`, the fourteenth spoken legend path, lands on its own page (`/legends/cheyenne`, listed in `LEGEND_PAGES`) with the same `utm_campaign=legends` tags. `lib/legends.ts` gains the second video in the shorter format, the first with interior animations: Cheyenne Mountain, about 70 miles south of Denver (USGS GNIS), excavation from May 18, 1961 and NORAD's combat operations center from April 20, 1966 (NORAD Office of History), built to withstand a multimegaton-yield-weapon strike (GAO-07-803R) yet "would probably not survive a direct hit" (U.S. Space Command booklet), 15 steel buildings on more than 1,300 springs (U.S. Space Force 2016), main blast doors of 20 to 25 tons by Air Force figures and closed and opened weekly in 2012 (USAF), alternate command center since May 12, 2008 (USNORTHCOM) and a Space Force Station since July 26, 2021. The interior animations are labelled as illustrations. Photographs: U.S. Air Force and National Archives (public domain); a frame of our own 3D model as the hero.

## [0.143.47] — 2026-10-16

- Landing: `/adx`, the thirteenth spoken legend path, lands on its own page (`/legends/adx`, listed in `LEGEND_PAGES`) with the same `utm_campaign=legends` tags. `lib/legends.ts` gains the first video in the shorter format: the federal supermax about 96 miles south of Denver, decoded against the record — the most restrictive prison in the federal system and the Bureau of Prisons' only supermax (10th Circuit 2012; DOJ 2016), about 23 hours a day in the most restrictive units (GAO 2013) with 5 to 10.5 hours a week minimum outside the cell (DOJ), the 5-by-38-inch window and 75–87 sq ft cells, no escape found on record, Range 13 (DOJ OIG 2017; 10th Circuit 2014), in use since November 1994 and 404 people on 15-oct-2026 (BOP). No names of people held there and nothing about the town. Photographs: Federal Bureau of Prisons (public domain); a frame of our own 3D model as the hero.

## [0.143.46] — 2026-10-16

- Landing: `/hotels`, the twelfth spoken legend path, lands on its own page (`/legends/hotels`, listed in `LEGEND_PAGES`) with the same `utm_campaign=legends` tags. `lib/legends.ts` gains the hotels video: is there a five-star hotel in Denver? Forbes Travel Guide's 2026 Star Awards list none (Colorado's two: The Little Nell, Aspen; The Broadmoor, Colorado Springs) and two Denver Four-Star hotels, the Four Seasons (2010, in a 45-story tower) and the Ritz-Carlton (2008); AAA gives both its Five Diamonds (2010, 2014); the 2026 MICHELIN Guide gives One Key to the Four Seasons, the Clayton, The Crawford and Populus (Studio Gang, 2024); The Oxford (1891) and The Brown Palace (1892, Frank E. Edbrooke), where Sun Yat-sen read of the overthrow of the Qing dynasty in room 321 in October 1911 (National Register documentation). No prices, no claim about Populus's carbon accounting. Photographs: public domain and CC BY; a frame of our own 3D model as the hero.

## [0.143.45] — 2026-10-15

- Publishing: three settings, each defaulting to today's behaviour. `CONTENT_SCHEDULE_HORIZON_DAYS` (unchanged default 10; this install sets 4): with two slots a day per channel, ten days ahead filled Buffer's ten scheduled posts and a legend approved for the day (piece 136) waited on YouTube and TikTok behind posts eight and nine days out. `CONTENT_GENERATED_PLATFORMS` (default empty = everywhere; this install sets `instagram`): generated pieces go only to the listed platforms, uploaded (`RECORDED`) pieces still go everywhere; the selection no longer picks a generated piece for a platform it does not go to, a generated piece whose YouTube or TikTok row a full queue had left `PENDING` is released and closes on what it went out on (`release_platforms_not_owed`), and a post Buffer already holds is left alone and keeps the piece in `PUBLISHING` so its media stays served. Validated at startup. `CONTENT_YOUTUBE_CATEGORY_ID` (default 26 Howto & Style; this install sets 19 Travel & Events). Tests: `test_generated_pieces_stay_off_youtube_and_tiktok.py`.

## [0.143.44] — 2026-10-15

- Landing: `/arsenal`, the eleventh spoken legend path, lands on its own page (`/legends/arsenal`, listed in `LEGEND_PAGES`) with the same `utm_campaign=legends` tags. `lib/legends.ts` gains the Rocky Mountain Arsenal video: the legend that a hole the Army drilled made Denver shake, against the record. A 12,045-foot disposal well completed for the U.S. Army in 1961; injection from March 8, 1962; the first quake on April 24, 1962; more than 1,500 recorded through August 1967 (USGS Circular 631, Hsieh & Bredehoeft 1981); David Evans's correlation in November 1965; injection stopped on February 20, 1966, after about 165 million gallons; the three largest quakes in 1967, more than a year later, explained by the USGS as the pressure front still spreading (Healy et al. 1968); the National Research Council's "earliest ... documented example" (2013) and the Rangely experiment (Raleigh et al. 1976); the well sealed in 1985 and the 15,000-acre refuge with bison since 2007 (U.S. Army, USFWS). Nothing about present-day conditions of the site or the area around it. Photographs: U.S. Army/HAER, USGS and USFWS (public domain), Linda Broeren/USFWS (CC BY 2.0); a frame of our own 3D block diagram as the hero.

## [0.143.43] — 2026-10-15

- Landing: `/abasin`, the tenth spoken legend path (and `/a-basin`, the same redirect for a viewer who types the hyphen the video's "slash A-Basin" suggests), lands on its own page (`/legends/abasin`, listed in `LEGEND_PAGES`) with the same `utm_campaign=legends` tags. `lib/legends.ts` gains the ski video: the legend that Arapahoe Basin is the highest ski area in North America (NBC News, 2007: "A-Basin claims the highest skiable terrain in North America") against the record. A-Basin's own website now says "some of the highest terrain in North America"; the 13,050 feet it advertises are above the lifts, which its 2025 master plan puts at 12,470 feet and USGS elevation data reads at 12,465 to 12,479; the highest chairlift in North America is Breckenridge's Imperial Express (12,840 feet, the same figure USGS gives for its top station); Loveland's Lift 9 (12,700 feet, 1998-99) was billed as the highest before it; Silverton Mountain calls itself the highest for a 13,487-foot peak. Photographs: Adam Ginsburg (public domain), Charles E. Grover for the U.S. Forest Service, 1961 (National Archives, public domain), vxla (CC BY 2.0); a frame of our own 3D model as the hero.

## [0.143.42] — 2026-10-14

- Landing: `/gateway`, the ninth spoken legend path and the first outside Denver, lands on its own page (`/legends/gateway`, listed in `LEGEND_PAGES`) with the same `utm_campaign=legends` tags. `lib/legends.ts` gains Highway 141 and Unaweep Canyon: the reel's legend that "the best road on the planet" is about 130 miles, state-maintained and only goes to one hotel, against the record. The Unaweep-Tabeguache byway (Highways 141 and 145) runs 130 miles measured along the highways, 133 as BLM and CDOT publish it, from Whitewater through Gateway, Naturita and Norwood to Placerville; Gateway Canyons Resort, opened in 2005 by Discovery Channel founder John Hendricks, was listed for $279 million in 2019 and the sale was never completed (The Daily Sentinel, 2025; owner of record Western Sky Investments LLC, Mesa County Assessor); CDOT estimates about 580 vehicles a day through the canyon. Then the canyon itself: two creeks flowing out of opposite ends from the Unaweep Divide, A. C. Peale's line from the 1875 Hayden Survey, and the two published explanations (Aslan et al. 2014; Soreghan et al. 2007). Two to four sources per line; three photographs (Jeffrey Beall, CC BY 4.0, Wikimedia Commons; W. T. Lee 1925, USGS, public domain); a frame of our own 3D model as the hero.

## [0.143.41] — 2026-10-14

- Landing: `/contact` names the brokerage in the served HTML. `brokerageLines(t)` (`lib/landing.ts`) is now the one derivation of "who is advertising" (brand · advisors · role · brokerage; address · licensed · Equal Housing, the licence claims only when a brokerage is configured, nothing at all when nothing is), used by the landing's footer and by a new footer on `/contact` rendered after the `Suspense` boundary, like the call line, so it is in the static page. Measured before: the served `/contact` text was 96 characters and named Engel & Völkers only in its `<title>` (Rule 6.10 D.1 asks for the brokerage on every page of the broker's own site).

## [0.143.40] — 2026-10-13

- SEO and AI assistants. `lib/structuredData.ts` + `components/landing/JsonLd.tsx`: JSON-LD built only from `LANDING` and `LEGENDS` (nothing typed twice, unset values left out): a `RealEstateAgent` (brand, brokerage as `parentOrganization`, the printed office address parsed or omitted, phone, `sameAs` profiles) and a `WebSite` on the home; an `Article` per legend page whose `citation` lists every printed source once, plus its `BreadcrumbList`; a `CollectionPage` for `/legends`. No dates (none are recorded). `og:image` for the home and `/calculator` (the hero still). `/llms.txt` derived like the sitemap. `/start` (noindex) out of the sitemap. http on the brand domain → 308 to https, keyed on Cloudflare's `cf-visitor` (no header, no redirect: cannot loop), and `Strict-Transport-Security: max-age=31536000` (no includeSubDomains, no preload). `LEGENDS_INDEXED` is the one switch the legend pages' `robots`, the sitemap and `/llms.txt` all read, and it is ON (owner's yes, 13-oct-2026): the eight legend pages and `/legends` are indexable, in the sitemap and in `/llms.txt`. Measured before: no JSON-LD anywhere, `http://www.` answered 200, `/start` listed while noindex.

## [0.143.39] — 2026-10-13

- Landing: `/mint`, the eighth spoken legend path, lands on its own page (`/legends/mint`, listed in `LEGEND_PAGES`) with the same `utm_campaign=legends` tags. `lib/legends.ts` gains the Denver Mint: rusticated Colorado granite modeled on the Palazzo Medici Riccardi, opened 1904; created in 1862 to coin gold, it only assayed until February 1906; the legend that a quarter of the nation's gold is in Denver (tour stories of 2005 and 2014, the second quoting the Mint's press office, and the Michelin Guide) against the record: a third by the Mint's count in 1934, and 43.9 of 261.5 million fine troy ounces (about one in six) in the Treasury's monthly gold report, unchanged in every report read back to May 2005. Two or three sources per line; three photographs (Alinari, CC0; Detroit Publishing and a stereograph, public domain, Library of Congress) cropped to the picture; a frame of our own 3D model as the hero.

## [0.143.38] — 2026-10-13

- Landing: `/legends`, an index of every legend page (`app/legends/page.tsx`, `components/landing/LegendsIndex.tsx`): photograph, place, title and dek per legend, in `LEGENDS` order. Asked for on 13-oct-2026: the home linked none of the seven pages, so they existed only for whoever typed the address a video ends on. The home now links the index from the desktop nav, the phone menu and, as a `GUIDES` row (`legends`, English only like the pages), the guides section and the footer; each legend page links back ("All the legends" above the eyebrow, "More Denver, decoded" in the footer). The index keeps the legend pages' rule: `robots: index:false`, canonical `/legends`, not in the sitemap. `legends.test.ts` checks the index iterates `LEGENDS`, the two home lists and the guide row, the link back, and the index's noindex.

## [0.143.37] — 2026-10-12

- Landing: `/redrocks`, the seventh spoken legend path, lands on its own page (`/legends/redrocks`, listed in `LEGEND_PAGES`) with the same `utm_campaign=legends` tags. `lib/legends.ts` gains Red Rocks: the amphitheatre between Ship Rock and Creation Rock, in a park Denver bought by 1928; built by the Civilian Conservation Corps from 1936 to Burnham Hoyt's design, opened in June 1941; the legend that the Beatles couldn't sell it out (26 August 1964) against the record: about 7,000 tickets at $6.60 for about 9,000 seats, the press blaming the location, an Associated Press caption of nearly 10,000, fans over the rocks, and every crowd figure an estimate; Kansas City, an extra date, also well below capacity. Two sources per line. Photos: U.S. Army Air Corps aerials of April 1938 and June 1941 (National Archives) cropped to the print, and a Tichnor Bros. postcard of c. 1941 cropped to the picture (the archive's handwritten number left out), all public domain. The hero is a frame of our own 3D model. `bioLinks.test.ts` and `legends.test.ts` list the new path.

## [0.143.36] — 2026-10-12

- Landing: `/confluencepark`, the sixth spoken legend path, lands on its own page (`/legends/confluencepark`, listed in `LEGEND_PAGES`) with the same `utm_campaign=legends` tags. `lib/legends.ts` gains Confluence Park: where Cherry Creek meets the South Platte, Cheyenne and Arapaho land under the 1851 treaty; St. Charles on the east bank and Auraria across the creek in 1858; the legend of the barrel of whiskey against the record (Nichols warned "next time, a rope", then a deal and shares in the Denver City company); Uncle Dick Wootton's barrels at Christmas 1858; the April 1860 merger celebrated by moonlight on the Larimer Street bridge; the park after the 1965 flood. Two sources per line, three photographs (two public domain, one CC BY 2.0). `LEGEND_MODEL_NOTE` now names the DRCOG Regional Data Catalog (CC BY 3.0) beside OpenStreetMap, because this flyover's buildings come from DRCOG roofprints.

## [0.143.35] — 2026-10-12

- Landing: `/georgetownloop`, the fifth spoken legend path, lands on its own page (`/legends/georgetownloop`, listed in `LEGEND_PAGES`) with the same `utm_campaign=legends` tags. `lib/legends.ts` gains the Georgetown Loop: two miles and about six hundred feet between Georgetown and Silver Plume, a six percent grade if laid straight, curled into about four and a half miles; the Devil's Gate High Bridge, 95 ft over Clear Creek, where the track crosses over itself; the Georgetown, Breckenridge and Leadville, built for silver ore and Leadville, against the legend that it was built as a scenic ride (one written instance found, so the page states the record, not how widely the legend runs); torn up by 1939, spared by Interstate 70, rebuilt in 1984. Two sources per line. Photos: W. H. Jackson / Detroit Photographic Co. (Beinecke, Yale) and a 1904 Detroit Photographic postcard (NYPL), public domain, the postcard cropped to its printed picture so the sender's handwriting is not published; Don O'Brien 2002, CC BY 2.0. The hero is a frame of our own 3D model. `bioLinks.test.ts` and `legends.test.ts` list the new path (red before the route existed).

## [0.143.34] — 2026-10-12

- Landing: `/unionstation`, the fourth spoken legend path, lands on its own page (`/legends/unionstation`, listed in `LEGEND_PAGES`) with the same `utm_campaign=legends` tags. `lib/legends.ts` gains the Union Station legend: the 1881 wings, the 1894 fire, the 1914 hall, the 1906 Welcome/Mizpah Arch and the "Howdy, partner" story against the record (Hebrew, Genesis), the arch's removal in the early 1930s (sources say 1931 or 1933), the 1950s signs; two sources per line. Photos: Library of Congress 1908 and Highsmith 2016, Detroit Publishing via NYPL, all public domain; the hero is a frame of our own 3D model. `bioLinks.test.ts` and `legends.test.ts` list the new path (red before the route existed).

## [0.143.33] — 2026-10-11

- Landing: `/legends/<slug>`, one page per 3D legend (`lib/legends.ts`: Colfax, Cheesman Park, the Molly Brown House), rendered by `components/landing/Legend.tsx`. Asked for on 11-oct-2026: opening `/mollybrown` on his phone, the owner saw what a viewer sees — a story about Molly Brown, then "Buy / Sell / Talk now" — and said the video invites to something else. Each page continues the video: the legend, what the records say with a linked source for every line (checked against two sources when the video was scripted, or attributed in the text when one), public-domain or CC BY photographs credited with their licence, links to the published video, and then the three doors `/start` offers, with the same attribution (`landing_variant` = `legend-<slug>`; the visit keeps its `utm_*`, so the count per video carries on). `/legends` joins `PUBLIC_PATHS` and is filtered out of the sitemap; every page declares `robots: index:false` for now. `legend(slug)` in `next.config.js` sends a slug to its page when it is listed in `LEGEND_PAGES`; the owner chose to switch all three in this release (11-oct-2026), so `/colfax`, `/cheesman` and `/mollybrown` now land on `/legends/<slug>` with the same tags, and `bioLinks.test.ts` asserts it. `legends.test.ts` checks a page per spoken path, a source per fact, licences and files, Fair Housing words (no neighbourhood, no "haunted"), the tags on the redirect, the sitemap with a brand domain set, and the noindex; `callLine.test.ts` now knows the route file.

## [0.143.32] — 2026-10-11

- Landing: `/mollybrown`, the third `legend(slug)` path, redirects (307) to `/start?utm_source=video&utm_medium=spoken&utm_campaign=legends&utm_content=mollybrown`. The 3D Molly Brown House video (planned for Halloween week, after Cheesman Park on 29-oct) ends by saying "Denver Home Story dot com, slash Molly Brown" and shows the address for its last seconds, so the one-word spelling is the one on screen. Added to `LEGENDS` in `bioLinks.test.ts`.

## [0.143.31] — 2026-10-11

- Content: `PUT /api/v1/content/{id}/publish-date` (`{"publish_date": "YYYY-MM-DD" | null}`) sets `publish_window_start` from the console, and the card shows and edits it. The publisher has honoured the column since September (`_from_when` starts the slot search there, the horizon filter holds the piece until the day is within `CONTENT_SCHEDULE_HORIZON_DAYS`, `realign_windows` moves a queued post outside it), but only the writer set it: Cheesman Park (piece 124), cut for Halloween, was approved on 11-oct-2026 and queued for 18:30 that day. Its own route rather than a field on PATCH, because a date is not content: it never revokes the approval, and it is allowed on PUBLISHING pieces (PATCH answers 409), where `realign_windows` moves the posts Buffer still holds for an earlier day; sent posts stay sent. Refused: PUBLISHED (409), no usable agency timezone (409), a day already gone, more than 365 days out (`next_free_slot` stops at 370), a day past `publish_window_end` (422, naming the close). Re-saving the current date is a no-op even if it has passed; a changed date clears `window_alerted_at` so the window alert fires for the new one. `PieceOut` carries `publish_window_start` / `publish_window_end`; an approved piece waiting for its date says so instead of "getting its slot in the next few minutes". The model comment that said the publisher ignores the column is corrected.

## [0.143.30] — 2026-10-11

- Landing: `/cheesman`, the second `legend(slug)` path, redirects (307) to `/start?utm_source=video&utm_medium=spoken&utm_campaign=legends&utm_content=cheesman`. The 3D Cheesman Park video (planned for Halloween week) ends by saying the address, as the Colfax one (piece 123, published 11-oct-2026) does; one slug per video keeps the two measurable apart inside the `legends` campaign. Added to `LEGENDS` in `bioLinks.test.ts`, which checks its tags, that it hides no `app/` page and that no short path is claimed twice.

## [0.143.29] — 2026-10-10

- Landing: `/colfax` redirects (307) to `/start?utm_source=video&utm_medium=spoken&utm_campaign=legends&utm_content=colfax`, through a `legend(slug)` helper beside `fall(band)` in `next.config.js`. The funnel audit of 10-oct-2026 found the 3D pieces carrying all the growth (DIA: 3,270 views on Instagram, 970 on YouTube; Buffalo Bill: 1,615 on Instagram) and no visit at all to `/start`, where each of their captions points, from 21-sep to 10-oct. The caption link is the long tagged one: untappable and untypeable on Instagram, in a Shorts description whose links have not been clickable since August 2023 (checked on the DIA video, link present), and TikTok gives no bio link below 1,000 followers. The only Instagram arrivals the site has had came from the typed `/fall/1`-`/fall/4` paths. The Colfax video will end by saying the address; the landing page is the one the caption already names, so a visit can only be credited to the typed path. `utm_source=video` is counted as `other` by `source_of`, as `partner` is. `bioLinks.test.ts` checks the tags and that a legend path never hides an `app/` page (Next applies redirects before routing).

## [0.143.28] — 2026-10-10

- Content: `buffer_publisher.recover_resent_failures`, on the daily Buffer tick, asks Buffer about FAILED publications from the last 21 days that Buffer still holds (an `external_id`, not marked deleted), six per read, and writes only when the answer is `sent`: PUBLISHED, `published_at` from `sentAt`, `external_url`, error cleared. Anything else leaves the row as it was, and a piece's own status is not touched. Buffalo Bill (piece 115) failed on YouTube on 8-oct-2026 ("Buffer has lost authorization to post on your behalf"); the owner fixes such posts inside Buffer, and `reconcile_scheduled` only ever asked about SCHEDULED rows, so the console would have shown the platform failed for ever and its views would never be counted.

## [0.143.27] — 2026-10-10

- Content: three craft rules adapted from instagram-agent-skill (MIT, commit d03c56b; notice in `docs/third_party/instagram-agent-skill.md`), chosen by the owner after an audit of the pack. (1) Hook formulas: `content_craft.HOOK_FORMULAS`, 13 shapes (12 reworded from the pack's 26 plus the Decoded series' own "legend, then truth"); `generate_draft` passes the rotation index and `_ask` sends the formula for the series as one user message, with "never invent a number, a date, a quote or a personal experience to fill it". Formulas built on a first-person cost, a statistic, a deadline or an audience chosen by who they are were left out: the narrator is synthetic and Fair Housing applies. (2) Caption preview: `_SYSTEM` asks for a first sentence under 125 characters and `_all_violations` reports a `caption` finding when the first sentence of the first line is longer — the 3D Sloan's Lake caption (piece 119, 10-oct-2026) opened with 210, so the feed never showed the elephant. (3) Machine-written phrasing: a curated list (no "leverage", "unlock", "landscape", nothing our own CTA lines say) reported as `ai-phrase` per field. Both findings run through `stored_violations` too, so an uploaded clip is held to them on Submit; the publish gate is unchanged (Fair Housing only), so an already approved piece is not stopped. `_feedback` tells the one rewrite what each finding means instead of calling it housing-advertising language.

## [0.143.26] — 2026-10-07

- Content: Upload clip can declare a clip made with AI. A "Made with AI" box next to "Finished video" sends `kind=generated` to `/api/v1/content/upload`, which has accepted it since the autumn pieces but was never sent by the console, so every upload went in RECORDED. On 7-oct-2026 the 3D DIA video (USGS lidar model + MiniMax voice) went in that way three times (pieces 109-111): RECORDED tells TikTok and YouTube the material is not synthetic, and without "Finished video" lane A queued a second render over the finished film (job 61). All three were withdrawn. A GENERATED upload has `media_path` and no `scenes`, so neither lane A (RECORDED only) nor lane B (needs `scenes`, no `media_path`) claims it: it is published as uploaded.

## [0.143.25] — 2026-10-04

- Content: render duration ceilings follow the new DHS voice. Ender chose MiniMax `English_Upbeat_Woman` at speed 1.0 (BitTrader 2.14.166) over `English_CalmWoman` at 1.3, after a blind tasting and the DIA prototype. Measured on four real DHS scripts (pieces 97, 99, 101, 103): 2.43-2.91 words a second, against 2.9-3.9 before, so 65-80 words plus the sign-off last 25-36 s. Ender preferred slightly longer videos to shorter scripts: word ranges are unchanged and `duration_max` goes from 32 to 38 for the short lines (87 narrated words at 2.3) and from 35 to 40 for conversion (90 at 2.3), so a take inside the measured spread is not refused after its narration and pictures are paid for.

## [0.143.24] — 2026-10-03

- Publishing: Buffer refusing the access token is an operator alert, not a log line. From 26-sep to 3-oct 2026 every Buffer call answered 401 "Access token is not valid"; the only trace was a WARNING every 15 minutes. Posts already queued inside Buffer kept publishing, so the accounts looked alive until the queue ran dry on 29-sep, while eight approved pieces were never sent. `_graphql` now reports each answer to `app/services/buffer_watch.py` (a 401 starts a streak, any accepted answer ends it; a 429 is the quota brake's business and changes nothing). The monitor loop's tick reports `refused` once the streak has outlived one publish pass (`REFUSED_FOR`, 15 min), through `send_operator_alert` (email + Telegram), with the mechanics of `render_watch`: a state change is reported, `alerted_state` advances only when the alert was accepted, `MAX_ALERTS_PER_DAY` per row. While still refused, the alert repeats every 24 h; recovery is reported too. The alert body carries the fix: a new key in Buffer, set on the VPS with `~/bin/dhs-buffer-token.sh` (reads it from stdin).

## [0.143.23] — 2026-10-01

- Landing: "The two of us" (`TwoOfUs`) shows the profile Natalia approved by email on 30-sep ("I really liked the profile"), word for word: `landing.two.team`, `landing.two.natalia`, `landing.two.robbie`, in English and Spanish. They replace `landing.two.p1`/`p2` ("fewer clients than a team our size could", "in the car most weeks"), which were ours, not theirs. "Serving Denver Metro with a head office in Aspen" is the brokerage's one office (533 E. Hopkins Ave #101), as the footer already says. Natalia answers for both advisors.

## [0.143.22] — 2026-09-30

- Content: every shot of a Capitol video (`denver_decoded_0`) is a real photo. Piece 97, rendered with the Capitol photos on shots 0/2/4/6, came back with two drawn shots of a Capitol that is not Denver's — a grey dome at 3–5 s, though the prompt said "no building dome in frame", and a dome with a blank white disc at 16–18 s. Ender chose real photos there too. `place_photos.assign` keeps the first/last/spread placement and, for a topic in `_EVERY_SHOT`, fills each remaining shot with the least shown photo that neither neighbour shows (7 shots: C8 C3 C9 C8 C3 C9 C15). The same four photos are shown, so the credit line is unchanged; the disclosure becomes "Narrated with a synthetic voice. The photos are real." Red Rocks and Larimer keep their drawn shots. A Capitol piece whose caption still has the mixed disclosure (97) gets no photos until that line is replaced, as before.
- Content: the governor story (`denver_decoded_1`, piece 98) opens on the real Larimer Street. Its brief says "Show Larimer Street downtown", and on 30-sep its opening shot, captioned "Larimer Street, Denver", was a drawn street with a spire out of New York. Ender chose the approved Larimer Square photo L2 (thirdsphoto, CC BY 4.0) for it. `photos_for_topic` now adds the photos a topic borrows (`_BORROWED`); with one photo, `assign` puts it on shot 0 and the rest stay drawn. 98 gets it once its caption carries the disclosure and the credit.
- Render worker: the readable-digits gate no longer reads the approved real photos. Piece 100 was refused twice on 30-sep, the second time for "000" that tesseract read off Ender's approved Larimer Square photo L2 — strings of light bulbs; there is no number in it. `finish.apply` hands `verify.reject_readable_digits` the photo files the shots were given, and a frame whose central area matches one of them (grey 48x56 thumbnails, correlation ≥ `PHOTO_MATCH` 0.5, allowing for the engine's centred push-in up to 1.4x) is not read. Measured on 100's render: photo seconds 0.59–0.999, drawn seconds ≤ 0.37. Replayed on that render on the ROG: with its four photos, nothing found; without them, still "000". Drawn shots are read exactly as before.

## [0.143.21] — 2026-09-30

- Landing: the language claim is now the truth. The hero said "In English or Spanish" (`landing.hero.body`, `landing.hero.bodyBranded`, both languages) and the form's reassurance line said "· Se habla español" (`landing.form.reassure`, both languages). From Natalia's own profile (25-sep): she speaks English, Russian and German. The hero now says "In English, Russian or German" / "En inglés, ruso o alemán", and the reassurance line has no language at all until Robbie says which ones he speaks.

## [0.143.20] — 2026-09-30

- Content: real photos of the place in Denver Decoded videos. `app/services/place_photos.py` holds the twelve Wikimedia Commons photos Ender approved on 30-sep (Red Rocks R3 R9 R7 R5, the Capitol C8 C15 C9 C3, Larimer Square L2 L10 L7 L4 — public domain, CC0 or CC BY only; no CC BY-SA, whose share-alike could reach the whole video), each with its Commons original URL and SHA-1. No image file is in the repository. `assign(scene_count, photos)` puts the first on shot 0, the second on the last shot and the rest spread between; the same answer drives three things: the render input (`JobInput.photos`: scene, id, url, sha1), the caption disclosure ("The photos of Red Rocks are real; the other images are AI-generated." instead of "Images are AI-generated.") and a credit line ("Photos: Carol M. Highsmith (public domain), Maarten Heerlien (CC BY 2.0), via Wikimedia Commons (cropped)."). Both caption lines are written in `_with_cta`, so the Fair Housing gate reads them, and a correction replaces the old lines rather than adding to them. The render input names the photos only when the piece's caption already carries both lines: a piece written before them (97, 100, 103) rendered again as it is stays drawn, because a CC BY photo without its credit breaks the licence and "Images are AI-generated" over a real photo is false; it gets its photos when it is rewritten. The topic of a piece comes from `content_growth.growth_topic_for` (split out of `brief_for`), now filtered by the piece's org because the render queue asks without RLS.
- Render worker: `worker/place_photos.py` fetches each original once into `RENDER_PHOTO_CACHE` (default `~/eko-render/places`), refuses a file whose SHA-1 is not the approved one, and makes a 1080x1920 JPEG — a portrait photo cropped to fill, a landscape one squared from its centre over a blurred copy of itself (the engine crops every picture to 9:16 from its centre, which would have cut a 3:2 photo to a third of its width). Commons answered a burst of downloads with 429 at the tenth file on 30-sep, so downloads are spaced and retried and the cache is seeded ahead of the first render. A photo that cannot be had leaves its shot drawn and never stops the video. Needs BitTrader 2.14.158, which honours `image` per scene and never fills a DHS shot with stock footage.

## [0.143.19] — 2026-09-30

- Corrections: a `visual` rejection is no longer always a `rebuild`. `verify(piece, "visual", reason)` returns `{"render_fault": bool}`. A render fault (black frame, red box, "NONE", frozen, pixelated…) is still rebuilt with the same shots; a complaint about what the pictures show is a `rewrite` of the shot list, with the verified brief (0.143.18) and a new instruction that the shots must show the place the brief names, as it really looks. Found on 29/30-sep: Ender's rejections of 97 ("buildings should look like the real ones") and 100 ("the Larimer flags are missing") were rebuilt from the same prompts and came back the same; 103 ("Red Rocks never appears") would have gone the same way.

## [0.143.18] — 2026-09-28

- Corrections: a rejected growth or market piece is rewritten against the verified brief it was first written from (`content_growth.brief_for`), passed to `_ask_correction` — and through both of its internal retries — as a message before the rejected draft, with "where the draft and the brief disagree, the brief is right". New Decoded/Weekend pieces record their topic in `source` (`{"kind": "growth_topic", "series", "index"}`, the index not the text, so a corrected brief reaches old pieces); Decoded written before this get their topic back by the same count the writer used (measured on prod: 97, 98, 100 → 0, 1, 2 = Capitol, governor, Larimer Square). Market pieces get their DMAR brief from the stored report. Found on 28-sep: the sweep corrected 97 and 98 from the rejected draft alone and changed facts ("visited only twice, in 1875 and 1883" → "a handful of times"; the engraved 15th step → "a small stone circle"). The console only shows `source` when it carries a `url`, so the new record is invisible there.

## [0.143.17] — 2026-09-28

- Denver, Decoded: "Which one would you choose? Comment below." is removed from the line's closing rotation. It belonged to the old "A or B?" taste questions that 0.143.14 replaced with one verified fact per video, and on 28-sep both pending Decoded pieces (97, 98) ended on it with nothing to choose between. The rotation is now "Follow for more Denver, decoded." / "Share this Denver find.".

## [0.143.16] — 2026-09-27

- Content writer: objects that are nothing but writing (calendar, ticket, plaque, parchment, inscription, engraved/engraving) are refused in a shot even when the prompt says "blank", and so is any shot that asks for the words themselves ("a stone reading ONE MILE…", "a sign that says…", "inscribed with 1892"). The rewrite is told to show the place instead of "say it is blank". Found on 27-sep: Decoded 97 and 98 were refused at render by the digit gate, and their frames showed a calendar ending on the 39th, a ticket reading "TRAINN HTATE · 2010W.17.8573", plaques reading "CORRTION" and "TOURT OR CHAN", and "ONE MILE SEA LEVEL" for the Capitol carving — all from prompts that said blank, or asked for the lettering. The render gate (`worker/verify.py`) is unchanged: it was right. Measured over the 314 stored prompts: the new rule refuses exactly those six shots and nothing the old rule let through elsewhere. `_SYSTEM` (EN/ES) says it before the check reads it.

## [0.143.15] — 2026-09-26

- Home page: the form offers a shortlist, not a meeting. "Fifteen minutes, no pitch / Book the consult" becomes "Your search, our shortlist": a buyer gets homes that fit, with why each one made the list; a seller gets what the home is worth today. The button and the thank-you follow the chip (Buying → "Send me homes that fit"; Selling/Valuing → "Tell me what it's worth"; none → "Send"). An optional line under the chip (area, budget, bedrooms / the address) rides in the same message, so the classifier reads it from the first message. The home page takes 42 of 55 real entries in 14 days; /calculator already made this offer and is unchanged.

## [0.143.14] — 2026-09-25

- Denver, Decoded: the six "A or B?" taste questions are replaced by twelve verified Denver facts approved by Ender (the mile-high marks at the Capitol, the governor Denver is named after, Larimer Square, the city's bison, Red Rocks geology, the 16th Street rattlesnake paving, the diagonal downtown grid, Coors Field's purple row, Union Station, the 1864 flood, the Mint's Florentine model, the 300-days-of-sunshine myth). Each brief carries only its sourced facts and forbids adding any. Each new Decoded takes the next topic, counted since the list went in, so none repeats before all twelve ran — the same mountains-or-brick idea came back twice (88, 95). Research and sources in `docs/content/denver-decoded-topics.md`.

## [0.143.13] — 2026-09-25

- Window alert: it names only what someone can act on. A generated piece still waiting for its render is not "unapproved" — it stays unstamped and is announced when the video arrives or the render fails (the 19:37 alert named piece 95 before its render had started). Each line now says what the piece needs: ready to approve, the video failed (with the reason), a stuck draft (with the finding), or rejected. Withdrawn pieces are never announced. The text no longer says approval order decides the day: `publish_window_start` does.
- Content writer: every picture of a home asks for no house number. A readable number sank two paid renders (88, 95) and slipped into a third (92). The render gate still refuses digits.

## [0.143.12] — 2026-09-25

- Content writer: a picture prompt that EXCLUDES people ("empty sidewalks, no people", "without pedestrians") no longer holds the draft for "people". Five drafts were blocked by it (76, 82, 86, 91, 93 — every scene of 93). The exclusion is removed from the prompt where every draft and rewrite is parsed, so neither the filter nor the image model reads it; "no people or text" keeps "no text". A prompt that asks for people is untouched and still held.

## [0.143.11] — 2026-09-25

- Conversion line: 60–80 words (was 45–65) and a render floor of 18 s (was 20). Piece 92, 56 words, came out at 19.2 s and 18.5 s on the MiniMax-only voice and was refused twice after being paid for. Same measured spread as the short lines (2.9–3.9 narrated words a second): 70–90 narrated words last 18–31 s, inside 18–35.

## [0.143.10] — 2026-09-24

- Content corrections: a rejection about what the video says ("no le encuentro sentido a lo que dice", "no se entiende", "the script is confusing") is now a rewrite, decided by the word rules without asking the model. Piece 88's first rejection had been read as `audio` and rebuilt with the same words. And a `visual` or `audio` rejection of a piece that was already rebuilt once asks for new words instead of a third render of the same ones, as `no_cta` already did. An explicit voice complaint ("la voz no se entiende") is still `audio`.

## [0.143.9] — 2026-09-24

- Denver, Decoded / Weekend / Market: the short lines go from 25–35 words and 8–18 s to 65–80 words, 6–8 scenes, aimed at 20–30 s (the render refuses outside 18–32). Ender rejected piece 88 (11 s) because at that length it never says what it is about. Calibrated on the DHS voice alone: 2.9–3.9 narrated words a second across the four renders of piece 88. The Decoded writer rule now asks the reveal to be explained, not "brief". Conversion is unchanged. Spec updated in the same change.

## [0.143.8] — 2026-09-24

- Landing hero: when a browser refuses `play()` (Opera on a Galaxy Fold, reported 24-sep; any in-app browser that blocks media), the scroll engine now follows the scroll by seeking instead of sitting on frame 0 while the captions move. It also switches when `play()` resolves but, with frames buffered (`readyState >= 3`), the playhead does not move for 800 ms. Measured with `play()` stubbed to reject, local build: Chromium and WebKit went from `currentTime` 0 at every position to 0 → 21.5 s down and back up; unblocked Chromium desktop/Android and WebKit iPhone never enter the seek mode. Listed as the engine's third deliberate departure from deploy-v6.

## [0.143.7] — 2026-09-24

- Landing copy: "One file" → "One team" (hero "who we are" and the how-we-work card), "un expediente" → "un equipo" in Spanish. Case-file jargon that an outside reviewer read as nothing. The i18n keys keep their `oneFile` name. A test pins the four strings.

## [0.143.6] — 2026-09-24

- `POST /api/v1/content/upload` takes `finished=true`, and Upload clip has a "Finished video" box that sends it. It stamps `rendered_at` on the new piece, which is the one thing lane A's sweep (`render_pending`: RECORDED, with media, `rendered_at IS NULL`) waits on — so an already-edited video is not given a second mark top-right, the domain and brokerage burned over its own end card, captions transcribed from its music, and a second music bed. The piece stays RECORDED: `kind` is what tells TikTok and YouTube a video is synthetic, and a finished screen demo is not. Unticked, nothing changes. Tests: the client sends the flag only when asked; the route stamps `rendered_at` only then.

## [0.143.5] — 2026-09-23

- The landing hero plays a 9:16 film on portrait screens (`<source media="(max-aspect-ratio: 4/5)">`, `casa-hero-vertical.mp4`, 1080×1920, 21.5 s, 14.2 MB) and swaps in its own poster on mount, since `poster` has no media attribute. On an upright phone the 16:9 film showed a quarter of its width, blown up — external feedback, "adjust aspect for iPhone". Same flight and same source photo as the 16:9, made with `kling-v3` pro (`kling-v1-6` is retired); provenance and the open photo-rights note in `docs/hero-video-procedencia.md`. Checked in WebKit and Chromium: the iPhone viewport loads the vertical file, a 1440×900 one the wide file. Tests pin both sources, their order, the query and the files.

## [0.143.4] — 2026-09-23

- Favicon. Until now neither hostname had one: `/favicon.ico` answered 404 and no page carried `<link rel="icon">`. `public/` gains `favicon.ico` (16, 32 and 48, each rendered at its own size rather than downscaled), `icon.svg` and a 180 px opaque `apple-touch-icon.png`, all Denver Home Story's own mountains-and-sun mark redrawn as vector from the logo PNG; the tab icons crop the mark tighter so the sun survives 16 px, and the home-screen icon keeps it whole. Declared once in the root layout, so the panel hostname shows it too — it works for the same brand. A test checks the three files (sizes, no fonts or scripts in the SVG, no alpha on the iPhone icon) and the declaration.

## [0.143.3] — 2026-09-23

- The content console labels the BitTrader engine's render stage ("bittrader") in both languages instead of printing `content.stage.bittrader` for the whole render, and says the step reports no progress until it ends — it sits at 5% for ~10 min by design. An unknown stage (the ROG worker deploys on its own schedule) falls back to the generic "still being made" line. A new test reads every stage the worker reports and requires both labels, which the literal-key parity test cannot see.

## [0.143.2] — 2026-09-23

- Denver, Decoded, Denver Weekend and Market, No Hype accept a finished duration of 8–18 s instead of 12–18 s. Measured across 36 production renders, the narrator speaks 2.4–4.2 words a second (about 3.5 since the engine changed), so 25–35 script words plus the spoken social line last 8–14 s; the first Decoded (piece 87) was refused at 11 s. More words cannot fix it: the rate varies more than a 12–18 s window allows. Spec updated.

## [0.143.1] — 2026-09-23

- The daily pass for posts deleted in Buffer asks again until a batch names no deletion. Buffer nulls the whole batch and names ONE missing post per answer, so the first pass of 0.143.0 in production recorded 1 of the 6 posts deleted that day. Bounded by the number of rows; the test fakes Buffer's real one-error shape instead of an answer listing every deletion.

## [0.143.0] — 2026-09-23

- The content writer now reserves the first free day in the calendar instead of the day after the last occupied one, so the new lines fit between the autumn pieces kept in October instead of starting on 27-oct.
- A day counts as taken for the writer exactly when it does for the publisher: a slot held, something already published that day, or an unslotted active piece that owns it. A post deleted in Buffer's interface no longer blocks its day.
- Buffer is asked once a day, and five minutes after boot, about future queued posts; a post deleted there is recorded as such long before its hour. Only NOT_FOUND writes anything.
- The YouTube and Buffer metrics passes run five minutes after boot instead of a full interval later, so a deploy no longer pushes the next reading a whole interval away.
- A Thursday skipped for lack of a current DMAR report moves to the next free day, not to a day that is already taken.
- New **Withdraw** action in the content queue: takes a piece off the calendar for good. Unlike Reject it writes no rejection, so the correction sweep never rewrites or re-renders it, and it works on a queued piece as long as none of its posts has reached Buffer (a 409 names the platforms otherwise). Reject still refuses a queued piece.

## [0.142.12] — 2026-09-22

- Add the approved seven-day DHS content mix while preserving every existing Buffer item and starting new editorial dates after the current queue.
- Give conversion, Denver Decoded, Denver Weekend and sourced market pieces separate writing, CTA, render and publication contracts.
- Show each piece's line, objective, editorial date and verified source in the approval queue, and group factual platform counters by line over a 21-day window.
- Keep Ask Denver Home Story disabled until Natalia or Robbie supply recorded answers.

## [0.142.11] — 2026-09-21

- Draw each opening, URL and brokerage line through a separate FFmpeg text file so multiline breaks no longer appear as empty-square glyphs.
- Keep the 0.142.10 safe-area wrapping while removing newline characters from every file handed to `drawtext`.

## [0.142.10] — 2026-09-21

- Wrap opening, calculator address and brokerage identification inside the vertical safe area, measured against the production font.
- Display `www.denverhomestory.com/calculator` on two centered lines instead of clipping the domain and legal line off the frame.

## [0.142.9] — 2026-09-21

- Fall back to the branded DHS end card when Chromium times out while capturing the live calculator, and remove any partial screenshot before finishing.
- Add a regression test for the production-style timeout found by the first end-to-end QA render.

## [0.142.8] — 2026-09-21

- Constrain generated shorts to 45–65 model-written words and seven to nine distinct Denver visual beats; calculated videos use eight deterministic scenes tied to the calculator inputs.
- Send the ROG worker an explicit opening and CTA contract, including the exact seeded calculator URL for calculated pieces.
- Finish BitTrader output with DHS opening and final-card branding, then reject videos outside 20–35 seconds, over 75 spoken words, with repeated prompts, missing calculator seeds or readable three-digit image text.
- Preserve the human approval gate and leave all scheduled and published Buffer items unchanged.

## [0.142.7] — 2026-09-21

- Protect Journal pages and photographs with private review credentials; remove public navigation links and keep search indexing disabled.
- Serve photographs outside the public directory with authorization checked again at the media route; deny missing credentials and shared caching.
- Keep private review visits out of landing analytics.

## [0.142.6] - 2026-09-21

### Fixed
- Journal photo hover now animates without scrolling; skyline, fact and counter motion match the latest design handoff.
- Carousel labels, photo reset, editorial spacing and footer grouping restored. Click/keyboard selection stays stable, reduced-motion preferences are respected, and pending animation work is cancelled on cleanup.
- Existing contact capture, attribution, publication permission gates and original photographs remain intact. Both services report 0.142.6.

## [0.142.5] - 2026-09-20

### Fixed
- Explicit QA and automated first-touch leads are excluded from commercial Leads, Inbox, Today and digest queues. Direct lead detail remains available for diagnosis; no records are deleted.
- New-inquiry notices for those leads stop before email, owner copy, Telegram or daily-budget accounting. Existing Analytics exclusions and real-lead behavior are unchanged.
- Backend and frontend both report 0.142.5.

## [0.142.4] - 2026-09-20

### Fixed
- **`APP_VERSION` del backend vuelve a coincidir con el frontend.** Llevaba en
  `0.140.0` desde mi release de 0.141.0 (`9d4289a`, esta mañana): **nueve
  commits en rojo en `main`**, incluido el de otra sesión, y solo lo vio el CI
  del backend que nadie miró. `backend/tests/test_version_is_one_number.py`
  existía y estaba haciendo su trabajo.

### Added
- **La misma guarda, ahora también en la suite del frontend**
  (`lib/__tests__/versionParity.test.ts`). No es duplicación por descuido: una
  entrega de solo frontend se verifica corriendo la suite del frontend, y esa
  noche la corrí **cinco veces en verde** mientras los dos números divergían.
  La guarda estaba en el lado que nadie ejecuta cuando no toca ese lado. Vista
  en rojo reproduciendo exactamente el error.
- Comprueba además que la versión tenga entrada en `CHANGELOG.md` **y** en el
  historial de `version.ts`, que es el que lee el modal del panel.

### Nota de despliegue
- Esto arregla el repositorio, **no la producción**: `/api/v1/health` seguirá
  informando `0.140.0` hasta que se reconstruya el contenedor del backend. Eso
  no se hace a la ligera ni a mitad de una prueba del circuito — es decisión de
  Ender, aparte.


### Fixed
- **Las 48 fotografías del artículo subían reducidas.** `journal-photos.sh` las
  encogía al copiarlas: la principal de cada casa a **1600 px** y las otras
  tres a **800**. Ya no. Se copian **tal cual**.

  El ahorro estaba medido en el sitio equivocado. Medido en el bueno, sobre la
  página servida a 1827 px: la principal se pinta a **1129 CSS px**, que en
  retina son **2258 px reales**; con 1600 le faltan **658**. **Doce de las
  quince** fotos que carga el artículo salían blandas.

  Segunda razón, independiente de cómo se vea: son de **ocho corredurías
  ajenas**. Cada transformación es una obra derivada más sobre material que ya
  llega con la marca de agua recortada.

- El paquete de diseño **no las trae todas a 2000 px** — 25 sí, 8 a 1800, 4 a
  1600, 4 a 1280, 3 a 1440, y `fallcreek-0.jpg` a **800**. Copiar tal cual
  sirve exactamente lo que nos dieron: ni mejor ni peor.

### Kept
- El **skyline** sigue recodificado a 2240 px (707 KB en vez de 2,0 MB). Es del
  cliente, va **versionado** en un repositorio público y 2240 le sobra para lo
  que se pinta. Ahí el límite que manda es el del repositorio.

### Tests
- Tres nuevos; dos vistos **en rojo** antes de darlos por buenos: si alguien
  vuelve a meter un `resampleWidth` sobre las 48, la suite se cae.

## [0.142.3] — 2026-09-20

### Fixed
- Show the rent-versus-buy calculator and advisor contact at the top of the Instagram bio destination, preserving the autumn guide and incoming campaign attribution.

## [0.142.2] - 2026-09-20

### Changed
- **El botón «Journal» de la portada lleva al ARTÍCULO, no al índice.** Los
  tres enlaces (navegación, menú del móvil y pie) apuntan a
  `ENTRY_HREF` — `lib/journal/publication.ts`.

  El paquete de diseño manda el botón al índice (README §2). Va al artículo por
  decisión de Ender: pulsaba «Journal», caía en una página con **una** tarjeta
  y lo leía como «la primera versión del Journal»; el artículo quedaba un clic
  más allá, detrás de «Read the piece →». Con una sola pieza publicada ese
  paso intermedio no enseña nada nuevo. **Con una segunda pieza esto vuelve al
  índice**, y `ENTRY_HREF` es el único sitio que hay que tocar.

- El índice **no queda huérfano** y un test lo vigila: la cabecera y el pie de
  The Journal siguen en `/blog`, y la miga de pan del artículo también.

### Notes
- `ENTRY_HREF` vive en `publication.ts` y **no** importa `SLUG`: `Landing.tsx`
  es un componente de cliente, así que importar `twelveHouses.ts` metería sus
  1.120 líneas de datos en el paquete de la portada. Un test comprueba que la
  cadena y `SLUG` no se separen — visto en rojo antes de darlo por bueno.

## [0.142.1] - 2026-09-20

Fidelidad con el paquete de diseño. Las dos salieron de comparar el **texto
renderizado** de las páginas servidas contra el prototipo servido al lado, no
de leer el código — por eso no las vio ninguna revisión.

### Fixed
- **Faltaba un párrafo entero en `/blog`.** En el diseño, «What lands here
  next.» es un `h2` **y** un párrafo, dos columnas de la misma rejilla
  (`repeat(auto-fit,minmax(280px,1fr))`). Solo estaba el `h2`. El extractor no
  lo cogía, así que el módulo generado no lo tenía: el arreglo va en
  `scripts/journal-content.py` (`INDEX.nextDek`), no en la página.
- **La frase bajo «Fifteen minutes, no pitch.» es la del diseño.** Hay **una**
  y vale para las dos páginas. Había **dos distintas, escritas por mí**, una en
  cada página, sin anotarlo en ningún sitio. Ahora sale de `PAGE.talkDek`.

### Removed
- El enlace «Rather ask us something directly? Start here» del índice. Me lo
  inventé para colgar el `data-track` y quedaba suelto bajo «Latest», donde el
  diseño no pone nada. La medición viaja ahora dentro de la última frase del
  propio diseño: «…tell us on the call».

### Tests
- Cuatro nuevos, los dos principales **vistos en rojo antes de darlos por
  buenos**: si el diseño cambia y «tell us on the call» desaparece, el enlace se
  renderizaría **vacío** y `track.test.ts` seguiría verde porque el `href`
  literal sigue en el fuente. Ese es el que lo ve.
- El artículo ya era fiel y se comprobó midiendo: **93,6%** de las líneas
  coinciden con `Blog-Twelve-Houses-v2.dc.html`, y las diferencias son las
  decisiones registradas (correduría desde configuración, `ConsultForm`
  compartido, `CallLine`, sin logo de E&V).

## [0.142.0] - 2026-09-20

### Changed
- **La puerta de publicación de The Journal se parte en dos.** Era una sola
  constante, `PUBLISHED`, y eso obligaba a elegir entre no enseñar la sección a
  nadie o entregársela al rastreador. Son dos decisiones con dos costes
  distintos:
  - `LINKED` → los tres enlaces de la portada (`Landing.tsx`: navegación, menú
    del móvil, pie). **Reversible**: se apaga y en un despliegue no queda
    rastro. Hoy queda **abierta**, a petición de Ender.
  - `INDEXED` → `robots: index/follow` en las dos páginas y el filtro de
    `app/sitemap.ts`. **No reversible**: lo que el rastreador cachea se queda.
    Sigue **cerrada**.
- `lib/journal/DERECHOS.md` registra el estado de las dos puertas. **Ninguna de
  las doce filas cambió**: siguen en «pendiente», que es la verdad.

### Tests
- `journal.test.ts`: el bloque de la puerta pasa a `INDEXED` y se añade la
  guarda de que las dos constantes no se vuelvan a fundir en una — el sitemap
  tiene que leer `JOURNAL_INDEXED` y la portada `JOURNAL_LINKED`, nunca al
  revés. Con `LINKED` abierto se comprueba además que `/blog` siga en
  `PUBLIC_PATHS`: un enlace visible hacia un 308 es peor que no tener enlace.
- Las dos guardas se vieron **en rojo antes de darlas por buenas**: con
  `INDEXED = true` el test nombra las doce corredurías pendientes, y apuntando
  el sitemap a `LINKED` fallan dos.

## [0.141.0] - 2026-09-20

### Added
- **The Journal**: `/blog` (índice) y `/blog/twelve-houses-worth-the-detour`
  (la primera pieza). Las dos son componentes de servidor y se prerenderizan
  estáticas; el movimiento vive en `components/journal/{Strip,ArticleMotion}`.
- `lib/journal/twelveHouses.ts` — **generado**, no transcrito. El texto sale del
  prototipo de diseño y el generador comprueba que cada cadena vuelve a aparecer
  en el HTML de origen antes de emitir nada. Doce fichas, doce paneles, seis
  descartadas, 1.108 líneas.
- `lib/journal/publication.ts` — la puerta. Con `PUBLISHED = false` las dos
  páginas declaran `robots: index:false`, la portada no las enlaza y el sitemap
  las excluye. Con `true`, `journal.test.ts` exige que las doce corredurías
  tengan `permission: "granted"`.
- Paleta `jr-*` en `tailwind.config.ts`, 16 tokens. Prefijo propio y no reúso de
  `ln-*` porque seis de los dieciséis son **casi** iguales y no iguales:
  `ln-muted #8A8172` contra faint `#8A8272` es un dígito.
- `scripts/journal-photos.sh` y `lib/journal/DERECHOS.md`.
- `lib/__tests__/journal.test.ts` (21 casos) y tres casos nuevos en
  `publicMetadata.test.ts`.
- Suelo táctil de 44 px en los ocho enlaces del armazón del Journal. Medido a
  390 px antes del arreglo: «Home» y «Journal» de la cabecera daban **17 px de
  alto** —la altura de la letra— mientras el wordmark y la píldora ya daban 44.
  El handoff lo pide explícitamente y en un teléfono es un enlace que se falla
  al tocarlo. Lo vigila un test que se comprobó en rojo antes de darlo por
  bueno.

### Changed
- `PUBLIC_PATHS` incluye `/blog`. Medido antes del cambio:
  `curl -sI https://www.denverhomestory.com/blog` devolvía
  `308 → https://inmo-demo.ekoaiautomation.com/blog`, porque la lista blanca del
  middleware no lo conocía. `isPublicPath` casa sub-rutas, así que la misma
  entrada abre el artículo.
- `app/sitemap.ts` filtra `/blog` mientras la puerta esté cerrada: listar una
  ruta e indicarle al rastreador que no la indexe son órdenes opuestas.
- La portada gana enlace a The Journal en navegación, menú móvil y pie — los
  tres tras la puerta, con `hrefLang="en"`.
- Regla de scroll oculto en `globals.css` para `[data-strip]`, sin el ámbito
  `.eko-landing`: el Journal no lleva esa clase.

### Notes
- 🔴 **Ninguna de las doce casas es nuestra.** Son de ocho corredurías ajenas.
  La política del MLS de REcolorado prohíbe expresamente usar la foto del
  listing de otro Subscriber sin permiso escrito del titular del copyright, y la
  Regla 6.10.F.1.a de Colorado exige ese permiso para difundir su anuncio. No
  existe todavía: las doce filas de `DERECHOS.md` están en «pendiente».
- 🔴 **Las 48 fotografías no se versionan.** Este repositorio es público. Además,
  a las copias entregadas se les recortó el 11% inferior para quitar la marca de
  agua de copyright — medido en los píxeles: 2000×1188 donde un 3:2 daría 1333.
  Cuando llegue el permiso hay que pedir **los originales sin recortar**; el
  encuadre lo hace el CSS, como ya hace `/fall`.
- El formulario es `ConsultForm`, el compartido. Los campos *What are you trying
  to do?* y *Where?* del diseño no se añaden aquí: tocan `/`, `/contact` y
  `/fall`.
- Inglés solo, como `/fall`. `/blog/es` es otra entrega.
- Medido en navegador: panel activo 260 px a 375, 318 a 768 y 420 a 1024, los
  tres exactos según la fórmula del handoff; sin desborde horizontal en ninguno;
  las 36 miniaturas dentro del viewport; la del medio se desplaza −13,51 px
  mientras las de fuera van a +13,51. Con `prefers-reduced-motion`, 96 de 96
  hijos de ficha visibles y los contadores en su cifra final.

## [0.140.0] - 2026-09-20

### Added
- `app/services/listing_match.py` — pure, deterministic scoring of one listing
  against a `Requirement`, with a `Check` per comparison (`met` / `missed` /
  `unknown`) and a reason line assembled from the checks and from nothing else.
  Weights: beds 30 · garage 25 · budget 20 · baths 15 · zone 10, counted over
  what could actually be compared.
- `suggest_for_request()` ranks and stores a proposal on the request
  (migration `066_request_suggestions`: `suggestions`, `requirements_snapshot`,
  `sent_reasons`, `match_summary`, `suggested_at`). Recomputed on every open and
  after every CSV import; the import recompute is silent by design.
- The picker opens with the proposal ticked, shows the ✓/✗/? of each check, and
  puts the generated reason in an editable box per property.
- `SendIn.reasons` carries what she wrote; each is screened individually with
  `find_violations` BEFORE the body is assembled, so a block can name the box.
- The `options` notice prints matched-of-active, what is unmet, the Matrix
  search recipe and the upload link — the last two only when short of six.

### Notes
- `candidate_pool()` in `listings.py` is now the one definition of "what it
  would be reasonable to show this lead", shared by the picker, the ranking and
  the count in the notice. Three copies of that loop meant "2 matched of 8
  active" could have been true of a different eight than the one on screen.
- Budget is scored and never gates: `api/v1/options.py` documents a real lead
  whose stated figure was a down payment.
- An unknown never scores. A blank `Garage Spaces` is a fact about the export,
  not about the house, and counting it as a miss ranks the unknown below the
  known-wrong.
- **Known hole, asserted rather than discovered:** `zone_matches` compares words
  by prefix, so "Wash Park" reaches "Washington Park" and **"DTC" reaches
  nothing**. The failure is honest — empty pool, "nothing matched", recipe sent
  — but a shortlist cannot be built from local inventory until the zone or the
  subdivision name is spelled out.

## [0.139.0] - 2026-09-20

### Added
- `leads.beds_min`, `baths_min`, `garage_min`, `wants_office` (migration
  `065_lead_requirements`), extracted by the classifier and written on the turn.
  Typed rather than one JSONB bag because `baths_min` is compared against
  `properties.bathrooms`, which is NUMERIC(3,1), and a value that round-trips
  through JSON comes back a float — a mix this codebase has already paid for.
- `storable_count` and `storable_baths` in `lead_fields.py`, same never-raise
  posture as `storable_budget`: this runs inside the transaction holding the
  customer's message.
- `Garage Spaces`, `Parking Total` and `Year Built` on the importer's allow-list,
  as named keys in `raw`. A garage is NOT parking — `Parking Total` counts a
  driveway pad — so the two are stored apart and whatever matches reads
  `garage_spaces`.

### Notes
- The counts behave differently from `zone`/`property_type`, which are written
  once: a count is the field people correct, and a first guess that cannot be
  corrected sticks to the lead for ever. What they just said wins; saying
  nothing changes nothing.
- `wants_office` is only ever set to true, never false, and is never matched:
  the Full export has no office or den column, verified against the real
  394-column header. A study is reported as unchecked rather than dropped.
- `Interior Features` was considered for the office and refused: free text
  written by another firm, with a vocabulary unverified against a populated
  export.

## [0.138.0] - 2026-09-20

### Added
- Two sections on Today: **Shortlists to pick** (`listing_requests` still open,
  oldest first) and **Handed over, waiting for you** (the assistant spent her
  two replies and no human has written since the lead last did).
- Measured cause: the three existing sections all require a `FollowUp` row, and
  `FollowUp` is only created by a booked visit or a human logging a call. A lead
  who only ever emailed has none, so the page reported "nothing waiting on a
  person right now" while a real lead sat on an unanswered shortlist.

### Fixed
- The whole Inbox row opens the lead. It was a bare `<div>` with one small
  "Reply" link; the row now carries a transparent overlay link with the two
  controls above it, because an `<a>` inside an `<a>` is invalid HTML.
- "Hot and untouched" said "nobody has called them lately" while the filter
  excludes on ANY recent message. The wording is fixed, not the filter.

### Notes
- The handed-over query is ONE aggregate with `FILTER` clauses, not a call to
  `_automated_replies_so_far` per lead: that is a query per row on a page the
  operator reloads all day.
- Leaving and re-entering that list is asserted in both directions. A list that
  keeps showing people who have already been answered stops being read, and
  then the ones who have not been answered are invisible again by another route.

## [0.137.2] - 2026-09-20

### Fixed
- The handover turn is never silent. `origin="handover"` fires whenever the
  assistant spends her last allowed reply and no options notice went out.
  Measured on lead 1279: the reply promised "a member of our team will get back
  to you with options" and nothing reached any inbox, because the classifier
  had read the message as not asking for listings.
- `wants_listings` now covers describing the property you want — zone plus beds,
  baths, garage, timeline or budget. Widened AND netted: a safeguard that only
  works when a model judges correctly is not a safeguard, so the handover notice
  above does not depend on it.
- The public options page no longer claims a shortlist that was never sent. The
  same row now arrives there two ways, and the callback route has nothing
  picked; it used to print "Those are the ones we picked" above an empty space
  and offer another set of a set that never existed.
- The persona no longer tells the lead what we lack. It said "if you do not
  know, say you do not know", and the model wrote "We don't have listings or
  pricing information here" to a buyer — a sentence about our systems, from a
  brokerage, to somebody who asked about a house. Changed in the code default
  and in the live agency's row.

### Notes
- `handover` and `waiting` are both uncapped and they are different moments:
  `handover` is the turn she stops, `waiting` is every message after it.
- The options-page fixture in `test_the_options_circuit.py` now sets `sent_at`
  alongside `status` and `selected_property_ids`, because `_set_sent` writes the
  three together and a row with ids and no `sent_at` is a state production never
  produces.

## [0.137.1] - 2026-09-20

### Fixed
- The last automated reply carries the callback link even when the person asked
  to see property. It used to be suppressed on the reasoning that somebody who
  wants houses should not be handed a calendar; measured on lead 1278 the reply
  then closed with "someone from our team will be in touch with you shortly",
  which is the vaguest sentence this product can produce and the exact one the
  link replaces. The shortlist takes a person and a day; the call is what they
  choose a time for.

### Notes
- A lead may hold ONE open `listing_requests` row (partial unique index on
  `lead_id WHERE status = 'open'`), so the link and the agency's picker point
  at the same row and `origin` records who opened it. Opening the callback row
  first silently stopped the "pick up to six" notice while the reply still
  looked right — `test_asking_for_houses_still_gets_the_link_to_pick_a_time`
  asserts the email, not just the reply, for that reason.
- The row is opened inside the turn's transaction and the notice is sent after
  the commit. Doing both early deadlocked the turn against itself: the notice
  writes `leads.meta` from a second session while the turn still holds that
  row. It hung a run for two minutes and `pg_stat_activity` named both sides.
- `_last_automated_reply_note` no longer asks the model to close by inviting a
  time. `_callback_invite` appends that line itself, so both together asked for
  a time twice.

## [0.137.0] - 2026-09-19

### Added
- A reply budget. `MAX_AUTOMATED_REPLIES = 2`: the first asks what is missing,
  the second carries a callback link, and after that the answer is a fixed
  sentence — `HOLDING_LINE_EVERY = 1 day` — while the agency is notified on
  every message. Measured cause: on a real thread the assistant answered three
  times with no end in sight.
- `open_callback_link()` reuses the options request row (origin `callback`)
  rather than growing a second table: token, public page, 200-character field
  and a notice without the picker link already exist.
- A `waiting` notice origin, deliberately uncapped.

### Notes
- The budget is counted per LEAD, not per conversation: someone who writes by
  email and then from WhatsApp is one person, and a cap that resets per channel
  is not a cap. `internal=True` notices and `sender=HUMAN` messages do not
  count.
- The model is never called once the budget is spent — asserted directly,
  because a test that only checked the text would pass on a pipeline that
  still paid for the turn.

## [0.136.8] - 2026-09-19

### Fixed
- `history_content` strips the CAN-SPAM footer as well as the broker credit.
  Measured on the third turn of a real thread: one reply carried the footer
  three times, two of them printed mid-message as raw token URLs. The model
  reads its own past turns, and the compliance block lives in
  `Message.content`, so it copied it and the real footer was appended on top.
  Every occurrence goes, not only the last — the copies already in the body
  are what feed the next round.
- The two strippers run compliance-first: `strip_broker_credits` only cuts
  when the credit is the last thing in the message, so the other order left
  both in place.

## [0.136.7] - 2026-09-19

### Fixed
- `_form_first_contact_note()` receives the lead's name instead of being told
  to use one it was never given. On the first real send of the lane added in
  0.136.5, a lead called Angel Belloso was answered "Thanks for reaching out,
  Sarah!" — the model sees the message history, never the lead row. When there
  is no name, its absence is stated rather than left silent.

### Known
- The Gmail mobile app renders the plain-text half of a reply, so the
  unsubscribe URL still prints in full there. Both halves travel in one send
  and desktop Gmail renders the HTML. Next step is reading the raw MIME to see
  the part order — `text/plain` must precede `text/html` — before changing
  anything.

## [0.136.6] - 2026-09-19

### Added
- `services/email_html.py` — `document()` and `paragraphs()`, the HTML half
  built from the text half. `listing_requests` now shares it instead of
  keeping its own copy of the shell.
- `_dispatch_send` carries `body_html`, so every email that leaves through it
  gets the second half: the assistant's replies and the realtor's own messages
  from the panel. `None` on SMS and WhatsApp, which have no second half.

### Fixed
- A reply ended on the compliant footer printed the only way plain text can
  print a link — a sentence and then seventy characters of unsubscribe token.
  The word carries the link now; the brokerage line and the postal address
  stay visible text.

### Security
- Model output and typed text are escaped before rendering, and only `http`
  and `https` become anchors — inert rubbish in plain text is a clickable link
  once rendered.

## [0.136.5] - 2026-09-19

### Added
- `services/form_reply.py`. A website form submission without a calculator
  snapshot is now answered: its own sentence is fed to
  `handle_inbound_message`, the same channel-agnostic pipeline that answers an
  email, so the reply is generated, Fair-Housing screened, footed, threaded and
  opt-out aware without duplicating any of it. Measured cause: a real
  submission on 2026-09-19 produced a lead, an email notice, a Telegram notice
  — and nothing at all for the person, who had just been promised a call back.
- `_form_first_contact_note()` steers that reply: greet, say a person will
  call, ask at most three questions, invent nothing. A model handed three words
  and no instruction writes a paragraph about the market.

### Fixed
- `leads.intent` is filled from the form's chip. `ConsultForm.tsx` has always
  claimed "the classifier reads it too"; it did not, because the form wrote to
  a `web` conversation the pipeline never sees.
- A reply to a message with no subject was titled `Tu consulta` regardless of
  language. Rare for inbound email, universal for a form.

### Notes
- Two conversations per website lead (`web` + `email`) is the intended shape:
  the Inbox is keyed on the lead and lists channels, so it stays one row.
- The opt-out is enforced twice on this lane, in `form_reply` and again inside
  the pipeline. Removing either alone leaves the suite green — on purpose.

## [0.136.4] - 2026-09-19

### Changed
- The consent checkbox is now two lines, both rendered and both stored in
  `consent_text`: a short label a person reads, and under it the disclosure
  47 CFR 64.1200(f)(9) asks to be clear and conspicuous — the seller named,
  the number identified, that messages may be automated or AI-generated, and
  that agreeing is not a condition of purchase — plus the frequency and rate
  wording CTIA requires before a campaign is registered.
- The old wording said "Text me", while `_CONSENT_GATED_CHANNELS` reads the
  same tick as permission for `sms`, `whatsapp` and `voice`.

### Added
- `tests/test_the_consent_wording.py`. Nothing guarded these strings: they
  could have been changed in English and left stale in Spanish and the suite
  would have passed. It also fails if a form renders the disclosure without
  storing it, or stores a sentence the page never showed.

## [0.136.3] - 2026-09-19

### Changed
- The options email now goes out as text **and** HTML. The unsubscribe hides
  behind the word `Unsubscribe`; the postal address and the brokerage line stay
  visible text, because that is what CAN-SPAM and Colorado's Rule 6.10.A.4 ask
  to be on the page. Both halves are in the same send.
- The Fair Housing screen reads both bodies and merges the flags. A gate on one
  of two bodies is a gate on half the message.
- The tour link prints its host beside it (`Virtual tour (my.matterport.com)`).
  The MLS field is the *unbranded* one and the branded variant is not in the
  export at all, but one of the first eight real listings pointed at the listing
  agent's own YouTube channel, Subscribe button included.

### Security
- A tour URL whose scheme is not `http`/`https` is dropped from both halves.
  It comes from another brokerage's MLS row and now lands inside an `href`.
- Every value taken from the export is HTML-escaped before it is rendered.

## [0.136.2] - 2026-09-19

### «Wash Park» es Washington Park

El segundo fallo que sólo aparece con datos reales, y el que rompía justo el
caso que originó todo esto.

Comprobación de sólo lectura en producción, con las ocho ya cargadas: la
pantalla de selección devolvía **cero candidatas** para un lead de Wash Park.
La gente escribe el nombre corto —*«Wash Park»*, que es lo que escribió el lead
de verdad— y REcolorado archiva la subdivisión como *«Washington Park»*.
Ninguna cadena contiene a la otra, así que la comparación por subcadena que
estaba ahí **desde la Fase 7** decía que no, y el producto habría contestado
«no hay nada disponible» sobre un barrio con ocho opciones en su rango.

`zone_matches` sustituye a esa comparación en los dos sitios que la usaban: el
matcher automático y la pantalla de Natalia. La regla es que **cada palabra que
escribió el lead tiene que abrir una palabra del barrio del listing**, sin
reutilizar ninguna. `wash` abre `washington`, `park` es `park`. Y `creek` no
abre nada en «Cherry Hills Village», que es la propiedad que impide que esto
sea un comparador difuso que dice que sí a todo. Dos mutaciones en rojo:
devolver la subcadena, y conformarse con que coincida la primera palabra.

## [0.136.1] - 2026-09-19

### El número de unidad

Encontrado con datos reales, que es la única forma en que se encuentran estas
cosas. La primera importación que importaba de verdad —las ocho activas de
Washington Park que un lead con $315.000 puede comprar hoy— eran **seis
condominios en dos edificios**: cuatro en 352/400 S Lafayette Street y dos en
21 N Washington Street.

Sin `Unit Number`, cuatro de ellas salían como dos direcciones repetidas, y el
correo habría mandado a una persona a mirar **un edificio**. Ahora la columna
entra en la lista blanca y se imprime; en las casas, donde el export la deja
vacía, la línea no cambia. Dos mutaciones vistas en rojo: quitarla de la lista
blanca, y dejar de concatenarla.

## [0.136.0] - 2026-09-19

### El circuito de opciones

**Alguien pide ver propiedades, y una persona las elige.**

La primera pregunta de verdad que recibió el canal de correo —*«I'm renting at
$2,400 in Wash Park and I have around $35,000 saved. What would that actually
buy right now?»*— se contestó con nueve párrafos de consejos y ni una propiedad.
No era mala redacción: la tabla de listings tenía condominios simulados de
Miami, `match_properties_for_lead` no tenía una sola fila de Denver que
devolver, y un modelo sin nada que ofrecer rellena el hueco con prosa.

Este producto **no tiene API del MLS.** Los datos de REcolorado salen de Matrix
a mano, bajo la suscripción de una persona, contra una franquicia que esta misma
tarde se leyó en su pantalla: **500 registros cada 30 días**, 0 gastados, y la
sanción por abusar cae sobre **su licencia**, no sobre este software. Así que el
paso del medio es una persona, y el trabajo del sistema es llevarle el encargo y
traer de vuelta la respuesta.

**1. El encargo es una fila con estado.** Pedir opciones abre un
`ListingRequest`, se avisa a la agencia con un enlace a su pantalla, ella marca
hasta seis y salen por correo a su nombre. El disparador es un **campo booleano
de la salida estructurada del clasificador** (`wants_listings`), nunca una frase
del texto generado: el modelo opina, el código decide — la misma regla que
ordenó v0.135.0.

**2. Una sola petición abierta por lead, impuesta por un índice único parcial.**
Sin él, cuatro correos en cuatro minutos son cuatro búsquedas, y quien escribe a
`hello@` decide cuánto cupo ajeno se gasta. El aviso entra además en
`_STRANGER_ORIGINS` con `message` y `qualified`; **`callback` no**, porque es el
punto de conversión y un presupuesto que un desconocido pueda agotar en su
nombre sería otra vez el interruptor de apagado de `public.py`.

**3. La lista corta viaja en el CORREO y se queda ahí.** §11.2 de REcolorado
permite reproducir y distribuir información de listings a un comprador
potencial, y prohíbe exhibirla o publicarla sin permiso escrito previo. Un
correo a quien preguntó es distribución; una URL que abre cualquiera es
publicación. Por eso la página del cliente lleva **dos botones y ni un dato**:
ni dirección, ni precio, ni habitaciones, ni correduría. Hay un test cuyo único
trabajo es que siga siendo verdad.

**4. Lista blanca de columnas, nunca lista negra.** El export Full que se leyó
hoy trae **394 columnas**, y `Private Remarks` (9 de 10 filas),
`Showing Contact Phone` (10), `List Agent Email` (10), `Contract Min Earnest`
(10) y `Exclusions` (10) son notas entre corredores sobre el cliente de otro.
Se nombran una a una las que pueden salir. `Public Remarks` **no está**: es
copia publicitaria de otra correduría y es justo donde un agente escribe «great
schools», que el filtro de Fair Housing de este producto bloquea en el carril de
correo desde v0.135.0 — nos estaríamos bloqueando por la frase de otro.

**5. La respuesta de Clara se acorta sola.** Cuando la lista viene en camino, el
prompt le pide tres frases: que llega por correo, que la elige una persona, y una
sola pregunta si falta algo imprescindible. Inventarse una dirección queda
prohibido por escrito.

### El importador del export

**6. Se sube el CSV por el panel, y sólo entran las columnas nombradas.**
`COLUMNS` es la lista blanca; `raw` se construye con claves nombradas y no con
`dict(row)`, que es el atajo obvio y el que dejaría el precio de suelo del
vendedor en nuestra base con una plantilla de distancia hasta el correo de un
consumidor. El fixture de los tests lleva **la cabecera real de 394 columnas** y
**filas inventadas**: una cabecera es una forma, no el listing de nadie, y una
lista blanca no se puede probar con un fichero que nunca contuvo lo que debe
dejar fuera.

**7. Un fichero con más de 500 filas se rechaza entero, no se trunca.**
REcolorado permite 500 registros de Property cada 30 días, así que un fichero
mayor no pudo salir dentro de la franquicia — importar los primeros 500 sería
bendecir en silencio un export que ya se pasó. También se rechaza, antes de
escribir nada, el export «Single Line», que es el formato por defecto de Matrix
y el error que se comete una vez al mes.

**8. `properties` no tiene `org_id`, y la subida lo dice en voz alta.** La
tabla se comparte a propósito —hay un solo feed de REcolorado—, lo cual está
bien con una agencia y es una escritura entre inquilinos con dos. La ruta se
niega si existe una segunda agencia real, en vez de documentar el peligro y
confiar. *(El inquilino `Demo` no cuenta: lo siembra la propia instalación. La
primera versión de esta valla lo contaba y habría rechazado todas las subidas
de un install normal — medido, porque pasó.)*

### Sabido y dicho

La pantalla de selección sale vacía hasta que se suba el primer export. El
importador ya existe; lo que falta es el fichero.

## [0.135.0] - 2026-09-19

### Seguridad

**Tres puertas en la entrada que se abrió esta mañana.**

El canal de correo entró en producción hoy y `hello@denverhomestory.com` pasó a
ser alcanzable por cualquiera. Auditado esa misma tarde, los caminos que un
desconocido podía recorrer eran tres, y ninguno tenía tope.

Lo bueno primero, porque es la mitigación más grande que tenemos y conviene
dejarla escrita: **Clara no tiene herramientas.** `generate_reply` devuelve
texto — no hay `tools=`, ni `tool_use`, ni function calling. Una inyección de
prompt **no puede hacerle hacer nada**, sólo decir algo. Y el texto del lead
entra como turno de usuario, nunca dentro del prompt de sistema.

**1. Un tope de avisos a la agencia, y sólo para los orígenes de desconocido.**
`origin="qualified"` dispara un correo a la agente por cada lead que nombre un
barrio y una cifra: cincuenta correos eran cincuenta avisos, y cada uno que ella
atendiera sería una búsqueda en el MLS contra un techo de 500 listings cuya
sanción es **$15.000 y la suspensión de su acceso** (Reglas de REcolorado
§12.4). Ahora hay presupuesto de 24 h rodantes, contado sobre las trazas
internas que cada aviso deja.

El formulario y las llamadas **no se capan nunca**. Dejar que el tráfico no
confiable agote el presupuesto que lleva al confiable es exactamente el error que
`public.py` ya pagó una vez, y hay un test cuyo único trabajo es impedir que
vuelva.

Al cruzar el tope sale **un** aviso de relevo — «los avisos automáticos están en
pausa, míralo en el panel» — en vez de cincuenta y en vez de silencio.

**2. Presupuestos en el webhook de entrada: remitente → dominio → global.**
El orden es el diseño entero. El global se cobra **el último**, cuando los dos
baratos ya rechazaron lo que podían: cobrarlo primero fue lo que convirtió el de
`public.py` en un interruptor de apagado que cualquiera podía mantener pulsado.

Y el módulo dice en voz alta por qué el nivel de remitente es el más débil: una
IP cuesta rotarla, una cabecera `From:` no, y **no leemos veredictos SPF ni
DKIM**, así que no distinguimos un remitente real de uno falsificado. El nivel de
dominio es el que hace que rotar cueste algo. Ninguno es autenticación y no
pretende serlo.

Al rechazar responde **200**, no 429: un 4xx o un 5xx hace que Resend reentregue,
y la forma más barata de convertir un límite en un amplificador es contestarlo
con un error.

**3. Fair Housing BLOQUEA en la respuesta automática por correo.**
La decisión de «anotar y mandar igual» se tomó cuando el único canal de entrada
era WhatsApp. Con el correo abierto al mundo, el ataque es concreto: redactar un
mensaje que le saque al modelo una frase discriminatoria y recibirla por escrito
bajo el nombre y la dirección postal de la correeduría. El daño cae sobre la
licencia de otra persona.

Bloquear significa **derivar, no callar**: la fila se guarda con sus flags,
`send_attempts` al techo para que la barredora de `delivery.py` no la resucite, y
`fair_housing_watch.py` la ve igual porque consulta los flags y no el estado de
envío — su docstring, que decía «sends anyway», quedó corregida.

Acotado al correo **porque es el único canal demostradamente abierto a
desconocidos**, no porque un número de teléfono sea autenticación. Es un
badén, y el comentario lo dice así.

### Sabido y no arreglado

El endurecimiento de inyección propiamente dicho — etiquetar el texto entrante
como datos, un detector de intentos obvios, tests con correos de ataque — queda
fuera de esta pasada por decisión del dueño.

Y la respuesta automática sigue siendo un oráculo gratis: cualquiera pregunta y
recibe una respuesta con la línea de la correeduría. Para un lead real eso es el
producto; para quien raspa, es información. Los presupuestos lo mitigan, no lo
resuelven.

## [0.134.1] - 2026-09-19

### Arreglado

**El aviso de entrega le decía a la agente «Budget: $35,000» a alguien que puede
comprar de $315.399.**

Encontrado en el primer recorrido real del canal de correo, minutos después de
desplegar la 0.134.0. El lead escribió *«renting at $2,400 in Wash Park and I
have around $35,000 saved»* y el clasificador archivó
`budget_min = budget_max = 35000`. Eso es **la entrada**, no el presupuesto:
`solve_price()` con esos tres datos da **$315.399**. Un orden de magnitud, en la
única línea sobre la que una agente actúa.

El ensayo previo al despliegue no lo vio porque allí el presupuesto salió vacío
y eso pareció correcto. Con la conversación entera delante, el modelo sí rellena
el campo — y lo rellena mal. Era un defecto activo, no una mejora pendiente.

**El aviso deja de imprimir un presupuesto.** La cifra sigue abriendo la puerta
—quien nombra dinero es alguien que lo ha pensado— pero no recibe una etiqueta
que el producto no puede sostener. En su lugar van **las palabras del lead**,
que no pueden equivocarse sobre sí mismas. Y la frase de apertura deja de decir
«what they can spend»: de esas tres cosas, dos eran ciertas.

El presupuesto de verdad es `solve_price()` sobre alquiler, ahorros y crédito, y
llega en la v0.135.0. Hasta entonces, el silencio gana a un número confiado:
quien lee «Budget: $35,000» enseña casas de $35.000.

## [0.134.0] - 2026-09-19

### Arreglado

**El clasificador de leads llevaba devolviendo nada, en silencio, en todos los canales.**

Medido con la primera prueba end-to-end de correo entrante que ha tenido este
sistema. Un correo que decía comprar, **$2.400** de alquiler, **$35.000** de
ahorro, **Wash Park** y «este año o el que viene» produjo un lead con `intent`,
`budget_min/max`, `zone` y `urgency` **todos vacíos**: score 15, *cold*. Los
cuatro campos que el puntuador necesita estaban en el texto y se guardaron cero.

La cadena, del registro:

```
[ERROR] LLM provider kimi failed non-transient (403): "weekly (7-day) usage limit"
[INFO]  LLM ok provider=minimax model=MiniMax-M2.7 in_tok=481 out_tok=300
[WARNING] classifier: could not parse JSON from response: ''
```

Kimi con la cuota semanal agotada → cae al respaldo MiniMax-M2.7 → que es un
modelo de razonamiento y con `max_tokens=300` gastó **los 300 exactos**
pensando → `llm.py` conserva sólo los bloques `type == "text"` → cadena vacía.
La generación de respuesta sobrevivió porque su tope es 600 y le sobraron 200;
el clasificador, no.

Comprobado con una llamada a cada modelo contra la clave viva: **MiniMax-M3
devuelve un bloque `text`; M2.7 devuelve un bloque `thinking` y ningún texto.**

Tres arreglos, y el primero es el que importa:

- **Un completado sin un solo bloque `text` es un fallo del proveedor**, no una
  respuesta: se eleva, el fallback entra, y el error nombra los tipos de bloque
  y el `stop_reason` — que juntos son el diagnóstico en una línea. Antes pasaba
  por éxito y el llamador se comía el vacío.
- **El `MINIMAX_MODEL` por defecto pasa a `MiniMax-M3`.** Un default roto es una
  trampa para la siguiente instalación, no sólo para esta.
- **El tope del clasificador sube a 800** y su fallo pasa de WARNING a **ERROR**,
  nombrando el modelo. Cuando dispara, el lead se archiva frío con toda la
  sustancia de la conversación tirada: el nivel tiene que igualar el daño.

### Añadido

**El sistema le dice a Natalia que tiene un lead — y cuándo ya es suyo.**

Hasta ahora el aviso salía del formulario y de una llamada. Quien simplemente
escribía a `hello@` llegaba al panel **y al buzón de nadie**. Dos orígenes
nuevos sobre el mismo emisor, mismo Telegram de respaldo, mismo enlace:

- `origin="message"` — alguien escribió, por el canal que sea.
- `origin="qualified"` — **la entrega**: una sola vez por lead, en cuanto Clara
  tiene intención, presupuesto y zona. Marcado en `lead.meta` y escrito en el
  mismo commit que el score, **antes** de avisar: un aviso que falla cuesta un
  aviso, no una entrega repetida cada turno.

Colgarlo sólo de un umbral habría convertido un fallo del clasificador en
silencio, que es justo lo que acabábamos de medir. Por eso son dos señales.

**Las respuestas automáticas de Clara por correo ya cumplen CAN-SPAM.**
`_dispatch_send` llamaba a `send_email` sin `unsubscribe_url` ni pie. Ahora el
pie entra **antes** del filtro de Fair Housing —que tiene que ver también el
nombre de la correduría— y antes de escribir la fila, para que el texto que se
revisa, el que se guarda y el que se manda sean el mismo. Sin `POSTAL_ADDRESS`
la respuesta automática **se bloquea**, y lo que escribió el lead queda en el
Inbox para una persona.

`send_human_message` comparte ese dispatcher y **no** recibe pie: un enlace de
baja bajo una respuesta que escribió Natalia a mano le dice al lead que su
conversación era una lista de correo.

**El Markdown deja de llegarle a la gente.** El mensaje 1368 salió con
`**What could you buy?**`, asteriscos incluidos: ningún canal nuestro lo
renderiza. Se limpia en código, no pidiéndoselo al modelo. El `*` simple
sobrevive, porque en WhatsApp es formato de verdad.

### Sabido y no arreglado

**El presupuesto de un lead de alquiler-vs-compra sigue sin extraerse — y el
clasificador tiene razón.** Ensayo contra M3 con el texto literal del correo de
la prueba, antes de desplegar:

```
intent     : BUY          confidence: 0.9
entities   : zone='Wash Park', urgency='months', budget_min=None, budget_max=None
```

$2.400 de alquiler y $35.000 de ahorro **no son** un presupuesto de compra: son
las entradas de las que sale uno. Ese salto es `solve_price()`, y va en la
v0.135.0 con los campos `rent_monthly` / `savings` / `credit`. Hasta entonces el
aviso `origin="qualified"` no disparará para un lead de esta forma — que es
precisamente por qué la entrega son **dos** señales y no un umbral: el aviso de
llegada sí sale, y Natalia se entera igual.

Nada vigila al proveedor **principal**. `llm_fallback` en `/api/v1/health` mide
la red local de Ollama, así que decía `ok` mientras Kimi llevaba días
devolviendo 403. El fallo ya grita en el registro; lo que falta es un lector, y
construirlo con anti-rebote merece su propia pasada.

## [0.133.0] - 2026-09-19

### Arreglado

**La calculadora ofrece lo que su propia sección ya prometía.**

Medido en producción sobre 90 días: **48 sesiones** llegaron a
`calculator_result` —la señal de más intención que produce el sitio— **6**
pulsaron un CTA y **ninguna llegó a enfocar un campo** del formulario. Cero
formularios empezados, cero enviados, cero leads de fuera.

No había avería, y se auditó antes de tocar nada: el backend acepta
`form_start` y sella `form_started_at`; el formulario engancha `onFocusCapture`
en el `<form>` y los chips llaman a `onFirstTouch()` aparte porque en iOS un
botón no da foco; el CTA se renderiza sólo cuando hay resultado; Turnstile no
bloquea. Y esas 48 sesiones **sí** registraron `calculator_result`, lo que
prueba que en ellas el rastreador estaba vivo: si hubieran tocado un campo,
`form_start` habría salido.

Lo que fallaba era el copy, **y se contradecía a sí mismo**. La sección
`#consult` ya ofrecía «*Want Natalia to send you options in this range? Leave
your email and she'll reach out*» — una promesa pequeña y buena. Pero el botón
que lleva ahí decía «*Talk to Natalia about this*», el de envío «*Book the
consult*» y el tranquilizador «*Three fields*», mientras el marcado exigía
nombre, apellido y correo. Cuatro textos pidiendo cuatro cosas distintas en la
misma pantalla.

Ahora los cuatro dicen lo mismo, con claves `calculator.form.*` propias elegidas
por `variant` — sin tocar `landing.form.*`, que también renderizan `/`, `/fall`
y `/contact`, donde «Book the consult» sigue siendo lo correcto. Bajo
`/calculator` **sólo el correo es obligatorio**: es lo único que la sección
promete, y el backend ya lo exige (`CAPTURE_REQUIRE_EMAIL`) sin pedir nombre.

El consentimiento, el señuelo, Turnstile y el endpoint quedan idénticos para
toda variante: un segundo formulario sutilmente distinto es como un registro
TCPA acaba describiendo una frase que nadie leyó.

**El horizonte que eligió el visitante es el que se guarda.**

La página tiene selector de horizonte (5/10/15/20/30 años) y movía todo menos el
registro. `years` no estaba en `OVERRIDABLE`, así que quien comparaba a veinte
años dejaba archivada contra su lead la cifra de **cinco**: el Inbox, el panel y
cualquier cosa que lea el snapshot mostraban un número que contradecía la
pantalla que esa persona miraba cuando nos escribió. Es la misma clase de fallo
que retiró cinco vídeos en septiembre — un número correcto bajo supuestos que
nadie registró.

La causa estaba repartida y ninguna pieza era el culpable entero: `buildPayload`
no leía `a.years` aunque `assumptions.years` ya era el horizonte elegido;
`OVERRIDABLE` no lo incluía, que es lo que decide si un control movido llega al
servidor; y `CalculatorIn` tenía que declararlo o, con `extra="forbid"`, habría
tirado el cálculo **entero**. El tope se importa de `MAX_YEARS` para que no
pueda separarse del barrido que la comparación hace de verdad.

`net_5y` conserva su nombre — está escrito en todas las filas existentes y lo
leen el panel y `summary_line`, así que renombrarlo es una migración — pero
nadie lo rotula ya sin leer `years`.

### Añadido

**Las tres piezas que tenían apagado el canal de correo.**

`models/lead.py` decía que el remitente «*stays human until those three exist*»
—una baja, una dirección postal y un opt-out del que el correo forme parte— y
`followups.py` que encenderlo «*es una decisión de cumplimiento, no de
configuración*». Las tres existen ya. No se decide nada: la decisión queda en un
ajuste que sólo la agencia puede rellenar.

- Un **enlace de baja firmado** (HMAC con clave derivada por dominio — el
  secreto de sesión «tiene exactamente una audiencia» y compartirlo es como un
  enlace de baja se convierte en un inicio de sesión). Sin caducidad, a
  propósito: un enlace que deja de funcionar es una persona que no puede
  hacernos parar.
- Cabeceras **`List-Unsubscribe` y `List-Unsubscribe-Post`**, que es lo que
  Gmail y Outlook convierten en su propio botón.
- Un **pie que se niega** a construirse sin `POSTAL_ADDRESS` en vez de mandar
  uno con un agujero. Ese fallo es el interruptor del canal.

El **GET pregunta y el POST actúa**: un GET que diera de baja al abrirse lo
dispararía cada appliance que escanea enlaces antes de que el destinatario los
vea. Para eso existe el RFC 8058 — el botón del propio cliente manda el POST,
así que sigue siendo un clic. La baja escribe `opted_out_at`, que
`may_send_automated` consulta **la primera para todos los canales**, así que
apaga también el SMS automático; y la primera baja gana la fecha, igual que la
ruta de STOP.

**El desglose que calcularon, de vuelta por correo.**

Sus datos, lo que indican, la comparación partida en componentes —que **suman el
neto exacto**, porque quien lo reciba puede sumarlos— y **los supuestos** de
cada cifra, como exige `docs/content/calculator-consistency.md` desde el 14-sep.
Se recalcula con `solve_price` y `compare` sobre los supuestos **tal como se
guardaron**, nunca fusionados con los `DEFAULTS` de hoy: un supuesto que alguien
edite el mes que viene no puede reescribir lo que esta persona miró. La prosa
pasa por `find_violations` en los dos idiomas y queda grabada en
`fair_housing_flags`.

🔴 **Sale apagado.** Sin `POSTAL_ADDRESS` no manda nada y lo anota en el
registro. Es el estado correcto y está fijado por un test: la agencia pone una
línea de configuración y el canal se enciende.

### Pendiente de la agencia

- **`POSTAL_ADDRESS`** — la dirección postal que CAN-SPAM exige. Sin ella el
  desglose por correo queda dormido.
- **`agent_settings.brokerage_line`** dice hoy «Engel & Voelkers», que puede no
  ser el nombre registrado en la Comisión que exige la Regla 6.10.A.2. El pie lo
  imprime tal como está almacenado; corregirlo es un hecho de la agencia.

## [0.132.0] - 2026-09-18

### Cambiado

**El marcador suma el rango, no el trozo del rango que le mandaron.**

`analytics.content()` devuelve los **20 vídeos más recientes** y el router no lo
sube, así que en una agencia que publica a diario la tarjeta tenía un trozo del
rango mientras la franja de arriba decía «del rango». La 0.131.0 lo tapó
cambiando el rótulo («en las publicaciones de abajo»), que era honesto pero
incompleto: la pregunta que se abre esa tarjeta —«¿han producido algo los
enlaces etiquetados?»— seguía sin respuesta para el rango entero.

Ahora el servidor manda `content_window`: cuántos vídeos y publicaciones tiene
la ventana, cuántos vídeos cupieron, y los **nueve contadores de atribución
exacta sumados sobre todas las publicaciones del rango**.

**La parte que importa del cómo:** ese total sale de la **misma** consulta que
las filas. El cálculo por `(pieza, plataforma)` se extrajo a
`_attribution_by_key()` y lo llaman los dos. Una segunda copia de esa consulta
es exactamente como un total y las filas de debajo empiezan a no coincidir
pareciendo las dos razonables — el defecto que esta sección existe para evitar.

Y cuando el rango tiene más vídeos de los que llegaron, la tarjeta lo dice:
«los N vídeos más recientes de M en este rango». Ningún botón de ahí puede
traer el resto: el corte ocurre antes de que la tarjeta exista.

El tope vive ahora en **una** constante, `CONTENT_VIDEO_LIMIT`, porque el total
se calcula contra ese mismo número: dos copias dejarían a la tarjeta diciendo
«los 20 más recientes de 25» mientras sostiene otros 20.

## [0.131.0] - 2026-09-18

### Cambiado

**El marcador de contenido deja de crecer: una línea por vídeo, y los nueve
rótulos dichos una sola vez.**

Cada publicación pintaba doce números —tres contadores y los nueve pasos de
atribución exacta— y **cada paso deletreaba su propio rótulo**. Un vídeo en tres
plataformas costaba así 36 números y **27 rótulos**, y en producción los 27
valores son cero. Metido en media columna (`lg:grid-cols-2`), era la única
sección de la página **sin techo**: las demás son un puñado fijo de barras, y
esta añade una fila por cada vídeo publicado. El resultado es el que se ve: la
página se alarga cada día y el panel de al lado queda varado arriba.

Lo que cambia:

1. **Una fila por vídeo, no por publicación.** Las plataformas son fichas con su
   contador; el vídeo más reciente viene abierto, porque es el que se viene a
   mirar.
2. **Los nueve nombres, en una cabecera.** Aparecen una vez al abrir la fila, no
   una vez por publicación. El nombre completo sigue en el `title` de cada
   columna, que es lo que obliga el español: «Visitantes que eligieron el
   siguiente paso» son 42 caracteres y hay nueve.
3. **Un embudo entero a cero se dice en una frase.** «Aún ninguna visita
   etiquetada» en lugar de nueve ceros con rótulo. Nada se renombra y nada se
   pierde: los nueve están, con su nombre, a una pulsación.
4. **La tarjeta ocupa el ancho entero y se detiene en cinco vídeos**, con el
   resto a un clic.
5. **Dos cifras nuevas**: lo que produjeron todos los enlaces etiquetados del
   rango, y cuántas publicaciones tienen un contador que nadie ha leído — con
   entrada para escribir los que van a mano, y **sin botón donde una persona no
   puede ayudar**: un contador de YouTube sin leer es un reloj que no ha corrido,
   no una casilla que rellenar.

**Lo que se suma y lo que no, ahora con un test que lo sostiene.** La atribución
exacta se agrupa en el servidor por `(pieza, plataforma)` sobre el `utm_content`
y el `source` de la sesión, y una sesión —como el primer contacto de un lead—
tiene **exactamente una** fuente: las plataformas de un vídeo son disjuntas y sus
contadores suman. La asociación de 48 h **no**: ya viene contada una sola vez
sobre la unión de las ventanas del vídeo, y sumar las filas pondría en la página
gente que nunca existió. El primer test de la suma estaba **verde por la razón
equivocada** —la franja de totales de arriba daba la misma cadena que la fila—
y se reescribió con dos vídeos de sumas distintas.

**Los rótulos solo hablan de lo que la tarjeta tiene.** `analytics.content()`
devuelve **los 20 vídeos más recientes** (`limit: int = 20`, y el router no lo
sube), así que un rango de 30 días con más de veinte vídeos llega ya recortado.
Por eso la franja dice «en las publicaciones de abajo» y no «del rango»: un
total rotulado «del rango» sería un número con el nombre equivocado, que es
exactamente lo que esta tarjeta existe para evitar. El recorte es previo a esta
release y sigue ahí; lo que cambia es que ya no se afirma lo contrario.

**Legibilidad.** Varios rótulos y los enlaces «verlo en» se pintaban a 2,6:1 y
3,4:1 sobre el negro de esta página. Un número que nadie puede leer es un número
sin nombre, que es exactamente lo que esta tarjeta existe para evitar. Lo que
distingue ahora un paso que se movió no es el brillo, es el peso y el color.

### Lo que esto NO cambia

Ningún número cambia de valor ni de nombre. Las tres jerarquías siguen separadas
y dichas: los contadores de la plataforma son **medición**, la atribución exacta
es **atribución**, y las 48 h son **asociación**. El lápiz sigue solo donde
ninguna máquina nuestra puede leer el contador (TikTok e Instagram), y sigue
diciendo si un número se leyó o se escribió, y cuándo.

## [0.130.0] - 2026-09-18

### Añadido

**`/contact` ya se mide: era la única página pública que no emitía nada.**

Sin `LandingTracker` no hay eventos, sin eventos no hay fila en
`landing_sessions`, y el embudo se construye sobre `landing_sessions`. Por eso
**sus visitas no estaban entre las 237** de los catorce días medidos: no es que
no convirtiera, es que no se contaba. «No convierte» y «no se mide» se leen
igual desde fuera, y esa ambigüedad es lo que cierra esta release — la 0.129.0
la dejó abierta a propósito y escrita.

Tres cosas, no una:

1. **La visita cuenta.** `<LandingTracker variant="contact" sections={[]} />`.
   La lista vacía es deliberada: la página es una tarjeta y no tiene secciones;
   heredar los cinco ids de la portada sería observar elementos que no existen.
2. **El lead va atado a su recorrido.** El formulario manda ya `session_id`, así
   que `_claim_landing_session` puede unirlo a la sesión. La atribución sale del
   **contexto del propio contador** y no de una segunda lectura de la url: con
   un contador montado, dos atribuciones para la misma visita es como un embudo
   empieza a mentir.
3. **Los dos muros dejan de ser silencio.** Faltan datos de contacto o el
   captcha no ha resuelto: antes se devolvía sin registrar nada, así que un
   Turnstile que no resuelve —todo el mundo bloqueado— se medía **exactamente
   igual que un día tranquilo**.

**Bajo Global Privacy Control** esta página pasa a comportarse como el
formulario de la portada: sin sesión y sin `utm`. El lead no se descarta nunca;
lo que alguien escribió y pulsó enviar es suyo.

Y una regla de test ampliada con cuidado, no aflojada: `sections={[]}` estaba
prohibido porque una lista que *parece* poblada y no lo está deja el bucle que
la comprueba sin comprobar nada. Una lista **literalmente vacía** es otra cosa:
es una página declarando que no tiene secciones. Lo demás sigue exigido igual.

## [0.129.0] - 2026-09-18

### Añadido

**`/contact` ya ofrece el teléfono: era la única página pública sin salida
directa.**

La página que se llama «contacto» no tenía teléfono de ninguna clase —ni escrito
ni enlazado— y su único camino era el formulario. Ahora lleva la misma línea de
llamada que `/calculator` y `/fall`, **bajo la tarjeta del formulario**, que es
donde mira quien acaba de decidir que prefiere hablar con una persona.

Va **fuera del `<Suspense>`** a propósito. `ContactForm` lee la query, así que
Next hornea el *fallback* en el HTML estático y todo lo que quede dentro existe
solo después de hidratar: el número no saldría en el HTML servido, que es
precisamente donde se cazaron los dos fallos anteriores de este número, y
desaparecería en el mismo fallo de JavaScript que rompe el formulario. Fuera, el
HTML servido ya trae `tel:+17208249313` (una vez, en el `href`) y
`(720) 824-9313` visible — medido en el `build`.

Un tono nuevo, `page`, y el porqué: `/contact` no es una página de marketing,
es la tarjeta gris del producto y **tiene modo oscuro de verdad**. La paleta
`ln-` es tinta cálida fija (`ln-body` es `#57503F`), así que sobre su fondo negro
el número habría quedado **presente e ilegible**, que es peor que ausente.

**Lo que este cambio NO arregla, dicho aquí para que no se descubra tarde:**
`/contact` sigue sin `LandingTracker`. Sus visitas no entran en el embudo y **una
pulsación sobre el número no se registra**. El lead sí llega —con su `utm`, por
`collectAttribution`— pero huérfano de recorrido: ese formulario no manda
`session_id`, así que `_claim_landing_session` no puede atarlo a ninguna sesión.
Es decir, `/contact` no es un agujero negro para leads, sino para lo que pasa
antes del lead.

Y un test escrito alrededor de **la regla** y no del cambio: parte de
`PUBLIC_PATHS`, así que una sexta página pública no puede serle invisible, y
resuelve un nivel de indirección porque `/` y `/start` delegan la página entera
en un componente — que es exactamente por donde `/start` se escapó dos veces.

## [0.128.0] - 2026-09-18

### Corregido

**`/start` también imprimía el número sin agrupar, y ahí es la única salida.**

La 0.127.0 arregló `/calculator` y `/fall` y **se dejó `/start`**, que llevaba
`+17208249313` en pantalla desde antes. Es la página donde más importa: tiene
teléfono y **no tiene formulario**, así que el número es la única forma de salir
de ella — y es donde aterrizan `/n`, `/r` y `/e`, los tres enlaces que comparten
Natalia, Robbie y Ender en persona, que es el tráfico más cálido que existe.

Lo encontró otra sesión mirando el HTML servido, no un test. Ahora hay un test
que exige que **toda página que IMPRIMA el número lo agrupe**, y `/start` está
nombrada en él: la portada queda fuera a propósito, porque su teléfono es un
botón con etiqueta y no enseña dígitos.

El formateador se mueve de `CallLine.tsx` a `lib/landing.ts`, al lado de
`dialable`: dos páginas distintas lo necesitaban y una ayuda compartida no vive
dentro de un componente.

## [0.127.0] - 2026-09-18

### Corregido

**El número se lee: `(720) 824-9313`, no `+17208249313`.**

0.126.0 puso el teléfono en `/calculator` y `/fall` porque **36 de las 48
sesiones de alta intención son de escritorio**, donde un `tel:` no hace nada y
los dígitos son lo único con lo que una persona puede actuar. Y salió pintando
**once caracteres seguidos sin separar**, que es exactamente lo que hace que
alguien se equivoque en los últimos cuatro al teclearlos en el móvil que tiene
al lado. El arreglo llegaba a la página y se quedaba corto en lo único que
justificaba ponerlo.

El enlace sigue llevando la forma E.164, que es lo que `tel:` necesita; lo que
cambia es lo que se ve. Un número que no reconocemos como estadounidense se
imprime **tal cual está configurado**: adivinar la agrupación de un número ajeno
es peor que enseñar lo que escribió el operador.

## [0.126.0] - 2026-09-18

### Corregido

**El teléfono, en las dos páginas que tenían formulario y no lo tenían.**

Medido en catorce días de producción. **48 sesiones llegaron a ver una cifra en
la calculadora** — el evento de más intención que este sitio registra. De esas 48:
**1** empezó el formulario, **0** pulsaron un CTA y **0** pulsaron un teléfono.

Ese cero no era desinterés: **no había teléfono en la página que pulsar**.
`/calculator` y `/fall` llevan el mismo `ConsultForm` que la portada, pero el
número solo estaba en `/` y en `/start`. Y **45 de las 48 aterrizaron
directamente en `/calculator`**, así que nunca pasaron por la portada, que era la
única página con las dos puertas. Veinte de ellas venían de YouTube.

**El número se escribe, no solo se enlaza, y ese es el diseño entero.** De esas
48 sesiones, **36 eran de escritorio**, donde un `tel:` no hace nada que una
persona pueda usar: tiene que leer los dígitos y marcarlos en el móvil que tiene
al lado. Un botón que diga «llámanos» y esconda el número no le sirve a tres
cuartas partes de la gente para la que existe esta línea. El enlace se queda para
las doce que van en móvil, donde pulsar es justo lo que se quiere.

Un solo componente para las dos páginas, no dos copias. Lleva `data-track`, así
que a partir de ahora el clic aparece como `tel_click` — el cero que motivó el
cambio empieza a poder contestarse. Si la instalación no tiene número
configurado, no se pinta nada.

Cuatro mutaciones vistas en rojo, incluida la que sustituye el número por una
etiqueta traducida: la página seguiría pareciendo terminada y el visitante de
escritorio se quedaría sin nada que marcar.

## [0.125.0] - 2026-09-18

### Añadido

**Las métricas de TikTok e Instagram las trae Buffer, fechadas cuando Buffer las leyó.**

Hasta hoy esos dos números llegaban de una sola forma: una persona abría la app,
leía la cifra en el móvil y la tecleaba en la consola. Eso era cierto de las
**APIs nativas** —TikTok e Instagram solo dan métricas a una app propia que haya
pasado revisión de plataforma—, pero Buffer **es** una de esas apps y su token ya
estaba puesto. Son 56 publicaciones cuyo número se tecleaba cada día.

**Medido sobre dos posts reales, no leído del esquema.** El enum tiene dieciséis
tipos de métrica y no dice cuáles rellena cada canal. Lo que vuelve de verdad:

- TikTok: `views` 94, `reach` 92, `comments` 0, `reactions` 0, `totalTimeWatched`
  7,27, `averageTimeWatched` 4,49
- Instagram: `views` 7, `reach` 5, `comments` 0, `reactions` 0, `saves` 0,
  `follows` 0

Tres cosas salieron de ahí, y cada una tiene su test:

1. **No existe `likes`.** Los dos canales contestan `reactions`. Mapear nuestra
   columna al nombre que se parece la habría dejado en NULL para siempre, con
   todas las capas informando de éxito. Se aceptan los dos nombres, con
   `reactions` ganando si llegaran ambos.
2. **`metrics` es una LISTA de pares `{type, value}` y varía por canal** — TikTok
   mandó el tiempo de visionado y ningún `saves`; Instagram al revés. Leída como
   objeto de forma fija funcionaría en una red y no en la otra.
3. **`metricsUpdatedAt` era de ayer en los dos.** Buffer refresca del orden de una
   vez al día.

**Por eso el dato se fecha por cuándo lo leyó Buffer, no por el reloj.** Guardar
bajo hoy una lectura de ayer sería el número correcto en el marco equivocado: el
scorecard diría «hoy: 94» de una cifra que hoy no miró nadie. Tiene una
consecuencia que se dice en voz alta y está fijada por un test: **lo que se teclee
hoy sobrevive**, porque la lectura de Buffer aterriza en un día anterior. Las dos
conviven, cada una con su fecha y su `source`, y el panel enseña la más reciente
con ambas. Una lectura **sin** marca de tiempo no se guarda: sin ella no hay día
honesto bajo el que archivarla, e inventarlo desharía el propósito entero.

Y contesta algo que los números tecleados no podían: la misma publicación estaba
tecleada como 94 **tres días seguidos**. Eso es un post que no se movió o alguien
copiando la cifra de ayer, y nada en los datos los distinguía. `metricsUpdatedAt` sí.

Una pasada al día (`CONTENT_BUFFER_METRICS_INTERVAL_SECONDS`, 86.400 s), en su
propio bucle: preguntar tres veces devuelve el mismo número tres veces y gasta el
triple de cuota. YouTube se queda con su propia API, que contesta directamente y
se lee cada pocas horas. En instalación simulada o sin token no se llama a nadie.

**Lo que esto NO mide, dicho aquí porque es fácil darlo por cubierto:** son
visualizaciones **en la plataforma**, no llegadas al sitio. TikTok tiene 4.078
visualizaciones y **0 sesiones** en la web en catorce días. Las dos cosas son
ciertas a la vez, y este cambio solo hace exacta la primera.

Nueve mutaciones vistas en rojo y el fuente restaurado con el mismo `md5` cada
vez — una décima resultó equivalente y se dice aquí en vez de contarla.

## [0.124.0] - 2026-09-18

### Corregido

**Una llamada donde nadie habló ya no llega con nombre y con historia.**

Medido en una llamada real, no en una sospecha. El dueño marcó el número de la
agencia para comprobar que Clara contesta. Contestó, él colgó a los tres
segundos, y el aviso que llegó decía:

    Name: Clara Natalia
    Summary: The call was initiated by AI Clara Natalia.

Las dos líneas son falsas y ninguna la escribió este repo. Sin transcripción,
el extractor de VAPI rellenó `analysis.structuredData.name` con **el nombre de
la propia asistente** —el único nombre de la conversación— y su resumidor
describió una llamada **entrante** como una que había hecho la IA.
`parse_end_of_call_report` guardaba lo que dijera el proveedor, fielmente.

No es cosmético: `conversation.py` copia ese nombre al lead, así que **quien
cuelga pronto se archiva con el nombre de la asistente**, y varias llamadas así
son filas indistinguibles en la bandeja. Y el resumen es la primera frase que
lee una persona para decidir si devuelve la llamada.

**La regla no necesita ningún umbral en segundos** — un número puesto a ojo es
como este repo ya se ha equivocado antes. La transcripción trae los papeles: si
está y no contiene ni un turno de quien llama, quien llama no dijo nada, y
cualquier nombre o resumen sacado de ese silencio es invención. Se cae también
`structuredData` **entero** (intento, zona, presupuesto): todo salió del mismo
silencio, y limpiar solo el nombre dejaba una segunda puerta abierta por
`_apply_voice_structured` — lo encontró un test, no una lectura.

Se conserva lo que hace que valga la pena devolver la llamada: **el número, la
duración y la razón por la que terminó**.

**Y el aviso sigue saliendo**, incluso cuando no queda nada que contar. La
guarda del webhook solo avisa si se guardó un turno o un resumen. En la llamada
del 18-sep el saludo de Clara **sí** es un turno guardado, así que ese aviso
habría salido igual; pero cuando VAPI manda la transcripción **vacía**, no hay
turno, el resumen se cae por inventado, y sin esta cláusula nadie se enteraría
nunca de que el teléfono sonó. El número es el lead entero.

Eso último lo destapó una mutación, no una lectura: el primer test escrito para
esta cláusula **seguía verde con la cláusula borrada**, porque incluía el
saludo. Hace falta un segundo test con la transcripción vacía para que la
guarda esté sujeta de verdad.

El aviso dice ahora lo que pasó —«Clara contestó y quien llamaba colgó sin decir
nada»— y deja de prometer una transcripción que no existe.

2.352 tests en verde. Tres mutaciones vistas en rojo y el fuente restaurado con
el mismo `md5` cada vez.

## [0.123.0] - 2026-09-18

### Corregido

**La declaración de IA dice lo que el sistema hace.**

El pie declaraba la narración sintética y **no las imágenes**. Desde que
`RENDER_ENGINE=bittrader` el 10-sep, las imágenes las dibuja
`fal-ai/flux/schnell`: `worker/pictures.py` es «fal.ai primero, Pexels
detrás», y en el carril generado **el stock no interviene**. La calle de la
pieza 74 se dibujó, no se fotografió — por eso salió una hilera inglesa.

Ahora dice **«Narrated with a synthetic voice. Images are AI-generated.»** y
«Narrado con una voz sintética. Las imágenes están generadas con IA.»

Esta frase ya había estado mal **en la dirección contraria**: decía
«Contains AI-generated visuals» cuando todas las imágenes eran fotografías con
licencia de Pexels, y se recortó con razón — una declaración que exagera es
una afirmación falsa en el canal de dos agentes con licencia. La nota que
quedó escrita decía que los visuales vuelven a la frase si algo llega a
dibujarlos. Algo los dibuja, y durante ocho días la frase se quedó corta.

La declaración **a las plataformas fue correcta todo el tiempo**:
`kind=GENERATED` manda `isAiGenerated` por Buffer a las tres redes. Lo que se
quedó corto es la mitad que lee una persona.

Cuatro tests nuevos exigen que se nombren **las dos cosas** que hace el sistema,
en **los dos idiomas**, y que la frase siga siendo corta para que se lea en vez
de pasarse de largo. Una de las mutaciones que los valida es **volver a la frase
que había en producción**, y enrojece.

## [0.122.0] - 2026-09-18

### Añadido

**Una calle tiene que decir dónde está.**

El tercer plano de la pieza 74 pedía *«a residential street lined with brick
homes, a single unbranded post with a blank sign slot»* y el motor devolvió una
**hilera inglesa**: ladrillo, vallas metálicas verdes, marcas viales
británicas. Se publicó bajo el nombre de una correduría de Colorado, en un
canal llamado Denver Home Story. El cartel estaba en blanco — la comprobación
que existía hizo su trabajo. **Nadie preguntó dónde estaba la calle.**

`unplaced_streetscape` es hermana de `readable_text_in_shot`: el prompt lo pide
y la comprobación lee la respuesta, en los dos idiomas.

**Lo estrecho está medido, no supuesto.** Sobre los 189 prompts de producción:

- 30 enseñan calle, hilera, barrio u horizonte — y **25 ya nombran Denver o el
  Front Range**. La regla pide lo que el escritor ya hace cinco de cada seis veces.
- Se marcan **5**, y **ninguno está en una pieza viva**: el despliegue no mete
  texto rojo nuevo en la consola de nadie.
- Un primer intento más ancho marcaba *«a residential contract document on a
  kitchen counter»*, que es interior. Un porche o un césped se ven igual en
  Denver que en Ohio: pedir la ciudad ahí rechazaría trabajo correcto sin cazar
  nada que un espectador pueda ver. **Lo que delata el sitio es la calle.**

### Corregido

**Un test que llevaba rojo seis horas de cada veinticuatro.** El rango `7d` de
analíticas son seis días de calendario más hoy **desde medianoche local**, no
168 horas rodantes, así que su ventana abre entre 144 y 168 horas atrás según
la hora. Un post de prueba a `-150h` caía dentro por la tarde y **fuera antes de
las 06:00**. Verde cada mañana, rojo cada noche; nadie había corrido la suite
en esa franja hasta esta. Pasa a `-120h`, que entra a cualquier hora — y no más
abajo, porque a `-100h` la ventana se tragaría la visita de `-60h` y el test
dejaría de decir lo que dice.

## [0.121.0] - 2026-09-18

### Cambiado

**El enlace de Instagram aterriza donde sí se lee.**

`/ig` — que no es un ajuste del perfil sino **una redirección nuestra** —
mandaba a `/start`. Las tres sesiones que llegaron de Instagram a esa página se
fueron con **0 % de scroll**. `/fall` es la página **mejor leída del sitio**:
**63 % de scroll medio** contra el 31 % de la portada, y ya lleva el formulario
de consulta debajo de la guía, así que no se pierde el camino al contacto.

El etiquetado no se mueve: `utm_medium=bio` es lo que distingue un clic del
perfil de un enlace del pie. Solo cambia Instagram; YouTube, TikTok y los tres
enlaces de socio siguen yendo a `/start`.

🔴 **Caduca el 1-nov-2026, y la caducidad es un test, no un comentario.** La
guía son doce sitios ordenados por la altitud a la que cambian sus álamos; en
noviembre describe algo que ya pasó. Un comentario que dice «revertir en
noviembre» es una regla que nadie ejecuta, así que `bioLinks.test.ts` se pone
**rojo en la fecha** con un mensaje que dice qué hay que decidir. A propósito
**no** se automatiza en `next.config.js`: una redirección que cambia sola es una
que nadie vuelve a leer, y lo que toca hacer ese día — volver a `/start` o
apuntar a la página de la estación siguiente — es una decisión de una persona.

## [0.120.0] - 2026-09-17

### Añadido

**La rotación sabe dónde vive.**

Doce temas en la rotación del escritor y **ninguno local**. La pieza que más
lejos ha llegado del canal — el **20 % de las vistas y el 68 % de los likes**
que TikTok nos ha dado, el **35 % de las vistas** de Instagram, y la única que
ha generado conversación — hablaba del otoño en Colorado, y **no salió de
esa tupla**. Y `/fall` es la página mejor leída del sitio: **63 % de scroll
medio** contra el 31 % de la portada, con 8 visitas.

Se añaden tres temas locales — `the_season_right_now`,
`altitude_and_your_house` y `colorado_weather_and_the_roof` — y los tres van
declarados `BOTH` y no `BUYER` **a propósito**. Las búsquedas que ya nos traen
gente en TikTok son «Aspen fall peak» y «Aspen current fall conditions»:
tráfico real, persona equivocada. Por eso dos de los tres hablan de **la casa
y no del paisaje**.

La regla de audiencia se mantiene: 12 de 15 temas llegan a quien vende, y la
prueba que lo exige (dos tercios) sigue en verde con margen.

### Corregido

**Ningún brief puede ofrecerse a mandarle algo a alguien.** Seis de los nueve
comentarios de aquel vídeo decían «Fall» porque el pie prometía entregar una
guía a mano. Contestarlos es trabajo que solo ocurre cuando una persona se
acuerda, y el noveno esperó tres horas. La guía **es una página pública**: un
brief puede apuntar a ella, nunca prometer una entrega. Un test lo vigila sobre
los quince temas y en los dos idiomas.

## [0.119.0] - 2026-09-17

### Corregido

**Un plano no puede pedir a alguien por su oficio.**

`PEOPLE_IN_PICTURES` nombraba todas las palabras demográficas que un modelo
usa —familias, parejas, niños, profesionales, hombres, mujeres— y **ningún
oficio**. La pieza 16 pedía *«a real estate agent reviewing documents at a
kitchen table»*, pasó el filtro del escritor, dibujó a un hombre de traje y
Buffer la publicó en tres plataformas la tarde del 17-sep.

- **Tres palabras: `agent`, `realtor`, `broker`**, con sus formas en español y
  en plural. Solo tres, y está **medido** sobre los 99 prompts guardados:
  `appraiser`, `inspector`, `contractor`, `buyer` y `seller` llegan en este
  canal como posesivos o abstracciones —«an appraiser's report», «a home
  inspector's clipboard», «fields for buyer comments»— donde no hay nadie en
  el encuadre. Añadirlas costaría cuatro prompts correctos y no cazaría
  ninguno. Una palabra entra aquí por describir a **una persona haciendo
  algo**, no por nombrar un oficio.
- El cambio rechaza **2 de 99** prompts guardados, y los dos con razón.
- Diez tests, en rojo con la mutación que quita las tres palabras.

## [0.118.0] - 2026-09-17

### Cambiado

**La despedida se dice donde todavía hay alguien.**

Se añadía al final del guion. Las curvas de retención de YouTube para este
canal dicen que el final está vacío: aguanta hasta el segundo 4 (pierde menos
del 9 %) y cae de **105 % a 60,6 % en el segundo 6,1** de un short de 13; el
**93,8 %** del público no sale nunca del reproductor. 6.100 visitas en 28 días
dieron **14** visitas a la página del canal (0,23 %) y 4 suscriptores.

- **Entra tras la frase que primero supera el 40 % de las palabras.** Y es la
  única superficie que este repo controla y que se ve: el motor **ignora
  `on_screen_text`** (el puente toma solo `visual_prompt`), y los subtítulos
  amarillos los transcribe **del audio**, así que lo hablado es lo que aparece.
- **Menos de tres frases se sigue añadiendo al final**: no hay medio.
- **Nunca parte una enumeración.** Caminar hacia delante esquivando
  continuaciones convertía el cambio en un no-op justo en el formato insignia
  del canal («Tres cosas… Primero… Segundo… Tercero»), donde toda costura
  posterior abre continuación; se usa la costura **aceptable más cercana** al
  objetivo y, en empate, la anterior.
- Nueve tests, en rojo con dos mutaciones distintas.

## [0.117.0] - 2026-09-17

### Corregido

**Un hallazgo del escritor no lo borra un botón.**

La consola se formaba su propia opinión de una pieza con `text_violations`, que
es el filtro de Fair Housing y nada más. El escritor hace **cuatro clases más**
de hallazgo — texto legible dentro de un plano, una narración en otro idioma,
una lista de planos que el modelo de imagen no sabe leer, y una cifra en
dólares que la calculadora no respalda — y ninguna sobrevivía, porque
`_refresh_violations` sobrescribía la columna con la respuesta de Fair Housing.

No era un problema de pantalla. `submit_for_approval` **recalcula los hallazgos
y luego decide con ellos**, así que pulsar «Enviar» en un borrador rechazado
borraba el rechazo y adelantaba la pieza a `needs_approval`. Y una pieza ahí,
sin hallazgos y sin vídeo, es exactamente la que `enqueue_generated` recoge:
una narración y seis imágenes pagadas por el plano que una persona ya había
rechazado.

Medido en la **pieza 74**, el 17-sep: rechazada por *«shot 4 asks for a
"monitor", which arrives with words written on it»*, parada en `draft`, a un
botón de distancia de pagarlo.

- **Una sola función, a la que se llega por dos caminos.** `stored_violations`
  arma el borrador desde las columnas y lo pasa por el **mismo**
  `_all_violations` que usa el escritor, así que la fila y el borrador no
  pueden discrepar sobre la misma pieza. El comprobador no se tocó: lo que
  cambió es quién lo llama.
- **Se arma sin validar, y es a propósito.** Una fila puede contener texto que
  una persona escribió por la consola; un guion un carácter más largo que el
  límite del modelo tiene que **comprobarse**, no convertirse en un 500 en la
  cara de quien intenta arreglarlo. De ahí `model_construct`.
- **Seis tests, cada uno visto en rojo con su mutación.** Dos mutaciones
  distintas: devolver `_refresh_violations` a `text_violations` deja en rojo
  exactamente los dos de las rutas (enviar y editar); devolver
  `stored_violations` a la opinión incompleta deja los seis. Los fuentes
  volvieron con el mismo `md5`.

## [0.116.0] - 2026-09-17

### Corregido

**Un vídeo terminado se le ofrece al panel tres veces, no una.**

La máquina de render termina un vídeo, lo sube y lee la respuesta del panel.
El 17-sep esa respuesta llegó corrupta dos veces en una tarde —
`SSLV3_ALERT_BAD_RECORD_MAC`, un registro TLS con el MAC mal — y lo mismo había
pasado una vez el 7-sep. Medido en el registro del propio obrero: **40 entregas
buenas, 29 trabajos fallidos por cualquier causa, y 3 de esos fallos en
`panel.deliver`**, la subida del vídeo terminado, todos con la misma traza en
`_receive_response_headers`: el cuerpo ya había salido de la máquina; lo que
nunca llegó entero fue la respuesta.

Para entonces la narración y las imágenes ya están pagadas, y `handle()` borra
la carpeta de trabajo en su `finally` en cuanto `deliver` levanta. Cada uno de
esos tres fue un render pagado a la basura, y el reintento que el panel
concedía pagaba la narración otra vez desde cero.

- **La subida se intenta tres veces**, tantas como `MAX_ATTEMPTS` le da al
  propio render, **releyendo el fichero en cada intento**: httpx toma el
  `Content-Length` del TAMAÑO del fichero, no de su posición (medido:
  `peek_filelike_length` sobre un descriptor ya leído sigue diciendo el fichero
  entero), así que un descriptor consumido por el primer intento declara el
  vídeo completo y manda cero bytes — una petición que nunca puede completarse,
  y que se reintentaría hasta gastar los tres. El test que discrimina asegura
  los BYTES que recibió cada intento, no el recuento; la versión obvia que abre
  el fichero una vez fuera del bucle pasa un test de recuento y cae en este.
- **Se reintentan los fallos de transporte y los 5xx** (un 502 de Cloudflare
  mientras el VPS reinicia es el mismo accidente). **Nada por debajo de 500**:
  400 es un cuerpo vacío, 413 demasiado grande, 422 un vídeo que el panel
  rechazó y ya marcó fallido, 409 un trabajo que nadie espera, y un 3xx sería
  una redirección que este cliente no sigue y el panel nunca envía. Los mismos
  bytes otra vez no responden a ninguno.
- **Al agotar los intentos sale la última excepción**, sea de transporte o de
  estado, y `handle()` sigue decidiendo `terminal` exactamente como antes:
  ninguna de ellas es un `verify.Rejected`. Nada por encima de `deliver`
  cambia. (La auditoría cazó la primera redacción, que decía «la original»
  mientras el código reasignaba en cada vuelta.)
- **Un rechazo después de un intento fallido se dice en voz alta**: la
  respuesta que se perdió pudo ser un 200, el panel tiene el vídeo y el trabajo
  está hecho. El panel rechaza la segunda subida ANTES de leer el cuerpo, así
  que desde el obrero eso se ve casi siempre como una escritura rota y a veces
  como un 409; los dos casos llevan el mismo aviso. Ni se pierde ni se duplica
  nada (`/fail` también rechaza un trabajo que nadie tiene), pero un «failed» a
  secas para un vídeo que está en la cola de aprobación manda a alguien a
  renderizarlo otra vez. Hacerlo exacto exige un endpoint de estado en el panel,
  que hoy no existe; queda anotado.
- **La espera entre intentos es real y está entre intentos**, no después del
  último: un test la mide, porque el que solo la anula pasaría con una
  implementación sin espera.
- Cada intento queda en el registro con su número y su causa. **El reintento no
  arregla el enlace, lo mide**: una semana de esas líneas dice si el fallo es
  pasajero (los reintentos entran) o estructural (fallan los tres).

Nada cambia en el backend ni en la interfaz; el obrero vive en `worker/` y se
despliega aparte, en la máquina de render.

## [0.115.0] - 2026-09-17

### Corregido

**Nada en el encuadre lleva texto legible.**

Un short publicado enseñaba un **cartel de RE/MAX**: el logo del globo, el
nombre de un agente de esa correduría, dos teléfonos y «Independent member
broker». No era una imagen inventada — era un clip de archivo real, nítido,
dentro de un anuncio que tiene que identificarse como Engel & Voelkers. La
regla 6.10 exige que la publicidad no induzca a error.

La otra mitad es menor y constante: el modelo de imagen se inventa las letras.
«FOIR SALE». Un «SOLD» impreso encima de un «...ALE». Un logotipo ilegible
sobre un nombre que no existe.

Medido sobre las once piezas publicadas cuyo plano pide un cartel, sacando el
fotograma de esa escena exacta: **una con marca ajena, tres con letras
inventadas, siete correctas.**

- La causa estaba en nuestras instrucciones, que ofrecían «a document, a
  for-sale sign» como ejemplos de **buen** plano. El modelo hacía lo que se le
  pedía.
- Ahora se prohíbe el texto legible en el encuadre, se dice cómo pedirlo — un
  cartel **en blanco y sin marca** — y **una comprobación lee la respuesta**.
- El objeto se permite y el texto encima no: prohibir los carteles habría
  rechazado 82 de los 180 planos en producción.

**Lo que esto NO arregla:** el cartel de RE/MAX vino de un clip de archivo, y la
elección del clip la hace el motor externo. Cambiar el plano lo hace menos
probable, no imposible.

## [0.114.0] - 2026-09-17

### Corregido

**Todo anuncio nombra la correduría, y ahora la pone el código.**

Colorado exige que la publicidad inmobiliaria identifique a la correduría de
forma clara y visible. Había un ajuste para ello, una puerta de publicación que
leía el ajuste, una tarjeta final que el montador quemaba en los últimos
segundos y un prompt que le pedía al modelo que firmara. El 17-sep, de las
veinticuatro piezas vivas, **cuatro no la llevaban en el caption y tres de
ellas no la nombraban en ningún sitio**. La cuarta la sigue llevando quemada en
el vídeo, de antes del cambio de motor.

La puerta comprobaba que el **ajuste** estuviera relleno, que es un hecho
distinto de que el **anuncio** la lleve. La tarjeta final era la parte que de
verdad funcionaba, y dejó de funcionar el 10-sep, cuando los vídeos pasaron a
montarse con un motor externo al que nunca se le manda la línea. Quedaba el
caption, donde salía cuando al modelo le daba por escribirla.

- La línea la añade ahora el código, debajo del enlace y encima del aviso de
  voz sintética: un caption se corta a las dos líneas y una identificación a la
  que nadie baja no está a la vista. (El prompt pide captions sin etiquetas y
  nada lo comprueba; si algún día el modelo las escribe, la línea quedaría por
  debajo. Anotado.)
- La puerta de publicación lee el anuncio, no la fila de ajustes, y rechaza una
  pieza que no nombra a nadie por muy llena que esté la página de Ajustes.
- Una misma correduría se escribe de tres formas según la mano — el registro de
  la Comisión dice «Voelkers», esta instalación dice «Völkers», y los captions
  han llevado las dos. Las tres cuentan. Plegar solo la diéresis no bastaba y
  habría rechazado la grafía registrada; lo cazó un test antes de salir.
- Sin línea en el registro, el escritor ya no gasta una llamada al modelo.

Nada publicado hasta hoy se queda sin identificar. Las doce publicadas cuyo
caption no la nombra son todas anteriores al 10-sep y llevan la correduría
quemada en el vídeo, comprobado fotograma a fotograma una por una; el resto la
lleva escrita en el caption.

En una pieza **generada** la pone el código. Un clip filmado y subido a mano no
pasa por el escritor, así que su caption la tiene que escribir la persona; la
puerta lo rechaza si falta y ahora lo dice en vez de callarlo.

## [0.113.0] - 2026-09-17

### Añadido

**Un rechazo con motivo se convierte en una orden de trabajo.**

Rechazar una pieza escribía una frase en una columna que nadie leía nunca.
Cuatro piezas se rechazaron por la misma llamada a la acción ausente en tres
días — 66, 70, 71 y 73 — y la quinta salió igual. Ahora cada rechazo se
registra con una instantánea de lo que se rechazó, y un barrido lo relee antes
de escribir ningún borrador nuevo.

El barrido toma la acción más barata que responda a la queja: rehacer el vídeo
cuando la narración ya dice la dirección y solo el vídeo era viejo, devolverle
la despedida cuando la perdió, pedirle al modelo que corrija su propio borrador
cuando el problema son las palabras, o decir que no hay nada automático y
dejárselo a una persona. Los topes son pequeños porque cada vuelta es un cargo
real: **una corrección por rechazo, dos por pieza, tres por agencia y día**, y
después un correo al operador.

**Las palabras del revisor son dato, nunca instrucción.** Viajan entre
comillas, recortadas, bajo el mismo sistema que gobierna un primer borrador, y
todo lo que vuelve pasa otra vez por el filtro. Si el modelo escribe una
dirección web o un teléfono se le pide una corrección más nombrándolos, y si
insiste el borrador se descarta: uno de los rechazos reales lleva el dominio
dentro, y copiarlo al caption sustituiría nuestro enlace con seguimiento y
semilla por uno tecleado por un modelo.

**Lo que el escritor aprende, a la vista.** Un motivo que nadie pudo colocar y
sobre el que el modelo actuó limpiamente se convierte en guía permanente, que
entra en todos los borradores futuros. Cinco como máximo, solo desde motivos
sin puerta mecánica propia, y con un botón de Olvidar en la consola junto a la
pieza de la que salió.

### Corregido

**Una edición del guion pide un vídeo nuevo.** La narración se materializa una
sola vez y no se muestra en ningún sitio, así que corregir una cifra y pulsar
rehacer devolvía un vídeo diciendo todavía la vieja, con los subtítulos
incluidos porque se transcriben del audio. Acotado: solo cuando cambia el
guion, solo si hay vídeo que reemplazar, y nunca sobre una pieza rechazada, que
es del barrido.

**El botón «Rehacer» sacaba a una pieza rechazada de su propio estado** y la
dejaba con un vídeo nuevo en `rejected`, de donde no salía sin un UPDATE a
mano, porque la entrega del render solo sube `draft → needs_approval`.
Preexistente; ahora los tres caminos que rehacen un vídeo comparten el mismo
ayudante.
## [0.110.0] - 2026-09-17

### Corregido

**Los vídeos vuelven a decir la dirección en voz alta.**

La despedida hablada se escribía en `scenes.narration` desde el 2-sep y el
motor de render lee `script`, que no la lleva. El respaldo que la habría
salvado nunca se alcanzaba. Medido antes de tocar nada: desde el 10-sep toda
pieza generada dice el dominio en la narración y no en el guion, y ocho
fotogramas de la pieza 72 terminan en las últimas palabras del guion. Ender
rechazó cuatro piezas por esto — 66, 70, 71 y 73 — en tres días.

**Una edición del guion ya llega al vídeo.** La narración se materializaba una
sola vez al escribir el borrador, no se muestra en la consola, no se puede
editar, y «Rehacer el vídeo» rehace desde el plan guardado. Corregir una cifra
mal y rehacer devolvía un vídeo diciendo todavía la cifra vieja, con los
subtítulos incluidos porque se transcriben del audio.

### Añadido

**El clasificador ve las parejas que buscaron el mismo enlace.** Dos visitas
desde dos ciudades sobre el mismo enlace en menos de un minuto, ninguna de las
cuales se desplazó, pulsó nada ni empezó el formulario, son comprobadores de
enlace. La pareja más ajustada medida está a **24 milisegundos**, Nueva York y
Denver, sobre el mismo vídeo. No hay lista de ciudades a propósito: una sala de
máquinas puede tener dirección de Denver, y las visitas reales de Denver quedan
fuera por las condiciones de la regla, no por su nombre.

## [0.109.0] - 2026-09-16

### Añadido

**La visita que vino de una sala de máquinas, y el vecino que no.**

De las **ocho** sesiones que han empezado alguna vez el formulario de contacto,
**siete eran infraestructura**: Clonee, Boardman, Prineville, Forest City,
Luleå y Springfield, con 38 a 41 eventos cada una y **cero scroll**. Más
Council Bluffs (9 sesiones) y Ashburn (3), llegando con un solo evento y sin
referente. Todas quedaban en `unknown`, así que cada número del embudo las
contaba como personas.

**La octava era nuestro propio Playwright.** Sesión 208, The Pinery, el 15-sep.
Lleva `traffic_class = 'test'` con la razón «playwright verificacion formulario
15-sep», escrita por la sesión que lo ejecutó. Leyó la portada hasta el 75%,
resolvió la calculadora en **$374.000** y empezó el formulario a los 48
segundos — que es justo el aspecto que tendría un interesado real, y por eso
engaña a quien consulta `form_started_at` sin leer también `traffic_class`.

Ese error se cometió aquí el 16-sep y se reportó como hallazgo antes de
detectarse. **Nadie de fuera ha tocado nunca el formulario.** El cero era cero
antes de ir a mirar.

El clasificador nuevo exige **ciudad de centro de datos Y cero scroll**, y solo
escribe encima de `unknown`.

**La lista es corta a propósito**, y separa lo medido de lo esperado. Dublín,
San José, Chicago, Nueva York y Mountain View **no están**: alojan nube
enorme, y también viven cientos de miles de personas, algunas de las cuales se
mudan a Denver. Boydton queda fuera aunque sea región de Microsoft, porque sus
cuatro visitas aquí llegaron al **100% de scroll**.

La asimetría decide cada caso: **con cero leads**, un `automated` falso tira la
única clase de fila que importa; un `unknown` falso solo ensucia un
denominador.

### Corregido

**Luleå está guardada en nuestra base como `LuleÃ¥`.** Los bytes son
`4c756c65c383c2a5`: la `å` leída como Latin-1 y reescrita como UTF-8. Es un
defecto real en cómo se decodifica la cabecera de ciudad de Cloudflare, y
afecta a **toda** ciudad con nombre no ASCII. Se emparejan las dos grafías a
propósito: solo la correcta daría una lista que parece bien y no captura nada;
solo la rota dejaría de funcionar el día que se arregle la cabecera.

### No hecho, y por qué

**Una regla que se pidió, se midió y no se implementó.** Marcar como
`automated` cualquier sesión de un evento y cero scroll.

De las sesiones que habría capturado, **unas treinta y seis son del área de
Denver** — Aurora, Denver, Parker, The Pinery, Wheat Ridge — y **trece de ellas
llegaron dentro de la app de Facebook**, cosa que no hace ningún rastreador ni
ninguna herramienta nuestra.

**Lo que son no se puede zanjar.** Algunas somos casi seguro nosotros: antes de
que existiera `?eko_qa=1` no había forma de distinguir nuestro navegador del de
un extraño, y estamos en la misma área. Otras, sobre todo las de dentro de la
app, vienen del compartido del 11-sep. Esa incertidumbre **es** el argumento:
`unknown` es la etiqueta honesta para una fila que nadie puede identificar, y
marcarla como `automated` convertiría una suposición en un dato — uno que haría
que el 30-sep se leyera mejor que la verdad. La métrica que importa ya las
excluye al exigir 50% de scroll: la regla habría costado el diagnóstico sin
comprar nada.

## [0.108.0] - 2026-09-16

### Añadido

**El número que prometía el vídeo, en la página donde aterriza.**

Once Shorts apuntan a `/calculator` y cinco dicen en voz alta *«$2,600 a month,
going from $40,000 saved…»*. Los dos campos de dinero empezaban **vacíos**, así
que la cifra solo aparecía si el visitante la escribía. De las 28 sesiones que
YouTube ha mandado, **23 fueron de un solo evento y 0% de scroll**: les
prometieron una respuesta y encontraron un formulario.

`/calculator` lee ahora `rent`, `savings` y `credit` del enlace, con las mismas
reglas que usan sus propios campos. Verificado de punta a punta contra la
caption real: `?rent=2600&savings=40000` muestra **$343,000**, exactamente la
cifra que nombra la caption.

Nunca inventa la cifra de ahorros. Un campo de ahorros sin tocar significa
«todavía no», y un cero daría un precio suelo que nadie pidió; un enlace que
solo lleva `rent` rellena solo `rent`. Sin parámetros, la página se comporta
exactamente como antes.

**Tres enlaces cortos para poder agradecer a quien comparte.** `/n`, `/r` y `/e`
llevan `utm_source=partner` y nombran a la persona. El 11-sep alguien publicó el
sitio en Facebook y trajo 26 sesiones reales del área de Denver, el mejor día
que ha tenido la página, y **nadie sabe quién fue**. La etiqueta es el nombre de
pila y no la inicial: el objetivo es que alguien lea el desglose semanas después
sin una tabla de equivalencias.

**`/sitemap.xml` y `robots.txt`.** El sitemap daba 404, así que la página a la
que apunta todo el embudo no estaba en el índice. Lista las cinco páginas
públicas derivadas de `PUBLIC_PATHS` — la misma constante que usa el middleware
— y no de una segunda lista a mano, que es como una URL `/brief/<token>` acaba
publicada a todos los rastreadores. Si Cloudflare deja pasar la línea `Sitemap:`
hay que leerlo del fichero **servido**, nunca del fuente.

### Corregido

**El desplazamiento que no desplazaba.**

`scrollIntoView({ behavior: "smooth" })` **no hace nada, y no lo dice**, en un
navegador con el desplazamiento suave desactivado. Medido en producción el
16-sep, Chrome 152 en macOS, con `prefers-reduced-motion` en **falso**, así que
la rama que ya contemplaba movimiento reducido no lo cubría:

```
window.scrollTo({ top: 600, behavior: "smooth" })  ->  scrollY 0
window.scrollTo({ top: 600, behavior: "auto"   })  ->  scrollY 600
el.scrollIntoView()                                ->  scrollY 954
```

En ese navegador **todo v0.102.8 era inerte**: la cifra se dibujaba 271px por
debajo del borde de la ventana y la página no se movía — el fallo exacto que
v0.102.8 existía para terminar. No es la mayoría de visitantes, pero sí todo el
que tenga la opción apagada, y es **el navegador desde el que esto se
verifica**, que es como un arreglo que funciona se reporta roto y uno roto se
reporta bueno.

Ahora se pide el desplazamiento suave y se comprueba 150 ms después si algo se
movió de verdad; si no, salta. Cualquier movimiento cuenta como que la persona
ha tomado el control.

## [0.107.2] - 2026-09-16

### Corregido

**Un timbre que nadie había conectado a la cuerda.**

`app/services/brief_activity.py` define `notify_opened`, `notify_progress` y
`notify_finished`, las documenta con cuidado —*«no es espiar, es para no estar
preguntando cómo van»*— y **no las llamaba nadie**. Medido el 16-sep sobre todo
`backend/`: las únicas referencias fuera del propio módulo eran dos tests de sus
ayudantes puros (`summarise`, `should_ping_progress`) y dos listas de exención
que nombran `brief_activity.py::_say`.

Se había desplegado el 13-sep y tanto las notas como la memoria del proyecto
decían que sonaba. **Probar el ayudante no prueba que alguien tire de la
cuerda** — la misma forma que el fichero de alertas que no leía nadie.

Ahora lo toca la ruta, con las tres reglas que el módulo ya pedía por escrito:

- **La apertura suena una vez y nunca más**, atada al mismo `opened_at` que ya
  significa eso. Y después del commit: tocar antes anunciaría una apertura que
  una transacción revertida dice que no ocurrió.
- **El punto de control se coalesce** con `should_ping_progress`, leído sobre el
  `answered_at` anterior al guardado. La página autoguarda a los 1.200 ms; sin
  la puerta, una sesión de trabajo son cuarenta timbrazos.
- **«Terminado» es solo la pulsación deliberada.** Un autoguardado no puede
  decirlo nunca: es el único mensaje por el que merece la pena interrumpir un
  día, y mandarlo sobre quien todavía escribe lo vacía de sentido. Y una
  pulsación no es además un punto de control — dos avisos por un guardado es
  justo la inundación que el módulo existe para evitar.

El aviso **por correo**, que lleva las respuestas, siempre estuvo cableado y no
cambia. Telegram es el timbre; el correo es la carta.

Seis tests nuevos, todos **a través de la ruta HTTP** y afirmando sobre
`send_operator_telegram` — el último punto antes del cable—, porque un test
unitario del ayudante es exactamente lo que no vio esto. Cuatro mutantes
verificados: dejarlo huérfano otra vez mata **4**, que un autoguardado diga
«terminado» mata 3, quitar la coalescencia mata 1, y tocar en cada carga mata 1.
Suite backend **2.036/2.036**.

## [0.107.1] - 2026-09-16

### Corregido

**El botón que decía «he terminado» no se podía pulsar.**

El botón *Enviar respuestas* de `/brief/<token>` estaba condicionado a
`disabled={saving || !dirty}`. La página autoguarda 1.200 ms después del último
toque y pone `dirty = false`, y una página recién cargada tampoco está sucia —
así que el botón nacía muerto y, tras cada edición, vivía alrededor de un
segundo.

Medido el 16-sep-2026: entre el arranque del contenedor a las 18:14 UTC y el
mensaje de Natalia —*«I did send it press» / «It only did save»*— hubo **un GET
sobre su hoja y cero POST**. No estaba confundida: el botón realmente no hacía
nada.

**Sus respuestas nunca estuvieron en peligro**, porque las tenía el
autoguardado (siete campos, `answered_at` del 15-sep). Lo que no llegó nunca fue
la señal que ese botón existe para dar.

`!dirty` es la condición correcta para un botón que significa *guarda mis
cambios*, y este significa **«he terminado»** — algo que una persona puede decir
de respuestas que escribió ayer, o de una hoja que leyó y a la que no tenía nada
que añadir. El docstring de `PartnerBrief` ya lo decía: distinguir «no la ha
leído» de «la leyó y no tenía nada que decir» es justo para lo que existe
`opened_at`. La única razón honesta para rechazar la pulsación es que ya haya
una escritura en vuelo.

**Y la palabra con la que responde.** Arreglar solo el botón habría dejado la
otra mitad: una pulsación deliberada aterrizaba en el mismo «Guardado» que el
autoguardado llevaba un segundo mostrando, así que incluso un botón que
funcionara parecía haberla ignorado — y una pulsación que parece ignorada se
vuelve a pulsar. Ahora dice **«Enviado — gracias»**, que es un estado distinto y
se retira en cuanto se toca algo más.

La decisión vive en `frontend/lib/briefSend.ts`, función pura, con
`frontend/lib/__tests__/briefSend.test.ts` cubriéndola. Tres mutantes
verificados: restaurar `!dirty` mata 3 tests, quitar el estado «enviado» mata 1,
y degradar la prioridad del fallo mata 2.

## [0.107.0] - 2026-09-16

### La ventana bajo la que se encoló un post puede cambiar

`_from_when` decide la fecha de una pieza **una sola vez**, al crear la fila, y
hasta hoy nadie volvía a mirar. Una `publish_window_start` escrita o corregida
después de que el post llegara a Buffer no cambiaba nada.

Lo que eso dejó en el calendario el 16-sep-2026:

- las piezas **42 y 44** ocupaban el 18 y el 19 de septiembre en los tres
  canales, **diez y dieciséis días antes de que abriera su propia ventana**
  (28-sep y 5-oct). Las dos son piezas de calculadora: permanentes, buenas
  cualquier semana;
- la pieza **24**, de colores de otoño, con ventana del 19 al 30 de septiembre,
  tenía hueco **solo en Instagram**. YouTube y TikTok la rechazaron con
  `LimitReachedError` porque esos diez huecos estaban gastados. La 25, Guanella
  Pass, perdió YouTube igual.

Las piezas que llevan ventana son las que caducan. Las sentadas en su semana
eran las que no caducan nunca.

### Añadido
- `realign_windows` devuelve un post encolado a un hueco **dentro** de su
  ventana, con las mismas dos funciones que usa el camino de creación
  (`_from_when` + `next_free_slot`), así que aterriza donde habría aterrizado si
  la ventana hubiera estado ahí desde el principio. Corre en cada tick, antes de
  que nada nuevo pida hueco.
- **Libera una fecha, no un hueco de Buffer**, y la diferencia importa: los diez
  de Buffer son una cuenta de posts programados, no de días. Un post movido del
  18 al 28 sigue siendo uno de los diez, y esa cuenta solo baja cuando un post
  **sale**. Lo que gana la pieza 24 es aterrizar el 19 —el día que abre su
  ventana— en cuanto drene el primer envío, en vez de caer donde quede. El
  coste: la 44 retiene un hueco de Buffer hasta el 5 de octubre en vez de
  soltarlo el 19 de septiembre.
- El post se **lee de Buffer antes de moverlo**. Un pie corregido a mano no lo
  pisa un cambio que solo iba de una fecha.
- Las vistas de **TikTok** quedan registradas por primera vez: 24 vídeos, 3.751
  vistas, `source='manual'`, unidas por id de vídeo. No existe lector para
  TikTok ni Instagram —solo la ruta manual— así que hasta hoy todo el alcance
  medido de este canal era el de YouTube y nada más.

### Decidido, no omitido
- **Una ventana ya cerrada se deja donde está.** No hay dónde moverla dentro, y
  arrastrarla al siguiente hueco libre sería inventarle una fecha que la pieza
  nunca pidió. El reconciliador la publica y una persona decide si debía salir.
- **Una pieza sin ventana no se toca jamás.** Las de calculadora son permanentes
  a propósito, y permanente quiere decir ahora.
- **Un post cuya hora ya pasó es asunto del reconciliador.** Moverlo sería
  reescribir la historia en vez de la cola: Buffer puede haberlo enviado ya y
  este tick todavía no ha preguntado.

## [0.106.0] — 2026-09-16

### Added
- **The calculator answers first.** Until today nothing in content generation
  had ever called the calculator — `app/api/v1/content.py` said so in its own
  comment — so every dollar figure arrived as prose and the first thing to
  check it was a person clicking approve. After v0.104.0 that meant a
  rent-vs-buy piece could only be approved if somebody wrote its
  `calculator_check` by hand, which is what happened to pieces 41, 43, 45 and
  52-56 on 15-sep-2026, one at a time, by SQL. A gate with no supply behind it
  does not stop bad content; it stops content — and this is the family that
  produced **72% of the channel's views**.

  `app/services/content_calculated.py` computes the figure from
  `calculator.build_snapshot` first, hands it to the model in the brief, and
  records the INPUTS in `calculator_check` so the gate recomputes rather than
  agreeing with a record. Twelve pieces: six rents × two series — the five-year
  net (the series that was pulled, now at the assumptions the page actually
  uses) and the price ceiling.

- **The number never passes through the model.** The four lines of screen text
  are written by the same code that asked for the figure, exactly as `_CTA` has
  always kept the URL out of the model's hands. The reason is stronger here: a
  dropped character in a link is a dead click; a wrong digit in a figure is a
  promise the page refuses to repeat.

- `CONTENT_CALCULATED_EVERY` (default 2) sets how many of every N generated
  pieces come from that rail. 0 turns it off entirely.

### Changed
- **The figure check reads everything a figure reaches a person through.**
  `content_figures.claimed_text` is now the single definition of which fields
  count, used by the approval gate and by the writer: hook, caption, script,
  narration and **on-screen text**. The five videos that were pulled said their
  wrong number *on screen* — a caption edit away from a gate that read only the
  hook and the caption. Measured against all 70 production pieces, widening it
  newly blocks **none**.

  The script is in there after being left out of the first draft on the
  reasoning that `worker/spoken.py` turns "$450,000" into words before anybody
  hears it. That is backwards: the conversion is what makes a person *hear* the
  claim.

- **The writer checks its own figures before a piece leaves as anything but a
  DRAFT**, through the same single-rewrite path the Fair Housing filter uses.
  On the prose rail there is no record, so any dollar figure is unexplained —
  which is the correct reading of `_SYSTEM`'s standing "never invent numbers",
  and the first thing that has ever read the answer.

- The prose rotation counts only prose pieces (`content_topics.prose_index`).
  Counted over every generated piece, with one calculated piece between every
  two prose ones, `TOPICS[n % 12]` would advance in twos and visit six of the
  twelve topics for ever.

## [0.105.0] — 2026-09-15

### Added
- **A post that went out and is no longer visible says so.** The owner set
  pieces 52-56 to private because their figures did not reproduce; the rows
  kept reading `published` with a live `external_url`, so the count said
  twenty-three published where five could not be opened by anybody, and the
  follow-up comment pointed at a page from a video nobody can watch.

  `status` stays PUBLISHED, which is true and is about the past — rewriting it
  would lose that these five were public for three days carrying a wrong
  number. `withdrawn_at` is the second fact, the one about the present.

  **It is detected, not typed in, and the detector already existed.** The
  docstring of `fetch_youtube_stats` has said since it was written that "a
  video that was deleted or made private comes back as a 200 with an empty
  `items`". The metrics loop visits every published video every six hours,
  received exactly that answer forty times over three days, and recorded it as
  "no data" rather than as the fact it is. It was holding the evidence and not
  writing it down.

  Only when the batch came back with something. An empty answer is what a spent
  quota, an unreachable host and a referrer-restricted key all return, and
  marking the whole catalogue withdrawn because a key expired would be far
  worse than the problem being fixed. A video made public again stops being
  marked, and the stamp is when we first could not see it — not when we last
  looked.

  Per publication, not per piece: the same piece is private on YouTube and
  still live on TikTok.

### Fixed
- **The two exits in the consult form that recorded nothing now record why.**
  `handleSubmit` returned silently when there was neither phone nor email, and
  when Turnstile had not resolved. That gap is precisely why "zero submits,
  zero errors" could not be told apart from "nobody pressed send" — and it is
  not hypothetical: if the widget ever failed to resolve, every visitor would
  see an error, nobody could submit, and the funnel would read exactly as it
  does on a quiet day. A wall that measures as silence is the one kind of
  outage nobody goes looking for.

## [0.104.0] — 2026-09-15

### Added
- **A dollar figure in a piece has to be one the calculator can account for,
  or the piece cannot be approved.** On 12-14 September five videos went out
  saying "Renting at $2,600 a month? — Buying is ~$21,000 ahead in five years."
  The calculator their own caption links to answers **$52,210** for that rent.
  Somebody who watched, clicked through and typed their rent would have been
  shown a number two and a half times larger than the promise they had just
  been made. The owner caught it by watching them and set all five to private.

  The figures were not invented: $21,000 reproduces at a flat **2%** annual
  appreciation, against the **3.75%** the page uses. That is the worse outcome,
  because "wrong" and "right under assumptions nobody recorded" are
  indistinguishable from outside.

  The root cause is one line long: **nothing in content generation has ever
  called the calculator.** `app/services/calculator.py` is imported by
  `capture.py` and `lead_notify.py` and by nothing else. The numbers arrive as
  prose from a model, so approval is the first and only moment the claim and
  the arithmetic are in the same room. `docs/content/calculator-consistency.md`
  has required recording the inputs since 14-sep-2026; it was prose, and
  nothing read it.

  **The wording is checked, never the paperwork.** Each figure in the approved
  text must be an input that was recorded, something the calculator computed
  from it, or the difference between the same field across two recorded
  scenarios — which is how "doubling your down payment adds $35,000 to the
  price" is said when the real difference is $34,638. A record that agrees with
  itself while disagreeing with the hook above it fails, because a record
  agreeing with a record is the exact shape of the bug.

  Differences are taken within one field only. Allowing a price minus a monthly
  payment would manufacture an explanation for a number nobody computed, and
  with enough scenarios it would explain nearly anything — a gate that cannot
  be failed is decoration.

  The tolerance is read off the claim's own trailing zeros: `$361,000` for a
  computed `$360,794` is honest rounding, `$21,000` for `$52,210` is not. Capped
  at the nearest thousand, and the cap is load-bearing — `$40,000` divides by
  ten thousand, and reading that as "anything from 35,000 to 45,000" would make
  every savings figure unfalsifiable.

  A number that is deliberately not from the calculator — a transfer tax, a
  recording fee — goes in `literal`, one at a time: an escape hatch nobody takes
  by accident. The record is written and read through the existing edit route,
  because a lock with no key is not a gate, it is an outage.

  Checked against production: the five hidden videos are all refused, and the
  six pieces in flight (40, 42, 44, 46, 47) all pass, each at the $60,000
  savings they were evidently written against.

## [0.103.0] — 2026-09-15

### Added
- **The landing page's traffic is classified after the fact, not only on
  arrival.** Every one of the 193 sessions on record read
  `traffic_class = 'unknown'`, because the classifier that runs at ingest knows
  three things: the explicit QA UTM pair, `navigator.webdriver`, and nine
  user-agent signatures. A network rendering a link preview announces none of
  them — it opens the link in a real browser, executes our JavaScript and writes
  a row indistinguishable from a person's.

  What gives them away is the clock. Nine sessions landed between **one and
  thirty-one seconds** after the very publication they were tagged with, in
  pairs, from Clonee and Boardman — AWS Ireland and AWS Oregon. On a channel
  with four subscribers, nobody watches a video and clicks through in one
  second.

  The rule needs both hands: near the publication **and** having done nothing at
  all. The window alone would file the first real viewer of a fast-travelling
  post as a machine, and that is the error worth avoiding — the whole point is
  to stop miscounting people. Control on the same data: of every session inside
  the window, exactly one had done something, and it keeps its `unknown`.
  It has to run late, too. At the moment the beacon lands, a preview fetch and a
  reader who has not scrolled yet are the same row, so the sweep is not a
  shortcut — it is the only place the evidence exists.

- **A browser can say it is ours, once, and keep saying it.** `?eko_qa=1` marks
  the device in `localStorage`; `?eko_qa=0` undoes it. Of the 193 sessions, 104
  came from Parker, Denver, Aurora and The Pinery — the two agents, and us. The
  obvious fix is to drop those cities and it is wrong twice over: a city is not
  an identity, and Denver is exactly where the real customers are. The undo is
  not decoration either — without it, tapping the link on a personal phone would
  discard that phone's traffic for good.

  It outranks `webdriver`, which is the sharper signal about the client and the
  wrong answer about the person: our own Playwright runs are ours before they
  are machines. Under Global Privacy Control nothing is marked at all; the
  privacy signal outranks our convenience.

### Changed
- **The traffic card reports the visits that left no trace of a person.** One
  `page_view`, no scroll, no click, nothing typed: 88 of 193, and not one of
  them had touched the CTA, the phone or the form. Counted beside the total
  rather than subtracted from it, because the row does not prove who was
  there — part of it is crawlers and part of it is us looking at the page for
  two seconds. What it does prove is that the number above it was never a count
  of people, and until today it was read as one.

## [0.102.9] — 2026-09-15

### Fixed
- **The follow-up comment now goes where the caption goes.** Until today it used
  the configured address for every piece — the bare root, which routes to the
  social hub — so *every* comment pointed at `/start`, a menu asking "what brings
  you here?". The caption directly above it pointed somewhere else: pieces 40, 42
  and 44 name `/calculator`, the autumn pieces name `/fall/1`–`/fall/4`, piece 69
  names `/contact`. One video, two destinations, and invisible in the report
  because both arrive tagged. Somebody who had just watched thirty seconds to get
  a mortgage figure was asked to choose a path instead of being given the figure.

  The rule is not "calculator pieces go to the calculator" — a rule per piece
  type is a rule that gets a type wrong. It is **whatever the approved text
  names**, which is already the principle `with_platform_utm` documents: *the
  approved text chooses the destination*. The test named
  `the comment lands where the caption lands` has always been the right idea; it
  was checking the configured address, which is not where the caption lands.

### Added
- **A full Buffer queue now says so, once.** On the transition into the wait, not
  on every fifteen-minute retry — ninety-six notices a day per platform is noise
  nobody reads, which is the same outcome as no notice, reached more expensively.
  Nothing is lost while it waits and it recovers by itself; this is the half that
  makes PENDING safe, because a piece that stops in silence is what let 33, 34
  and 36 die unnoticed.

### Why the finder moved
- `_first_site_link` and `_tag_site_link` are now shared by `with_platform_utm`
  and the new `link_the_text_chose`. Two callers need the same answer to "which
  link did the approved text choose", and two matchers drift the first time
  either destination moves — the same reason `caption_carries_link` asks this
  module instead of writing its own regex. The refactor is behaviour-preserving:
  all 128 existing publisher tests passed before anything new was added.

## [0.102.8] — 2026-09-15

### Fixed
- **On a phone, the calculator's answer appeared where nobody could see it.**
  Measured against production on a 390×844 screen: tapping the two presets
  leaves `window.scrollY` at **0** while the figure lands at **1,073px** — 229
  past the bottom of the screen. The page does not move, so as far as the person
  holding the phone is concerned, nothing happened. The funnel says the same
  thing from the other side: of **43** sessions on `/calculator` in 28 days,
  **32 never scrolled at all**, and **27 of those 32 did interact**. They
  tapped, nothing visibly changed, and they left without ever seeing the number
  the video had promised them. Only **8 of 43** ever reached the 33% mark where
  the invitation to talk sits, and **none** of the 43 clicked it.

  The result now comes into view the first time it appears. Three conditions,
  each earning its place: once per page load, never when the figure is already
  on screen (the wide layout puts it beside the inputs), and never while a text
  field has focus — the savings field sits *above* the result, so scrolling
  would pull what somebody is typing off the screen. That last case also does
  not spend the one turn, so the tap that blurs the field still gets it.

### Changed
- `NEXT_PUBLIC_LANDING_BROKERAGE` now reads **Engel & Völkers**, matching the
  captions corrected the same day. The site and the videos had drifted apart
  again; a previous release aligned them on purpose and this restores that. The
  page's own content about **Aspen & Snowmass as one of their markets** is
  untouched — that is true and stays.

### Why the rule lives in `lib/`
- `resultInView` is a pure function with its own tests. This app has `vitest`
  and no DOM, so a decision left inside the effect could not be checked at all,
  and four conditions that nothing checks are four conditions that drift.

## [0.102.7] — 2026-09-15

### Fixed
- **A piece is no longer handed to Buffer weeks before its window opens.**
  Buffer holds **ten** scheduled posts per channel and refuses the eleventh with
  `LimitReachedError`. The refusal arrives *per platform*, so a full queue did
  not stop the rail — it shredded it. Measured in production on 15-sep-2026:
  Instagram sat at ten of ten with posts booked out to 26 October, pieces 33, 34
  and 36 were refused on all three channels, and 37 and 38 went out on fewer
  channels than they were approved for. `CONTENT_SCHEDULE_HORIZON_DAYS` (10)
  keeps the far end of the queue at home, where it costs nothing. A piece with no
  window at all — the calculator ones are permanent — is unaffected.
- **A full queue leaves the platform PENDING, not FAILED.** `FAILED` is terminal
  for a platform: `publish_piece` only releases failed rows when a person
  approves the whole piece again, so recording a full *calendar* as a content
  failure loses the piece for good. It is now treated the way a quota pause
  already was — still owed, tried again next tick.

### Added
- **The request quota is read, not discovered.** `_graphql` parses Buffer's own
  `ratelimit: "100-in-15min"; r=98; t=897` header and stops two requests short of
  the ceiling. Reacting only to 429 meant every ceiling was found by hitting it,
  and the request that hit it was a real post that then had to be picked up
  again. An unreadable or absent header yields `(None, None)`, never zero: "no
  news" must not be read as "quota spent", or a changed header would stop
  publishing altogether.

### Why there is no jitter
- The docs warn that an exact `Retry-After` returns every client in the same
  instant. This rail never waits: it raises `QuotaReached`, the tick ends, and
  the scheduler brings the next one round later. Jitter on a path that does not
  sleep would be decoration.

## [0.102.6] — 2026-09-15

### Added
- **`edit_scheduled_text`: change what a queued post will say, keeping its slot.**
  For a correction to something already handed to Buffer — a brokerage line that
  changed, a figure that went stale — where cancelling and re-queuing would lose
  the schedule. `read_scheduled_post` reads what Buffer currently holds first, so
  a caption edited by hand after queueing is not silently overwritten with what
  we think we sent.

### Why it is shaped this way
- **`editPost` replaces a post; it does not patch one.** Sending `{id, text}` —
  the obvious call — passes schema validation and is then refused by the network:
  *"Instagram posts require at least one image or video., Instagram posts require
  a type (post, story, or reel)."* The assets and metadata were simply not in the
  input, so they were dropped. The edit therefore rebuilds the whole input with
  `build_post_input`, the same function that created the post. Measured on the
  **first** of twenty-eight scheduled posts; running the batch first would have
  stripped the video from all twenty-eight, silently, weeks before anyone looked.
- **The error union was read, not guessed.** `createPost` names `MutationError`,
  which `PostActionPayload` does not contain — copying that fragment across fails
  validation with *"Fragment cannot be spread here"*, a 200 carrying an error no
  parser would have seen. `parse_edit_post` names the six real error types.
- `channelId` is filtered out of the rebuilt input: a post cannot change channel,
  and an unknown key fails the whole edit on a field nobody needed.

## [0.102.5] — 2026-09-15

### Fixed
- **The follow-up comment went to the homepage while the description went to
  `/start`.** `comment_for` was assembling its own URL from `CONTENT_CTA_URL`,
  which in production is the bare root — and a bare root is routed to the social
  hub by `with_platform_utm` before it is posted. So the same video would have
  pointed at two different pages, and the split would have been invisible in the
  report because both arrive tagged. `with_platform_utm` gained an optional
  `medium` (default `social`, unchanged for every existing caller) and the
  comment now goes through it. One router, two mediums: the comment and the
  caption above it land on the same page and stay countable apart.

## [0.102.4] — 2026-09-15

### Added
- **A caption with no link cannot be published.** `publish_piece` now asks
  `publish_followup.caption_carries_link` before the claim, beside the brokerage
  line and the Fair Housing filter, and for the same reason those are re-asked
  there: the caption a person approved is not necessarily the caption that
  exists now, and the link is the first thing an edit drops. The check delegates
  to the publisher's own tagger rather than carrying a second matcher — two
  matchers drift, and the one deciding what gets published would then disagree
  with the one deciding what the link says. An unset `CONTENT_CTA_URL` stays
  permissive on purpose: that is a deployment state, and refusing every piece
  over it would stop the channel instead of fixing it.
- **The refusal is announced.** `publish_approved` catches `NotPublishable` and
  logs it at INFO, which is right for its ordinary cause — a piece edited back
  into review between the query and the gate. A missing link is not that: it is
  a piece that sits still until somebody happens to read a log. It now rings the
  operator's Telegram.
- **A published piece arrives with the comment to paste.** We publish through
  Buffer, which posts videos and cannot write comments, and `buffer_publisher`
  explains why YouTube's own OAuth was refused. So that step stays human — but
  it no longer has to be remembered: the notice carries the finished text with
  this piece's `utm_content=piece-NN` already in the link, and `utm_medium=comment`
  so a click from the comment can finally be told apart from one out of the
  description or the channel's bio.

### Why
- Measured 11–15 September 2026: seven cards took **3,833 views** between them
  and `landing_sessions` recorded **one** visit from all seven. The captions did
  carry the address; a Shorts description is collapsed behind "…more" and
  practically nobody opens it. The videos were working and the path out of them
  was not, and nothing was asking.

### Known
- **Five already-published cards now quote numbers the calculator no longer
  produces.** They were correct when made — verified against the calculator at
  the 2% appreciation default that then applied — and `0.102.1`'s change of that
  default to 3.75% moved every five-year figure without touching the videos. The
  live page returns roughly 2.3× to 2.5× what those cards say. Not silently
  edited or deleted here: they are the channel's only real traffic, and the
  decision of what to do with a published claim belongs to the people whose
  licence is under it.
- **`solve_price` returns one answer across a band of rents.** At the documented
  $60,000 savings, every rent from **$1,770 to $1,910** resolves to $279,070,
  whose real monthly is $1,763 — so somebody who says they can pay $1,910 is
  shown the ceiling for $147 a month less. It is the 20% boundary where PMI
  falls to zero, and the bisection settling on the cheap side of it. Untouched
  here: the fix has to move the TypeScript side and the golden fixture in the
  same change, or parity breaks.

## [0.102.3] — 2026-09-14

- Refresh video previews when a piece receives a replacement file, avoiding stale cached footage during approval.

- Clarify fall-guide timing, routes and location groups; remove fixed color-duration promises and ambiguous drive distances. Preserve all destination links, photo credits and lead-capture paths.

# CHANGELOG

All notable changes to **Eko AI Realtors**.

## [0.102.2] — 2026-09-14

### Fixed
- Scheduled content no longer fills the publisher's limited selection ahead of
  approved pieces. Selection considers configured platforms with missing or
  pending deliveries, plus failed deliveries only after explicit reapproval.
  Reconciliation and existing Buffer schedules are preserved; ambiguous
  in-flight deliveries are not retried.

## [0.102.1] — 2026-09-14

### Changed
- **The rent-versus-buy calculator starts at 3.75% annual home value growth.**
  The public field remains editable. The page and the server now share this
  default, so the result shown to a visitor matches the calculation saved with
  their inquiry. The source note identifies it as a planning assumption rather
  than a promised return.

## [0.102.0] — 2026-09-13

### Added
- **One useful choice after a social-profile tap.** `/yt`, `/tt`, `/ig` and
  their spelled-out aliases now open the compact `/start` page. A visitor can
  continue to the buying calculator, the selling and valuation form, or a
  direct call. The source and campaign tags survive each choice, so the action
  stays connected to the network that brought the visitor.
- **An exact scorecard for each publication and platform.** The content card
  connects its own `piece-<id>` tag and platform to measured visitors, engaged
  visitors, visitors choosing a next step, form starters, visitors showing
  contact intent (a phone tap or form start), leads, appointments set and
  appointments held. These are explicit
  link matches; the existing 48-hour association remains separately labelled.
- **Views, likes and comments on the same card.** YouTube readings continue to
  arrive from the platform. Instagram and TikTok can be entered manually, with
  the source and capture date shown. A missing reading remains empty; a real
  zero remains zero.

### Measurement
- **QA and browser automation no longer inflate the working funnel.** A session
  is excluded only with positive evidence: the exact `eko_qa`/`test` tags,
  `navigator.webdriver === true`, or a small list of known automation user-agent
  signatures. Excluded totals remain visible to operators, and historical
  sessions stay `unknown` rather than being guessed after the fact.
- **The same exclusion follows a new lead through the whole pipeline.** QA and
  automated submissions remain in the CRM and audit trail, but their replies,
  calls, appointments and deals stay out of Analytics. A later QA submission is
  recorded as history and cannot reclassify an existing real or offline lead.
- **The dashboard funnel is one measured website cohort.** Its lead step starts
  with leads whose private acquisition key exactly matches the measured form
  session that created them, and every later step narrows that same set. All
  nine counts come from one database snapshot, and “responded” requires a sent,
  delivered or read message. Offline, returning and legacy unmarked leads stay
  visible in their own cards without producing percentages above 100% in the
  website funnel.
- **A successful form and its first beacon now converge in either order.** If
  the form arrives first, it creates and claims the measured session; the later
  beacon fills its path, language and screen width without replacing the
  form's first-touch attribution. The one session that actually creates a new
  lead receives a private immutable marker, so a later form from a known lead
  stays linked without being reported as a new acquisition. Global Privacy
  Control creates no local analytics key, attribution record or server session.
- **Published links preserve their destination.** The content publisher adds
  platform, campaign and piece tags to the existing Denver Home Story URL. A
  bare site root becomes `/start`; article, calculator, query and fragment
  destinations stay intact. Host parsing rejects lookalikes before rewriting.

## [0.101.3] — 2026-09-13

### Fixed
- Dashboard email replies to website leads with both phone and email no longer
  fail with `channel_identifier_mismatch`. Reachability and initial delivery
  resolve the recipient from `Lead.email`, falling back to a legacy email in
  `Lead.phone`. Automatic conversation selection for a human reply also
  considers the separate email address.
- Six regression tests exercise persisted conversations and messages under the
  application database role. They cover dual contacts, legacy email identifiers,
  phone-only rejection, SMS destination, opt-out and existing email threads.
  The external transport is mocked; these tests do not verify provider delivery.

## [0.101.2] — 2026-09-12

### Added
- **A doorbell for the partner brief.** The brief went out and then went quiet,
  and the only way to learn whether anybody had opened it was to ask — which is
  the question that turns a favour into a deadline. `app/services/brief_activity.py`
  sends three notices over Telegram (`@EkoRug_bot`, already configured): opened,
  a checkpoint while they work, and finished.
- **Counts, never content.** `summarise()` reads the payload as what was asked
  and the answers as what came back, and reports *how much* — "7 to write to",
  "2 of 4 questions answered". Nothing anybody typed appears. The answers go by
  email, which is read on purpose, instead of a phone alert quoting a past
  client's name on a lock screen. `test_partner_brief.py` asserts no typed text
  survives the summary.
- **Coalesced, with the lesson the email already paid for.** The page autosaves
  a second after the last keystroke; ninety seconds of typing once produced
  eight emails. `BRIEF_ACTIVITY_QUIET` is twenty minutes — long enough that one
  sitting is one or two notices, short enough that "they picked it up again
  after dinner" still arrives.

### Known
- **Brief 1 will never ring its "opened" bell.** `opened_at` is stamped once and
  that row was opened during testing, before this existed. Every brief created
  from here on rings it. Not faked by clearing the timestamp: a row that claims
  a first open that did not happen misleads whoever reads it next.

## [0.101.1] — 2026-09-12

### Fixed
- **The rebuild button understated what it costs.** `content.rebuildHint` said
  *"Costs one narration; the pictures are reused"*, and `rebuild_piece`'s
  docstring said the same. True of `worker/produce.py`, which caches pictures by
  prompt hash at the point of payment. Since 10-sep-2026 this agency's render
  machine runs `RENDER_ENGINE=bittrader`, and that engine builds from its own
  pipeline: measured on a verification render on 12-sep, one short cost two
  Kling and two Pexels clips. The hint now says the pictures usually cost too.
- **The route cannot know which engine will run**, so it stops guessing. The
  engine is an environment variable on the render machine and `claim` sends only
  the worker's name — so the wording errs towards the expensive answer, which is
  the one that cannot surprise somebody with a charge they did not expect.
  `frontend/lib/__tests__/contentRebuild.test.ts` fails if the free-pictures
  promise returns, and fails too if the warning is merely deleted.
- **The partner-brief notice read like a database dump.** `6121ef6`, written by
  another session and left without a version bump, so it ships here: the mail
  said `p1: state: out` where it now says the person's name and *LEAVE OUT*.
  Recorded rather than silently carried — a released version has to describe
  everything inside it, including the parts somebody else wrote.

## [0.101.0] — 2026-09-12

### Added
- **The partner brief: `/brief/<token>`.** Every ask that went out to the two
  agents this install exists for was an email ending in *"reply with these
  three lines"*, and the reply we needed was a person retyping nine client
  names into a mail app on a phone. That reply does not come, and expecting it
  was our failure rather than theirs. A brief is a page instead: they open a
  link, read what the work is, and tap.

  `partner_briefs` is one row per link — `payload` is what the page renders,
  `answers` is what they tapped back, both JSONB. That is the decision worth
  defending: a brief is written once, read for a week, and never again, so a
  hardcoded page would mean a deploy per campaign and a migration per question.
  What the table guarantees is not the shape of a brief, it is that an answer
  stays attached to the brief it answers, under the org that owns both.

  Created by `scripts/create_brief.py`, which also reads the answers back
  (`--show <token>`) and lists the organizations first, because getting that
  wrong is not a typo — it is handing one agency's link to another.

- **Nothing on the page is pre-selected against the reader.** A `people` block
  arrives with every person already set to receive the letter, so agreeing with
  all of it costs zero taps and only exceptions are touched. A sticky count
  says what has been decided so far.

- **It autosaves.** A debounced write a second after the last keystroke, plus a
  `sendBeacon` on `pagehide` and on `visibilitychange` — `pagehide` because iOS
  Safari does not reliably fire `beforeunload`, and iOS Safari is where this is
  read. The button stays: a person needs to be able to finish on purpose.

- **The answers are mailed to `OWNER_NOTICE_EMAIL` on save**, rendered in full
  rather than as a link. A brief that required *us* to remember to open a page
  would have moved the chore from one end of the conversation to the other.
  `services/brief_notify.py` is its own module and is named in
  `test_opt_out_is_absolute.py`'s exemption list, with the reason.

### Security
- **The page is ungated and unpublished, and those are two separate decisions.**
  It joins `/login` and `/register` in `AuthGuard` — no session, because the
  people it is for hold none — and is deliberately **not** in `PUBLIC_PATHS`,
  because that list publishes what it contains on the brand domain and a brief
  carries past clients' names and street addresses. Page-level
  `robots: index:false, follow:false, nocache, noarchive` rather than a
  robots.txt: Cloudflare serves its own on both hostnames and prepends
  `Allow: /`, measured on this infrastructure.
- **The token is the credential, and the tenant boundary still holds.** The
  bypass engine maps token → org and reads two integers; every read and write
  after that runs on the ordinary RLS-enforcing session inside that org, so a
  bug in those queries can leak one brief at worst, never the table. An unknown
  token and a malformed one get the same 404 `unknown_brief`, so the endpoint
  cannot be used to learn what a real token looks like.
- **Its own rate-limit budget, not lead capture's.** Sharing one would mean an
  agent re-reading the brief on a bad signal is what stops a seller's form from
  being written — the same mistake the landing beacons already have a separate
  budget to avoid. `answers` is bounded at 64 KB before it is stored.

## [0.100.0] — 2026-09-12

### Fixed
- **`form_start` was 37 events per visit instead of one.** Two guards, both
  absent. `ConsultForm` kept "already started" in React **state** and read it
  from the previous render's closure, so a burst of `focus` events in one tick
  all saw `false` and all recorded; it is a `useRef` now, which writes
  synchronously. And the tracker did not deduplicate either — `form_start` was
  not in `ONCE` but was in `IMMEDIATE`, so every repeat was its own HTTP
  request. Measured in production on 11-sep-2026: six sessions sent **37 each,
  222 in all**, against `EVENTS_PER_IP_LIMIT` of 60 per address per ten
  minutes. The comment already sitting beside that limit says what exhausting
  it costs: the `form_submit` that follows is dropped in silence — a customer
  who presses send and never arrives, with nothing in the panel to show it.
  The two guards are kept on purpose: the component's protects one mount, the
  tracker's protects the visit.
- **The funnel counted taps where every other step counts people, and its
  label described something the code did not measure.** The `cta` step was
  `SUM(cta_clicks) + SUM(tel_clicks) + COUNT(form_starts)` — the one rung that
  did not count distinct people, against what `funnel()`'s own docstring
  promises. And `cta_click` fires on any `<a href="#consult">`, which is a jump
  within the page: over the 30 days measured on 12-sep-2026 all six clicks were
  **the navigation menu** and the real button had **zero**. It is now two
  rungs — "Went for the form or the phone" and "Tapped call or the form
  itself" — the second a strict subset of the first by construction, so the
  funnel cannot widen there whatever the data does.
- **Two silent failures were in the database with no reader.** `form_error` had
  been stored since the tracker shipped and nothing ever queried it. The
  lost-lead combination — `form_submitted_at` set with `lead_id` null, which
  the code that writes it describes as "pressed send and no lead ever
  arrived" — was never asked either. Both now appear under the funnel, and only
  when they are not zero.
- **`calls()` could not contradict `leads`.** It scoped by `Lead.created_at`,
  so with zero leads in the window inbound calls came out **zero by
  arithmetic**, whoever had called. Each query now scopes by its own instant.
  `appointments()` and `deals()` are unchanged — those really are cohort
  questions.

### Added
- Migration **058**: `landing_sessions.form_error_count`. A column rather than
  a query over `landing_events`, because events are purged at 90 days while a
  range may ask for 366 — summing them would make last quarter shrink every
  night without anything failing.

## [0.99.0] — 2026-09-10

### Added
- **The render worker can hand lane B to the BitTrader engine.** Owner's
  decision D6b (9-sep): one manufacturer for the three channels on the shared
  machine. With `RENDER_ENGINE=bittrader` (`worker/config.py`), `do_produce_job`
  writes the job's spec to the workdir and runs `render_externo.py` from the
  BitTrader agents dir under the BitTrader virtualenv with `BITTRADER_CHANNEL`
  in the child's environment (`worker/produce_bittrader.py`); the result JSON
  names the mp4, its duration and the engine's own watermark check. Writing,
  the Fair Housing filter, approval and publishing do not move. Unset or
  `eko`, the worker builds with `produce.py` as before — that is the fallback
  the owner asked for.
- **Two refusals, on purpose.** The engine aborts for a channel whose profile
  is not `entrega_externa` (a wrong channel would enqueue a Denver video in a
  crypto channel's YouTube queue); and a result without a confirmed DHS mark is
  `verify.Rejected` — terminal — because `verify.brand_is_present` crops the
  rectangle *our* assembler composites into and cannot judge a mark the other
  engine placed elsewhere; its REGLA #2 against the same PNG is the check we
  trust.
- **Stated limit.** BitTrader's Pexels fallback has no `shows_people`
  equivalent. Scene prompts are screened with `people_words` before any image
  is requested; the Content Studio approval remains the last gate on pictures.

### Verification
- `worker/tests/test_engine_bittrader.py`: config parsing and refusals, the
  hand-over (command, cwd, channel in the child env, result handling, the four
  failure shapes), and the dispatch in `do_produce_job`.

## [0.98.0] — 2026-09-09

### Added
- **Video languages are the agency's own setting.** The daily draft took turns
  over `AgentSettings.languages`, which is the list the chat agent answers in
  and rightly holds Spanish; every other draft came out in Spanish and the
  owner refused each one by hand (pieces 13, 15 and 20 — none was published).
  New column `agent_settings.content_languages` (migration
  `057_content_languages`, `["en"]` by default, with a `server_default` for
  the live row); `_language_for` takes turns over it, English in both
  fallbacks; `PUT /settings` accepts only the codes the writer has a prompt
  for (`en`, `es`), 400 otherwise and 422 for an empty list; a "Video
  languages" section under Settings, apart from the chat list.

### Changed
- **One 48-hour figure per video on the `/analytics` card.** `content()`
  counted sessions and leads per publication; the three platforms post the
  same video half a day apart, so a visit in the overlap of two windows sat on
  both rows and adding the rows up gave people who never existed. The figure
  is now counted once per video over the union of its posts' 48-hour windows
  (an OR of intervals, not a span from the first post to the last) and
  stamped identically on every row, so the payload keeps its shape; two
  queries per video instead of two per post. `leads_tagged` was already per
  piece and is shown once. Caption: "48h after each post".
- **The platform line fits a phone.** Platform and hour on one row, the link
  on the next; at 390 px the single wrapping line broke into three.

### Deploy
- Carries a migration, and the order matters: **migrate first, start after.**
  The new code names `content_languages` in every read of the settings row, so
  0.98.0 running against the 056 schema answers 500 on `/settings` and on every
  inbound message until the column exists; the old code ignores the column,
  so the other direction is safe. The backend container starts `uvicorn` only.
  Sequence: `docker compose build backend frontend` → `docker compose run
  --rm backend alembic upgrade head` (the new image as a one-off, the old
  service still serving; `docs/install.md`) → `alembic current` =
  `057_content_languages` → `docker compose up -d backend frontend`.

## [0.97.0] — 2026-09-09

### Added
- **Every video on the `/analytics` card now has a name, an hour and a link.**
  The card listed one row per publication labelled `#14 · TikTok` with a bare
  date, and nobody recognises a piece id. Rows are grouped into one card per
  video headed by the piece's own hook; each platform underneath carries the
  exact hour in the agency's timezone (`exactTime`, not `toLocaleDateString`,
  which had neither a zone nor a time of day) and a link to the post in a new
  tab. `content()` now joins `content_pieces` and emits `hook` and
  `publication_id`, and its `limit` counts **videos** rather than publications
  so no card is ever cut between platforms.
- **The links of the posts that went out before the queue existed are recovered
  from Buffer.** Fifteen `published` rows carried `external_id` but no
  `external_url`: `shareNow` published without one and only the scheduled-post
  reconciler ever wrote links, so nothing went back for them. `backfill_links`
  asks Buffer once per publishing round — 20 rows per tick, 60-day lookback,
  skipped under `BUFFER_SIMULATED` — and writes **only** `external_url`, never
  the status, the hour or the error. It shares one `_post_states` helper with
  the reconciler, so both read Buffer the same way. Recovering a YouTube link
  also enrols that video in `snapshot_youtube`, which skips rows without a URL.

### Changed
- The two 48-hour figures are labelled where they are shown ("visits", "leads")
  instead of rendering as a bare `1 · 0` that needs the caption remembered in
  the right order. They are still association, not attribution.


## [0.96.0] — 2026-09-09

### Added
- **A piece can carry the window it was written for, and something says so when
  that window arrives with the piece still unapproved.** The fall ladder is four
  altitude bands across six weeks (`frontend/lib/fallGuide.ts`): above 9,500 ft
  is mid-to-late September, Denver at 5,280 ft is October into November. The
  publisher knows none of that — `next_free_slot` takes the next free day and
  the running order is `approved_at` — so **approving in the right week is the
  only calendar lever there is**, and a lever somebody has to remember is not
  one. Migration `056_publish_window` adds `publish_window_start`,
  `publish_window_end` and `window_alerted_at` to `content_pieces`, all nullable
  and with no default: a piece without a window behaves exactly as before and is
  never mentioned.
- **The warning arrives before the date, not on it — because approving is not
  publishing.** An approved piece does not go out that day: it joins the queue
  and competes for `CONTENT_PUBLISH_MAX_PER_DAY` against pieces still in
  `publishing`. Measured on 9-sep-2026: piece 21 was approved at 00:14 and was
  still unclaimed hours later, with slots estimated two days out. Warning on the
  `start` date would land every piece two or three days late, and the band a
  windy week can end is the one that notices most.
  `CONTENT_WINDOW_ALERT_LEAD_DAYS` defaults to 3.
- The windows live **per piece in the database**, not as a copy of the four
  bands in Python. Two sources of one truth drift apart the moment somebody
  edits one, and the copy that fell behind would be the one deciding when to
  warn.

### Changed
- Nothing in the publishing path. `buffer_publisher` is untouched: same order,
  same slots, same daily cap.

### Notes
- The alert reuses the operator channel (`ops_alert`: email **and** Telegram,
  capped per day) and obeys its two rules — fire on a change, never on a state;
  and mark it said only once a transport accepted it, because a stamp written
  before the send is how a failed delivery silences a real warning for good.
- One message per tick, not per piece: six pieces entering a window together
  would otherwise spend six-sixths of a budget shared with real incidents.
- Dates are compared in the agency's own zone. This rail already lives with two
  calendars (`_claimed_today` counts by UTC day, free slots by local day); a
  third one out of step would warn a day early or late and nobody would notice.

## [0.95.0] — 2026-09-08

### Fixed
- **The shot list goes to the image model in English, whatever language the
  piece is in — and something checks.** `worker/pictures.py:_fal_image`
  documented the invariant ("every `visual_prompt` this worker receives is
  written in English upstream, and this note is why it must stay that way")
  while `content_writer`'s Spanish system prompt asked for the whole JSON in
  Spanish, `visual_prompt` included. Two months. fal.ai does not refuse a
  Spanish prompt: it answers 200 with a picture of something else, the video
  renders, every length check passes, and the wrong image publishes under a
  licensed brokerage's name. Measured on piece 20: "un sobre **cerrado**" drew
  a door with a *cerrado* sign, "documentos de contrato inmobiliario" drew the
  Château de Chantilly. A docstring asserting an invariant with no gate behind
  it is a comment — and one that stops the next reader looking.
- **The gate sits where the prompts are used, not only where they are written.**
  `content_writer._all_violations` checks a draft the model just returned;
  `content_render.enqueue_generated` now checks the prompts already stored,
  because "Rebuild the video" clears `media_path` and re-queues a piece written
  months ago with no writer involved. That route was exercised in production
  fifteen minutes after the first half shipped, on piece 20, minutes before a
  render window. A piece that fails is not queued and not paid for: the reason
  is written to `violations`, where the console shows it.
- Both checks judge the prompts **together**. One prompt is nine words and
  `lang_guard.wrong_language` refuses to guess under twenty-five — the floor
  that keeps it from rejecting correct work. Joined, four to six clear it. The
  hole this leaves is small and stated: six prompts of "Una casa" pass.

## [0.94.0] — 2026-09-08

### Added
- **A way into the form from the calculator's result, and the click that proves
  it.** `/calculator` declared `id="consult"` and carried the form, but not one
  anchor pointed at it: `LandingTracker` emits `cta_click` only on
  `href="#consult"`, so the page could record "reached the form" and never
  "asked to go" — and a visitor who had just been shown a price had to hunt for
  it. The anchor lives inside the branch that only renders with a figure and
  above the floor: an invitation to talk about "this" needs a "this".

### Fixed
- **The guard that let it ship.** `track.test.ts` required every `#consult`
  anchor to carry `data-track`, but read `Landing.tsx` and nothing else — a page
  with zero anchors passed by having nothing to check. It now walks the public
  pages, and any page declaring `id="consult"` must offer at least one labelled
  way into it. Its pattern is bounded so a match cannot swallow the anchors in
  between and borrow their `data-track`.
- `CLAUDE.md` gains an anti-pattern: **do not count or conclude from `cat`,
  `grep` or `git diff` here.** The `rtk` proxy rewrites their output — measured
  the same day on an unmodified file, `wc -l < frontend/middleware.ts` says
  **127** and `cat -n frontend/middleware.ts | wc -l` says **77**, because it
  drops the comment blocks where half this repo's design decisions live.
## [0.93.0] — 2026-09-08

### Added
- **A second posting slot per channel, per local day.** `CONTENT_SLOT_*` now
  take one or more `HH:MM` separated by commas, in increasing order; a single
  value still means one slot. The owner's rule holds — "se publican 1 por
  bloque de mejor horario, nunca dos a la vez" — because two slots are two
  blocks hours apart. What is retired is "one a DAY", which was never the
  point: seven educational pieces a week plus three of autumn and three of the
  calculator do not fit in seven evenings.
- **`POST /content/upload?kind=generated`** for a video assembled outside this
  system. `kind` is what declares synthetic material to TikTok and YouTube, and
  it also keeps the row out of lane A, which would otherwise re-render a
  finished film with a second watermark and end card.
- **`worker/static_piece.py`**: four clips, one static line of text, no voice,
  no captions, piano — the shape of the only piece on the account that worked.
  Deliberately outside the render worker, whose queue would add the voice and
  captions being avoided.
- **`/fall/1` to `/fall/4`**, 307 redirects carrying `utm_content=bandN`. On
  Instagram a caption URL is typed by hand, so a tagged one is unusable.

### Fixed
- **`/fall` could not be contacted or counted.** The page already rendered the
  enquiry form, but the section had no `id="consult"` and nothing linked to it,
  and `LandingTracker` records `cta_click` only for that exact href — so the
  one part of the page that can produce a lead was the one part never measured.
- **The render worker no longer falls back to stock photographs in silence.**
  `RENDER_STOCK_FALLBACK` defaults to false. Stock is picked from the first
  four words of a prompt with no check that the photograph matches the scene;
  with fal.ai out of balance since 6 September the worker quietly degraded and
  kept publishing, which is how a `HOME INSURANCE POLICY` form appeared under a
  script about earnest money, and an October 2021 calendar reading
  "Check Breasts" under one about days on market.
- **Pictures are now fetched before the narration is bought.** The failure when
  no image provider answers stays non-terminal on purpose — an hour of provider
  downtime must not kill a piece — but each of its three attempts used to buy a
  MiniMax narration to reach the same answer. The cheap question goes first.
- **`worker/install-on-rog.sh` stops truncating `~/.eko-render.env`.** It wrote
  `FAL_KEY`, `KLING_*` and `PEXELS_API_KEY` empty, so running the installer to
  update code left the worker with no image credentials, silently. It happened
  once.

## [0.92.0] — 2026-09-08

### Added
- **Last name on the four public forms, both halves required.** `ConsultForm`
  (used by `/`, `/fall` and `/calculator`) and `/contact`'s own form asked for a
  single "First name" field, so a seller reached the Inbox as "Ana" and the
  agent had nothing to look them up by. The two halves are joined in
  `frontend/lib/leadName.ts` into the single `name` the API takes — no
  migration: `leads.name` already receives whole names from the other channels
  (`services/conversation.py` fills it from a WhatsApp profile's `from_name`)
  and every consumer treats it as a label for a person.
- The requirement lives **in the markup only**. The same `/api/v1/public/leads`
  serves another tenant's forms, so demanding a name in `PublicLeadIn` would
  break them; a submission with no name — a bot, scripting off — is still
  captured. A name longer than `MAX_NAME` is shortened client-side rather than
  rejected: pydantic refuses an over-long `name` with a 422 that would take the
  email, the phone, the TCPA consent and the calculator snapshot with it.

### Changed
- **The panel hostname stops serving the public pages.** Measured on the live
  site: `inmo-demo.ekoaiautomation.com` answered `/fall`, `/contact` and
  `/calculator` with the same HTML byte for byte as the brand domain — one page,
  two addresses, with a canonical tag as the only thing asking Google which to
  keep, against a robots.txt Cloudflare rewrites to `Allow: /`. The middleware
  now answers those with a 308 to the brand domain, carrying path and query so
  campaign attribution survives. `/` still opens the panel on `/leads`, and
  `/about` is still served there. The redirect is sent `no-store`: a 308 with no
  cache directive is permanent in the browser, which would make a misconfigured
  brand host irreversible for anyone who had already been redirected.
- This reverses a decision recorded in the middleware itself, which kept
  `/contact` reachable on the panel host "so an operator following a link from an
  email is not bounced across hostnames". No mail this system sends carries that
  URL — the only one is `PANEL_URL/leads/<id>` — and no panel screen links to a
  public path. `CLAUDE.md`'s operational URLs, which did point there, are
  corrected.

## [0.91.0] — 2026-09-07

### Added
- **"Guides" on the brand's home page.** A section between the markets and the
  form listing the fall-color guide (`/fall`) and the rent-vs-buy calculator
  (`/calculator`) with their real titles, a "Guides" entry in the desktop
  navigation and in the phone menu, and both pieces in the footer. Measured on
  the live site on 7-sep, the home linked to neither page: only a visitor with
  the link from a reel's caption could reach them. The list lives in
  `frontend/lib/guides.ts` and is the single source for the section, the footer
  and the tests; a piece whose route is not in `PUBLIC_PATHS` fails
  `guides.test.ts`, because on the brand host the middleware would send every
  tap on it to the panel's login screen.

### Changed
- `LANDING_SECTIONS` (backend) and the tracker's `SECTIONS` gain `guides`, so
  reaching the new section is recorded like the other four instead of being
  dropped with a silent 204, and the panel's "How far they read" card lists
  it. Taps on the two links are not events of their own: a visit to `/fall`
  or `/calculator` from the home shows up as that page's own `page_view`
  under the same session.
- The phone menu scrolls when it is taller than the screen (landscape), now
  that it has five entries.

## [0.90.0] — 2026-09-06

### Added
- **A domain that has a route is a closed domain.** The brand domain receives on
  its ROOT, so every address anyone cares to invent arrives at the product.
  Until now an address matching no route fell through to the single-tenant
  fallback — one agency, so it was always "theirs" — and a typo, a scrape or an
  `admin@` probe became a lead with a thread the assistant answered. Only mapped
  mailboxes get in now, sub-domains included. A domain with NO route is
  untouched: a fresh single-customer install, where the fallback is the whole
  routing story, behaves exactly as before.
- **A refusal is visible.** Every refused message is one `log.error` line and
  one Telegram nudge to the operator: sender, mailbox, subject — never the body,
  which at that point in the webhook has deliberately not been fetched.
  Deduplicated per sender per UTC day and capped, with a budget of its own:
  `ops_alert` allows three alerts a day across every subject and is what the LLM
  safety-net monitor spends to reach a human, so sharing it would let anyone who
  knows the domain silence the alarm that watches the product. The message that
  spends the last of the budget says so, and says how many were refused.
- **`OWNER_NOTICE_EMAIL`** — the operator's own copy of every new-lead notice,
  sent as a SEPARATE message rather than a second recipient, so the agency never
  sees that address in the header of theirs. In the environment and not in
  Settings, because Settings is the agency's to edit and a safety net the
  watched party can delete is not one. Empty is inert; equal to the agency's own
  address is inert too. It still goes out when `booking_contact_email` is empty,
  which is precisely when it earns its keep. Platform-wide: with a second agency
  onboarded, their leads copy here too.

### Fixed
- **The agency replying from their own inbox is not a new lead.** Since the
  notice began arriving from an address the product itself receives, pressing
  Reply in a mail client filed the realtor as a stranger: a lead named after
  her, carrying her brokerage address, answered by the assistant. Dropped now —
  and the operator is told, because a forwarded inquiry lands on the same path
  and a lead dropped in silence is a lead lost.
- **A message that names no usable recipient is refused too.** `undisclosed-
  recipients:;` — the header of a genuine BCC delivery — and any header the
  address parser reports defects on both yield no recipients at all, so a rule
  that only looked at domains saw nothing to close and the message walked into
  the fallback. The recipient list is written by the SENDER unless the provider
  supplies an envelope, so this was reachable on purpose.
- **The inbound guards compare an ADDRESS, not a header.** `From` arrives as
  `Natalia Ruiz <natalia@brokerage.com>` from every real mail client, and both
  the self-loop guard and the new agency-address guard were comparing that
  string against a bare address — inert against every message a human sends.
- **One clock per transport, not one around all three.** A single `wait_for`
  over the notice's `asyncio.gather` cancels every child when it fires, so a
  stalled leg discarded the result of one that had already succeeded: the agency
  told at two seconds and the thread row saying FAILED, retry budget spent,
  about a mail that went out.
- **The thread row no longer mislabels "nobody at the agency was told".**
  Telegram goes to the operator's chat, never to the agency, so with an empty
  `booking_contact_email` it succeeded and overwrote the reason with "telegram
  carried the notice" — which reads as a provider hiccup on a row the agency
  opens in their own panel.

## [0.89.0] — 2026-09-06

### Added
- **A phone call now tells somebody.** When Clara finishes a call, the agency
  gets an email — caller, name, how long they spoke, the call's summary — with
  the same subject line discipline as the web form's notice, so the two are
  distinguishable at a glance. Until now the transcript and the summary landed
  in the panel and nobody was informed: the only way to learn that a stranger
  had just described the house they want to sell was to go and look.
- **Every notice carries a link to the lead** (`PANEL_URL/leads/<id>`). The mail
  used to be a dead end — every fact needed to make the call, and no way to
  reach the conversation it was about. `PANEL_URL` is the new backend setting;
  left empty, the mail simply has no link line, which is 0.88 behaviour exactly.
- **A deep link survives the sign-in.** Opening `/leads/12` without a session
  sent you to the login and then, whichever way you signed in — password,
  account or Google — dropped you on `/leads`, the list. The destination is now
  remembered in `sessionStorage` and consumed on landing, which is what the
  Google redirect flow needs: its callback is a cross-site POST, so a
  `SameSite=Lax` cookie never reaches it. Only same-origin relative paths are
  accepted, and never `/login` itself.

### Fixed
- **A redelivered end-of-call report cannot nag the agency.** VAPI redelivers,
  and the idempotency key is the first transcript row — which a report carrying
  an analysis summary and no turns never writes, so it comes back "new" on every
  attempt. `ingest_voice_call` now reports whether the summary was written on
  *this* delivery, and that is what the notice is gated on. Known limit, found
  by the audit of this change and left in the backlog: the summary is written
  once per voice *thread*, not per call, so a repeat caller whose second call
  leaves a summary and no transcript is not announced.
- A call with no transcript and no summary — a hang-up — tells nobody. Mailing
  an agent about a hang-up is how they learn to ignore the notice that matters.

## [0.88.0] — 2026-09-06

### Added
- **The five-year comparison is now five horizons: 5, 10, 15, 20 and 30 years.**
  Five was the only one on offer and it is the hardest case — the median US
  owner stays **twelve** years (Redfin, 2026; 8 in Louisville, 20 in Los
  Angeles). Ten and fifteen bracket that median; thirty is the natural ceiling,
  the year the loan is paid off.
- **A chart of the net, year by year**, against the zero line, with the crossing
  year marked. It turns a sentence the visitor had to take on trust into
  something they can see. Inline SVG: no library, no extra request.
- **Past ten years, the figure is also given in today's money.** A nominal
  +$580,971 thirty years out is about $320,737 today. This is what the New York
  Times calculator does — nominal and real, inflation defaulted to 2% — and 2%
  is the Federal Reserve's long-run target, listed in Assumptions with its
  source and with today's actual 3.4% (BLS, 12 months to July 2026) named.

### Fixed
- **The mortgage payment was charged after the loan was paid off.** The loan is
  360 months; in year 31 the balance is zero and the model still billed
  $2,457/month where it should fall to about $1,187. Invisible while the page
  only showed five years, and wrong the moment it offers thirty.
- **The crossing year was only searched for in years 1–10.** With a twenty-year
  horizon, "renting stays cheaper" was false as soon as the crossing fell in
  year twelve. It is now searched as far as the visitor is looking.

## [0.87.0] — 2026-09-06

### Changed
- **`/fall` uses the width of a desktop screen.** It was a 672px column in an
  1830px window. From `lg` (1024px) up the container widens and splits: the
  elevation ladder becomes a rail on the left, sticky, so it stays with the
  reader through all four bands — which is what an instrument should do — and
  the guide reads on the right. The reading column keeps **exactly** the measure
  it had: widening the prose would have pushed lines past 100 characters and
  made the page harder to read, not easier, so the width goes to structure
  instead. Below 1024px the rendering is unchanged, verified at 390, 768 and
  1024.
- **Every place opens in Google Maps.** A small gold line under each
  description with a drawn pin. They are SEARCHES, not coordinates: three of
  these entries are a 22-mile byway, a city-wide trail and three parks at once,
  and a pin would be an invented point on a road — the same failure as a stock
  photograph under a place name. Every query names Colorado, because "Central
  City" on its own finds Kentucky and "Kenosha Pass" finds Wisconsin. The three
  multi-place entries carry one link per destination, each labelled with where
  it goes, rather than a single "Open in Maps" that would promise more than it
  delivers. Five of the sixteen links were opened and checked against the place
  they claim.
- **Photo credits are two deliberate lines** — the author, then the licence and
  the source — instead of one line that wrapped after a dangling `·` in the
  224px photo column.

## [0.86.0] — 2026-09-06

### Changed
- **The one-tap amounts on `/calculator` are anchored to the Denver market**,
  not to a guess. Rents: $1,500 (median one-bedroom), $2,000 (the city
  average), $2,500, $3,000 (three-bedroom), $3,500 (four-bedroom house,
  averaging $3,389) and $4,000 — each $500 step is about $59,000 more house.
  Savings: $20,000 / $30,000 / $60,000 / $100,000.
- **`$10,000` was removed because it is below the market.** It capped the
  answer at $222,222 for every rent from $2,000 up — so tapping a rent chip
  changed nothing — and Denver's median condo sells for $310,000, which needs
  $13,950 between a 3% down payment and 1.5% closing costs.
- **The price floor rises from $150,000 to $250,000.** It was a UX constant and
  is now the edge of the market, with a source. Before, it never fired: the
  page showed believable prices for a market that does not exist in 11 of the
  24 chip combinations. Now that is 0 — three say the truth the page already
  had written ("the estimate falls below what Denver homes sell for; Natalia
  can still help you plan for it") and the other 21 point at something buyable.
- **A line beside the consult form** for whoever does not arrive through rent:
  buying above a million is their market too. The arithmetic already reached it
  — the search ceiling is $5,000,000 — it simply was never said.

## [0.85.0] — 2026-09-06

### Changed
- **`/fall` opens with the season, not with a paragraph.** The page a reel's
  caption promises used to lead with 250 words. Somebody arriving from
  Instagram, mid-scroll, on a phone, had to read all of them before the page
  proved it knew anything about Denver. The four elevation bands are now an
  instrument in the first screen — a vertical rail running downhill, because
  aspens turn from the top down, with each rung a link into its own section.
  The reading is unchanged underneath it. The one-line note that used to sit
  under every band header now leads the ladder instead; repeating it four
  times under an index that just said it was padding.
- **Twelve places, five photographs, and no invented ones.** Guanella Pass,
  Kenosha Pass, the Peak to Peak Highway, the Georgetown Loop and Golden Gate
  Canyon each carry a picture OF THAT PLACE, taken in autumn, with the author,
  the licence and a link to the original file under it — CC BY / CC BY-SA
  require the credit, and this is advertising for a licensed brokerage. The
  other seven carry nothing. A stock photograph of generic aspens under the
  words "Kenosha Pass" is a false statement about a real place, and no free
  verified photo of those seven exists (searched 2026-09-06, by category and
  by text; see `frontend/public/landing/fall/LICENCIA.txt`). The layout reads
  as deliberate either way: stacked on a phone, photo beside the text from
  `md` up, and a place without one simply runs the full width.
- **The files are served uncropped.** The framing is `object-cover` plus
  `object-position`, not a cropped file: a saved crop is a derivative work and
  would inherit the share-alike clause four of the five carry. Displaying the
  original framed by a stylesheet does not.
- **The guide is signed.** The advisors' names and photograph sit immediately
  before the consult, so a stranger who has just read two thousand words of
  local knowledge sees who wrote them before being asked anything. Like the
  footer's brokerage line it renders only where the operator has actually
  configured `NEXT_PUBLIC_LANDING_ADVISORS`; an unconfigured install signs
  nothing rather than inventing a name.

### Added
- `frontend/lib/__tests__/fallGuide.test.ts` — the three failures none of which
  throws, logs or turns a build red: a photo whose file is not on disk (a
  broken image and a green deploy), a credit missing its author or licence (a
  licence breach that looks like a design choice), and a ladder rung pointing
  at a band id that no longer exists (a link that scrolls nowhere). Each was
  mutated and seen to go red; the fourth assertion pins the ladder's generated
  href so the anchor check cannot quietly become a test that runs over an
  empty list.

## [0.84.0] — 2026-09-06

### Changed
- **`/calculator` is now built around its figure.** On a screen wider than
  1024px the page is two columns: a sticky panel of inputs on the left, the
  answer scrolling beside it. Before, everything lived in one 672px column
  centred in 1280 — half the screen was margin, and changing the rent meant
  losing sight of the number. On a phone the layout is unchanged.
- **The answer has a card of its own**: the price is the largest thing on it,
  the monthly total sits beside it, and the seven-row breakdown folds away
  behind a summary — nothing removed, ranked. The five-year cascade is
  proportional bars scaled to the largest component, gains and costs told
  apart by colour *and* by the sign. The empty state wears the same chrome,
  so a first-time visitor can see the shape of what typing buys them.
- **The money fields are the only thing the page asks you to touch**, and now
  look it: their own ground, tabular figures, a `/mo` suffix, thousands
  grouped when you leave the field (not while typing — that moves the cursor),
  and three one-tap amounts underneath that save the keyboard on a phone.
- **The consult panel** carries the advisors' portrait and the figure the
  visitor just saw ("options near $262,000"), on a photographic ground.

### Fixed
- **The page could claim a monthly cost it was not showing.** Where a visitor's
  savings put the down payment at exactly 20%, the highest price that costs no
  more than the rent sits on the mortgage-insurance threshold: one dollar more
  switches PMI on and the payment overshoots. The search correctly returns the
  cheap side, but the sentence still read "at the same monthly cost as your
  rent" while the total sat up to **$578 a month below it** (measured at
  $250,000 saved). It now names the gap and the reason, in both languages.

### Verified, not assumed
- The arithmetic was audited against implementations that share none of its
  code: payment against textbook anchors ($200k at 6% = $1,199.10; $300k at 7%
  = $1,995.91), the closed-form balance against a month-by-month simulation
  (72 cases, $0.0000 apart), and the five-year net recomputed as final wealth —
  equity after selling, minus everything paid, plus the rent avoided — against
  the component cascade (236 cases, $0.0000 apart). The default rate matches
  FRED's 2026-09-03 PMMS print (6.71%) and Denver's effective property tax sits
  inside the published 0.48–0.55% of market value.

## [0.83.0] — 2026-09-06

### Added
- **`/calculator` — what your rent could buy in Denver.** A public, indexable
  page on the brand domain. Three inputs (monthly rent, savings, credit range),
  then the price you could buy at with the same monthly money, the monthly
  breakdown, and five years of owning against renting with a signed net that
  is never hidden. Every assumption is on the page with its source and date;
  the two that move the answer most — home value growth and rent growth — are
  sliders with a conservative 2% default. English and Spanish from the first
  version. The result is given **before** anything is asked; the shared
  consult form sits underneath.
- **The calculation travels with the lead.** The browser sends the three
  inputs and the sliders that moved — never the result. The server recomputes
  them (`services/calculator.py`, the same rules as the page, with a shared
  golden fixture so the two cannot drift) and stores a versioned snapshot in
  `leads.calculator_snapshot` (migration `055_calculator_snapshot`, JSONB,
  nullable, no default: code that predates it keeps working). One line goes
  into the Inbox message, one into the new-lead notice (`Calculator: …`), and
  the lead's screen shows what the visitor saw. Last calculation wins.
- **The funnel sees the step.** A `calculator_result` event, sent once per
  page load the first time a figure is shown, sits between "opened the page"
  and "left their email". `LandingTracker` now accepts the sections a page
  wants measured; `inputs`, `result` and `compare` are known to the server.

### Changed
- A calculation outside the accepted ranges, or with a key the server does not
  know, is **dropped with a warning and the lead is still captured** — a
  calculator is a courtesy, the lead is the point. (Decided during execution;
  the plan had said 422.)

### What it deliberately does not do
- No listings, no neighborhoods, no ZIP: the page is arithmetic and prose, and
  every string on it passes the Fair Housing filter in both languages.
- No APR, no lender language, no tax benefit: the brokerage does not lend
  money, and the page says so.
- **No automatic reply to the visitor.** The web form has never had one; the
  calculation reaches the agent by notice, Inbox and lead screen. An email to
  the visitor with their estimate is a separate decision and a separate
  version.

## [0.82.0] — 2026-09-05

### Fixed
- **The new-lead notice has two transports now, and the reason is measured.**
  A real submission through `/fall` proved one channel is not enough: Resend
  accepted the send, its API reported `last_event: delivered`, this product
  recorded `delivery_status=sent` with a message id and an empty `last_error`
  — and the mail never appeared in the destination mailbox, spam and trash
  included. **Every layer reported success and a human was never told.** The
  notice now also goes to the operator's Telegram (already configured, already
  used here, no shared failure mode with email), and the recorded row states
  whether a human was reachable **at all** rather than whether the mail worked.
  The LLM monitor has had a second transport since the safety-net work; a lead
  is worth at least what an infrastructure alarm is worth.
- **`Phone:` no longer prints an email address.** `leads.phone` is the
  *identifier* — the number when there is one, the address otherwise, so an SMS
  reply and a form post resolve to the same person — and the notice rendered it
  under a literal `Phone:` label. An address-only lead produced the same value
  twice, one of them telling the advisor to dial an email. Since `/fall`, whose
  form requires only the address, that was going to be every lead the reel
  campaign produced.
- **The suite can no longer spend the real Telegram channel.** `conftest`
  blanks `TELEGRAM_BOT_TOKEN` / `TELEGRAM_CHAT_ID` unconditionally, not with
  `setdefault`: several tests drive the real capture endpoint, and on a machine
  that exports a token — the owner's does — a green suite would have been
  sending real messages to the operator chat. Pinned by a test that fails if
  the credential is reachable from the test process.
- **Both AST sweeps told about the new channel.**
  `lead_notify::_send_and_record` is declared in `WIRE_NOT_PUBLISHING` and
  `OUTBOUND_NOT_MESSAGING` with its reason: it carries one lead's details to
  the agency, never a content piece and never to the lead. It was invisible to
  those sweeps while it only called a declared messaging primitive — surfacing
  it the moment a second channel appeared is exactly what they are for.

## [0.80.0] — 2026-09-05

### Added
- **The fall-colour guide at `/fall`** — the landing page a reel's caption
  promises. Built for the *comment-to-DM* mechanic: somebody comments a keyword
  under a scenic reel, gets the link back, and reads this.
  - **The guide is not gated.** The DM already promised it; putting it behind
    the form afterwards is a bait-and-switch, and this is a local audience. The
    guide is the page; the consult form sits underneath it, asking the
    real-estate question separately and honestly.
  - **Sorted by elevation, not by place.** A list of seven spots is stale eight
    days after publication. Aspens turn from the top down, so four elevation
    bands keep the page useful from mid-September to November — the difference
    between one reel's landing page and a page worth linking in a bio.
- **`LandingTracker` takes a `variant`, and `/fall` mounts it.** Without it
  `getTracker()` returns `null` on the guide, so `page_view` never fires and
  `ConsultForm`'s `form_start` / `form_submit` / `form_error` are silent
  no-ops. A lead that converts still carries its UTM, so attribution survives —
  what was lost is the ratio the funnel exists to show: how many read the guide
  against how many filled the form. Those are opposite problems needing
  opposite fixes, and unmeasured they look identical.
- **`ConsultForm` takes a `variant`.** `/fall` renders the landing's own form
  rather than a copy of it: same endpoint, same honeypot, same Turnstile, and
  the same consent string rendered and stored. Only the attribution differs, so
  a lead from the guide is distinguishable in the Inbox from one off the
  landing. A second capture form is how a TCPA record ends up describing a
  sentence the visitor never read.

### Fixed
- **The second allow-list — `AuthGuard` now DERIVES its ungated routes instead
  of keeping a copy.** `/fall` was registered in `lib/hosts.ts`, the middleware
  served it, and every routing test went green — while `AuthGuard`, which wraps
  the whole app from `app/layout.tsx`, still bounced the visitor to `/login`
  from its own hand-written Set. Measured on the prerendered output:
  `fall.html` shipped `spinner=1, <main>=0` — a "Checking session…" screen, on
  a page declaring `robots: index`, so what Google would have crawled is the
  spinner. After the fix: `spinner=0, <main>=1`. Deriving from one list makes
  the dangerous direction impossible, and `isPublicPath` also ungates
  sub-paths, which the old Set gated. Found by a peer session working on
  `/calculator`; verified here before acting on it.
- **`/fall` registered in `PUBLIC_PATHS`.** Without it the brand domain answers
  the route with a 308 to the internal panel, and every visitor who taps the
  link in a DM lands on a login screen for an operator tool. Nothing in the
  product reports that — it reads as "the campaign did not convert". Covered by
  a routing test that fails on the path's absence, mutation-verified.

## [0.79.0] — 2026-09-05

### Added
- **Groq as the LLM safety net** (`GROQ_API_KEY` / `GROQ_BASE_URL` /
  `GROQ_MODEL`). The chain is now **Kimi → MiniMax → Groq → Ollama**. Groq
  speaks the **OpenAI chat protocol**, not Anthropic's, so it gets its own
  `_openai_chat_generate` — named for the protocol, so the next compatible
  provider needs a config entry and a branch, not a new function. No new Python
  dependency: `httpx` was already there, and the OpenAI SDK is deliberately not
  installed.
- Without `GROQ_API_KEY` the link simply does not exist and the install behaves
  exactly as it did before, the same gate as Kimi and MiniMax without theirs.

### Changed
- **The ROG is no longer load-bearing.** The local Ollama was the whole safety
  net; on 2026-09-05 that laptop froze — powered on, fans spinning — and spent
  seven hours off the network. It is now an optional extra link when it happens
  to be awake, and `/api/v1/health` no longer goes red because it is asleep.
- **`check_fallback_provider()` measures the net, not one machine.** It reports
  healthy when *either* last link can answer. Groq is probed with `GET /models`
  (cached one hour, so at most 24 calls a day against a 1,000/day allowance —
  a watchman must not spend what it watches), and the probe checks the model is
  still on the list, because a free tier can withdraw one without notice. A
  **429 counts as healthy**: the service answered, and being rate limited is not
  being absent. A failure is cached for only 60 seconds, since a failure spends
  no quota and one shared TTL turned a one-second network blip into an hour of
  "the safety net is down".
- Startup and alert texts name **both** links, and only the ones an install
  actually has. They no longer send the operator to run `ollama pull` when the
  problem is a Groq key, or tell an install with no key to go and check a Groq
  that was never configured.

### Fixed
- **An empty completion is a failure, not an answer.** A 200 carrying
  `choices: []`, a null message, or an error object served with a 200 status all
  parsed cleanly into empty text. Returned as a result, that stopped the chain
  dead — the next link was never tried — and, with no guard on empty text
  anywhere downstream, reached the lead as a **blank message** stamped as a
  healthy AI reply. It now raises and falls through. Same fix applied to the
  Ollama branch, which had the defect already.
- **The health probe could raise**, which its callers have nowhere to put. The
  Ollama response was parsed outside its `try`, so a 200 with an unexpected
  shape took down a reading that startup and every monitor tick depend on —
  freezing `/api/v1/health` on a stale value and silencing the alarm entirely.
- The test suite could reach `api.groq.com` with a real key on any machine that
  exported one. `GROQ_API_KEY` is now emptied for the whole suite.

## [0.78.0] — 2026-09-05

### Added
- **Per-video view counts** (`content_metrics`, migration 054). YouTube is read
  automatically every six hours through `videos.list` — public data, an API key,
  no OAuth, 1 quota unit per call of up to 50 videos. TikTok and Instagram are
  typed in from the content console, because neither exposes view counts without
  a reviewed first-party app.
- A row per publication **per day**, not a running column: whether a video is
  still being watched a week later is the signal, and that needs history.
- `source` (`youtube_api` | `manual`) travels with every number, so a hand-read
  count is never displayed with the confidence of a measurement.

### Fixed
- Seventeen doubled unicode escapes in the Spanish 0.77.0 changelog entry, which
  rendered in the app as `La p\u00e1gina` instead of `La página`.

## [0.77.0] — 2026-09-04

### Added
- **`/analytics` rebuilt**: twelve cards over a 7/30/90-day range — funnel,
  per-day chart, source, device, geography, how far people read, who replies,
  calls, appointments, deals, content and per person. No charting library.
- **A timeline on each lead's page**, oldest first, from `lead_events`.
- Analytics is reachable from the desktop bar below 1536px (H13). It used to
  live in the "More" menu, so on a normal laptop the page existed and nobody
  could find it.

### Fixed
- **`called_back` is no longer a funnel step.** Seeded with a realistic month it
  sat *wider* than the step above it — an appointment can be booked by the voice
  agent without anybody logging a call — and a stage wider than its parent is
  not a funnel. It lives in the calls card now.
- The calls card no longer reads "nobody logged a call" directly above "average
  call: 2 min". Calls received and calls logged are two facts and get two
  absences.

## [0.76.0] — 2026-09-04

### Added
- **`GET /api/v1/analytics` v2**: traffic, funnel, leads, response, calls,
  appointments, deals, content and per-agent, over `?range=7d|30d|90d` or an
  explicit `?from=&to=`. Replaces v1 rather than sitting beside it — two
  endpoints answering the same question differently is how a dashboard starts
  disagreeing with itself.

### Fixed
- **Days are the agency's days.** Every grouping goes through
  `timezone(<agency tz>, col)`. A lead that arrived at 23:30 in Denver was filed
  under the next day.
- **An internal note is not a reply** (H8). The old average counted advisors'
  own notes, so a lead nobody answered showed a two-minute response time.
- `close_rate` now divides one cohort by itself: `lost` is scoped on when it was
  lost, not on when the lead arrived.

## [0.75.2] — 2026-09-04

### Added
- **`/yt`, `/tt`, `/ig`** (and the spelled-out aliases) redirect to the landing
  with the right `utm_source` and `utm_medium=bio`. The long tagged URL could
  not be pasted into two of the three profiles — TikTok needs a business
  account, Instagram refused — and several apps drop everything after the `?`
  when saving. 302, not 301: a permanent redirect is cached hard and the
  campaign will change.

## [0.75.1] — 2026-09-04

### Added
- **The CTA link is tagged per platform.** `utm_source` names the network and
  `utm_content` names the piece, so a report can say "this video brought eleven
  visits" instead of "the videos brought eleven". New setting
  `CONTENT_UTM_CAMPAIGN` (default `video`).
- `docs/enlaces-de-bio.md` — the three exact profile links, and why a query
  string is the only attribution that survives Shorts, Instagram and in-app
  browsers.

## [0.75.0] — 2026-09-04

### Added
- **A closed deal says what kind it was** (migration 053: `won_kind`,
  `won_value`, `won_at`, `lost_reason` on `leads`). `{"status": "won"}` alone is
  now refused with 422 — the kind is known the day it closes and unrecoverable
  afterwards. The amount stays optional: the commission is often not settled
  that day, and requiring it would produce a column of guesses. `won_value` is
  admin-only; the rest of the close is visible to the office.
- **`POST /visits/{id}/outcome`** records `completed` or `no_show`, only from a
  visit still standing (409 otherwise). Nothing in this product had ever written
  those two states, so every appointment ever booked sat at `scheduled` for
  ever.
- The lead page opens a dialog instead of patching straight to `won`, and a past
  appointment offers "it happened" / "nobody came".

## [0.74.0] — 2026-09-04

### Added
- **A lead keeps a history** (`lead_events`, migration 052). Every status change
  with its actor, every inbound call with duration, ended reason, recording and
  cost, every appointment with *how* it was booked — `voice`, `panel` or
  `manual`. `GET /leads/{id}/events` returns the timeline oldest-first; the
  recording URL is admin-only.
- VAPI's `analysis.summary` is stored on the conversation instead of parsed and
  discarded.

### Fixed
- **Duration is computed, not read.** Two live VAPI calls were measured before
  this was written: the `Call` object carries no `durationSeconds` at all, which
  the plan had assumed. It is `endedAt - startedAt`, and a negative result is
  dropped rather than stored.

## [0.73.1] — 2026-09-04

### Fixed
- **Two of the four sections were read and never counted, on phones.** The
  observer asked whether a section filled half of *itself*; `#about` (1 249 px)
  and `#how` (1 259 px) are nearly twice the height of an iPhone 13 viewport
  (664 px), so the most either could ever intersect was **0.53**. Measured
  against the live page with Safari's own engine: a full read reported two
  sections, not four. The rule is now half the *screen*, or half the section
  when it is shorter than the screen, so neither end is unreachable.

## [0.73.0] — 2026-09-04

### Added
- **The landing page reports on itself.** Everything this product knew about a
  visitor began when they submitted the form; whoever read the page and left was
  invisible. `landing_sessions` now records, per visit, which network sent it
  (from the UTM or the referrer host), the device, browser and OS families, the
  in-app browser when it is one, the country — and the region and city once
  Cloudflare's visitor-location transform is switched on — how far the visitor
  read, which sections they reached, taps on *call* and on the consult form,
  whether the form was started and sent, and the lead it became. Behind it,
  `landing_events` keeps the raw stream for `LANDING_EVENTS_RETENTION_DAYS` (90).
- **A submission is joined to the visit that produced it.** The form sends the
  visit's key alongside the rest, so a lead can be traced back to the video that
  brought it. The field carries no shape pattern on purpose: rejecting a
  malformed one would cost the *lead*, and it may only ever cost the report.
- `LANDING_SESSIONS_PER_DAY` (20,000) bounds how many permanent rows an
  anonymous caller can create. The rate limit bounds the speed of writing them
  and not their number, and sessions are never deleted by age — that would
  rewrite the denominator of every historical funnel.

### Privacy
- No cookie and no identifier that outlives the tab; the visit key lives in
  `sessionStorage`. No IP address is stored, and the user agent is reduced to a
  family before it is written. **Global Privacy Control is honoured**: with it
  set the page sends nothing at all. See `docs/public-capture-form.md`.

## [0.72.0] — 2026-09-04

### Fixed
- **The watermark check was reading the photograph, not the watermark.**
  `verify.brand_is_present` correlated the top-right crop of the frame against
  `dhs-mark.png` put through `convert("L")` — which throws the alpha away. The
  mark is 600×262 RGBA and **47.9% of it is fully transparent with black
  underneath**, so half the reference was pixels `overlay` never draws, matched
  against the picture behind them. A dark photograph agreed with them and a
  pale one did not: measured over the same mark, correctly composited, the old
  reading ran from 0.998 on a dark ground to 0.000 on a pale one. Piece 10 was
  refused three times at 0.014 with its mark in the frame.

  It now compares **only the pixels the mark's alpha says were drawn**. The six
  renders this installation has delivered — whose old scores spread from 0.170
  to 0.892 — all fall between 0.981 and 0.994, which is the measurement that
  proves the spread was the picture and not the mark. A mark with no alpha
  channel counts as opaque throughout, so an uploaded logo still works.

  The threshold moved from 0.15 to **0.80, and it had to**: with the mask, the
  opposite corner of a real render — real photograph, no mark — scores as high
  as 0.647, so 0.15 would now accept a frame with no mark in it. The number
  sits between the two measured populations. `tests/data/pale-corner.png` is
  that corner, kept so the threshold has a test that goes red when it is
  lowered; a synthetic negative cannot do that job, as a foreign logo scores
  −0.05 and is rejected at any threshold.

- **The console animated a render that was over.** `RenderProgress` only
  branched on `queued`; every other state — `failed` included — fell through to
  the spinner and showed the last stage the worker managed to report. Piece 10
  sat at "Adding captions and the end card, 88%" for hours with nothing running
  on any machine. Failed and finished states now say so, without a spinner.

- **A piece whose render failed had no way out but Reject.** The Rebuild button
  was hidden behind `!!piece.media_path`, and a failed render leaves no file —
  yet `rebuild_piece` never required one. The only exit offered was throwing
  away a script that was fine. Rebuild is now offered on a failed render, and
  it clears the dead job's `stage`/`progress` rather than leaving the new
  render sitting at the percentage the old one died at.

### Changed
- **A failure another attempt cannot change is no longer retried.** `/fail`
  takes `terminal` (defaulted, because `extra="forbid"` would 422 a worker that
  has not been updated), and the worker sets it for `verify.Rejected` and
  nothing else — a verdict on our own finished file renders identically next
  time, and each attempt pays for a fresh narration. Piece 10 spent three in
  seventy-one seconds. Provider outages keep all three attempts, including the
  "no image provider produced a single picture" case, which *is* an outage.

## [0.71.1] — 2026-09-03

### Fixed
- **The brokerage was identified two different ways.** The videos burn in
  "Engel & Völkers Aspen" (`agent_settings.brokerage_line`) and the landing said
  "Engel & Völkers" (`NEXT_PUBLIC_LANDING_BROKERAGE`), so a visitor who watched
  a short and then opened the site read two identifications of the same
  brokerage. That is the identification Colorado requires real-estate
  advertising to carry, not a styling choice. The site now matches the videos.
  Only invisible until v0.71.0 put the brokerage in the wordmark, the footer and
  the title.
- **The footer's staff link left two errors in every visitor's console.** As a
  `next/link` to `/login` it was prefetched, the middleware answered 308 to the
  panel hostname, and the browser blocked the cross-origin RSC fetch:
  `Failed to fetch RSC payload … Falling back to browser navigation`. It is now
  a plain anchor on `STAFF_LOGIN_HREF`, which points at the panel directly when
  both hostnames are configured and stays relative when they are not.

## [0.71.0] — 2026-09-03

### Fixed
- **The page never said whose it is.** Measured on the live site: the string
  "Denver Home Story" appeared **zero times** — the header and the mobile menu
  rendered the advisors where the design puts the brand, the `<title>` read
  "Natalia & Robbie · Engel & Völkers — Colorado real estate", and the footer
  and hero copy named nobody. Every visitor arrives from a video the brand
  posted, so a page that never repeats that name reads as the wrong address.
  The brand now leads one shared wordmark used by both the header and the menu,
  the title, Open Graph card, home-screen label, footer line and the hero's
  first sentence. It comes from `NEXT_PUBLIC_LANDING_BRAND` like every other
  fact on this page: unset, the page is byte-for-byte what it was.
- The public name had **two** derivations — `app/page.tsx` built it inline and
  `app/contact/layout.tsx` built it again under a comment claiming they were
  "the same source, so the two never drift apart". They were already two. One
  derivation now lives in `lib/landing.ts` and both pages import it.

### Changed
- **`prefers-reduced-motion` now stops half way.** It used to park the hero
  film on its first frame along with the parallax and the drifting headings,
  which left that visitor scrolling five screens over a still image — the
  page's opening copy deleted, not its motion. The film follows the reader's
  own scroll rather than animating on its own, so it stays; the decorative
  parallax and drift stay off, which is what the setting is for. The design
  disables neither.

## [0.70.0] — 2026-09-03

### Added
- **The phone has navigation again.** The header's four links are `md:inline`,
  so below 768px the public site offered no way at all to reach Markets or
  About — the state v0.69.0 shipped in. The design's menu is back: a
  full-screen panel with the four destinations numbered 01–04 and a call
  button, which appears only where a phone number is configured. It is
  rendered outside the hero on purpose — the sticky stage is `overflow-hidden`
  and the engine's fallback puts `will-change: transform` on it, either of
  which would crop a `position: fixed` overlay to the film. Measured at
  390×844: the panel covers the viewport exactly, focus enters the close
  button, Escape closes it and hands focus back, the page does not scroll
  behind it, and twelve tab presses never leave it — that last one only after
  a focus trap was added, because `aria-modal` does not change the browser's
  tab order and the ninth tab was landing in the consult form behind the panel.
- The footer links the brand's own Instagram, YouTube and TikTok, each read
  from the environment and each rendered only when it has been configured.
  Privacy and Terms, which the design also lists, are deliberately absent:
  those pages do not exist, and this page does not link to what is not there.

### Changed
- **The hero runs the design's engine again, not a paraphrase of it.** The
  playhead follows the scroll at the design's two speeds with its 400ms hold
  instead of a rate recomputed every frame; the reveal thresholds, timings,
  stagger and offsets go back to v6's, so a section now appears as its edge
  enters the screen rather than a full screen early; and the reveal blur is
  skipped on a coarse pointer, where it is the most expensive thing on the
  page and the least visible.
- The hero also carries the design's fallback for a stage whose `sticky` did
  not stick — measured by injecting the exact CSS that broke this page once:
  without it the stage runs away to −878/−1755/−2808px, with it it holds at 0.
  It recovers rather than prevents: the check can only run once the reader is
  40px into the hero, so a broken stage is briefly unpinned before it engages.
- The stage is sized in `svh` rather than `dvh`, so a phone toolbar folding
  mid-scroll no longer resizes the film under the reader.
- `contain: paint` on the clip reveal, and `:hover` neutralised on touch so a
  tapped link does not keep the gold colour.
- Not adopted from the design, with the number written down: `preload="none"`
  plus `data-src` on the hero video moves the clip's bytes transferred before
  the poster completes from 11,254 to 0 — 11KB of 17.8MB, with the poster
  landing at the same 2.1s. That is not an optimisation worth the claim.

## [0.69.0] — 2026-09-03

### Changed
- **The landing's hero is the v6 design: a scroll-driven film.** The house clip
  is pinned to the viewport for several screens of scrolling; the scroll drives
  its playhead (forward as real playback at a variable rate, backwards as a
  seek) while four captions take turns over it — the opening, who we are, how
  we work, and the consult with its two buttons — above a hairline progress
  bar. The header sits on the film in cream. Market cards gain the design's
  inner parallax; the consult background ships at 2400px for retina screens.
  Everything that carries weight is untouched: the real consult form (captcha,
  TCPA consent, notice to the agency), both languages, the business facts read
  from the environment, and the staff login link.
- Two deliberate departures from the design, written down in
  `LandingEffects.tsx`: the clip does not loop past the end of the hero (it
  cannot — it ends on the house and opens in a different room), and under
  reduced motion the captions still crossfade with the scroll while the video
  stays on its first frame.
- The poster is the clip's own first frame (1280px), so the page reads as
  seamless before a byte of video arrives; the v4 house plate is gone.

## [0.68.0] — 2026-09-03

### Added
- **A publishing queue: one slot a day per channel.** Approved pieces used to
  go out with `shareNow` on the next tick — six posts in 107 seconds — so
  "when will this publish?" had no answer to give. Each piece is now handed to
  Buffer with a `dueAt`, at that channel's own local hour, so two videos never
  share a channel's day and the same video goes out at three different times.
- Buffer has **no mutation for a channel's posting schedule** (measured: 14
  mutations, none of them schedule), so the rule lives in code where a test can
  hold it to account. `CONTENT_SCHEDULE_ENABLED=false` restores the old
  behaviour without a redeploy.
- Migration `050_publication_schedule`: `content_publications.scheduled_at`,
  `.external_url`, and a `scheduled` publication status. SCHEDULED is
  deliberately **not** terminal — the piece stays PUBLISHING, which is what
  keeps its media URL serving and its text un-editable while Buffer holds a
  copy.
- A reconciler asks Buffer, in one aliased query per tick, what happened to the
  posts whose hour has come. `sent` publishes and harvests the real platform
  link; `error` fails with Buffer's own message; a post deleted in Buffer's
  interface is recorded as gone so the piece can close. The status labels were
  read out of Buffer's schema by introspection, not guessed.
- The console's Approved tab covers `approved` **and** `publishing`, shows the
  date per channel in the agency's timezone with a countdown that actually
  moves, and a new **Published** tab carries the link to the real post — until
  now a video left the console the moment it succeeded.
- Pieces are queued in the order they were **approved**, not by id. With one
  slot a day the difference between the two is days of waiting.

### Fixed
- A queued piece cannot be edited or rejected. Both refusals already existed;
  they are now pinned by tests, because days-long PUBLISHING is new.

## [0.67.11] — 2026-09-03

### Fixed
- **The Telegram bot token no longer reaches the log.** `httpx` logs the full
  request URL at INFO for every call, and Telegram's API carries the token in
  the path, so the doorbell added in 0.67.10 wrote the live credential into
  `docker logs` the first time it succeeded. A logging filter redacts
  `/bot<token>` as the record is written.
- It **redacts, it does not silence**: the `HTTP Request: ... 200 OK` line stays,
  because that line is the only evidence a notice actually went out.
- The filter renders the record through `getMessage()` rather than reading
  `record.msg`: `httpx` passes the URL in `record.args`, so a filter that only
  looked at the format string would find nothing to redact and keep leaking.
- Installed on the `httpx` logger **and** on every root handler — a filter on a
  logger never sees records that propagated up from its children. The root half
  is not redundancy: it is the only thing covering `httpcore`, `urllib3` and
  every other logger nobody thought to name.
- **A second credential was found while auditing the first, and it was live.**
  `services/discovery.py` sends `SERPAPI_API_KEY` as an `api_key` query
  parameter, with the key set and `DISCOVERY_SIMULATED=false` in production, so
  it was being written to the container log on every search. Credentials passed
  in a query string are now redacted too, matched by parameter **name** —
  `api_key`, `access_token`, `hub.verify_token`, `secret`, `signature` and
  friends — because a secret has no shape worth matching. The surrounding
  parameters survive: a log line still has to say which request was made.
- Also installed on uvicorn's own loggers. `uvicorn.config.LOGGING_CONFIG` gives
  them private handlers with `propagate: false`, so they never reach a root
  handler — and `uvicorn.access` logs the full inbound request line, query
  string included (Meta's webhook verification sends `hub.verify_token` there).

### Known limit
- The filter **cannot see a traceback**. `record.exc_info` is rendered by the
  Formatter, which runs after every filter, and `httpx.HTTPStatusError` carries
  the full URL in its message. Adding `raise_for_status()` to a caller that puts
  a credential in its URL would leak again with nothing going red.

## [0.67.10] — 2026-09-03

### Added
- **A Telegram notice when a video becomes approvable.** The machine produces on
  its own and the human gate had no bell: four pieces piled up waiting while
  everything depended on somebody remembering to open the console. Fired after
  the commit that makes the render durable, and conditioned on the RESULTING
  state rather than on the transition — a clean generated piece is already in
  NEEDS_APPROVAL when its render lands, so a bell wired to "the advance
  happened" would be silent on the commonest path of all.
- The body carries a piece id, a count and a link — never the hook, the script
  or the caption. A message with the text invites approving from a phone
  without watching the video, which is what the gate exists to prevent.
- Settings `TELEGRAM_BOT_TOKEN` / `TELEGRAM_CHAT_ID`, empty by default: with no
  token nothing is attempted and the reason is logged once.

## [0.67.9] — 2026-09-03

### Added
- **A spoken sign-off inviting the viewer to the site**, said as the address
  appears on screen. Written phonetically — "Denver Home Story dot com" — because
  `worker/spoken.py` deletes anything shaped like a URL before the narrator sees
  it, and rightly: read aloud, a URL is "denverhomestory dot com" at best. As
  words there is nothing to strip, and it reaches the captions for free, since
  those are transcribed from the audio.
- Three sign-offs rotate, written by hand rather than by the model: one fixed
  line is heard thirty times a month, and a line invented daily is one that
  eventually promises more than the funnel delivers.

### Fixed
- The sign-off is materialised from `script`, not appended to `narration`. The
  model never returns that field — measured on every generated piece in
  production, `length(narration)` equals `length(script)` exactly — so appending
  to it would have produced a narration consisting of the sign-off ALONE.

## [0.67.8] — 2026-09-03

### Added
- **The content queue says what the render is actually doing.** "The video is
  still being made" was shown for three different situations — queued, being
  worked on, and waiting for the render machine's agreed hours — behind one
  spinner. The owner watched it for an hour looking for a fault that was a
  schedule. `render_jobs` gained `stage`/`progress`, which the worker fills in
  as it narrates, transcribes, fetches pictures and assembles; `monitor_state`
  gained `detail`, where the worker's heartbeat records whether this tick fell
  inside its hours. The bar is never invented on the client: with no report it
  is indeterminate rather than a number that moves on its own.
- Migration `049_render_progress`.

## [0.67.7] — 2026-09-03

### Added
- **Rebuild a generated piece from its own script.** A rendered piece used to be
  final: the only way to get a video that benefited from a change to the
  renderer was to wait for tomorrow's script — a strange thing to tell somebody
  who just changed the renderer because they did not like the video. It costs a
  narration; the pictures come back from the cache by prompt hash. A RECORDED
  piece is refused, and that is a safety rule rather than a limitation: once the
  render has replaced `media_path`, that field is the only copy of what the
  agent filmed.

## [0.67.6] — 2026-09-02

### Fixed
- **A piece with no video can no longer be approved.** A generated piece reaches
  NEEDS_APPROVAL as soon as its text is clean, while the render is still
  running, so the console offered an Approve button beside a script. It was
  pressed on 2026-09-01: the worker finished, `_refuse_unless_awaited` returned
  409 because the piece was no longer awaiting a render, three attempts, job
  dead. The piece is approved, empty and unpublishable — the publisher requires
  `media_path` — and nothing said a word. The API refuses with the reason and
  the console shows "the video is still being made" instead of the button.

## [0.67.5] — 2026-09-02

### Fixed
- **`needsApproval` is sent explicitly.** It is non-null in Buffer's schema and
  we were relying on its default. Had that default been `true`, the post would
  have waited in Buffer's own approval queue while `createPost` still returned
  an id — and this system would have recorded PUBLISHED for something nobody
  published.
- A test booked "three days from now" and the office is open Monday to Friday,
  so it passed or failed by the day of the week the suite ran on. It now lands
  on a weekday, and its failure no longer reads "the booking never reached
  Cal.com" when the real answer is "that is a Saturday".

## [0.67.4] — 2026-08-31

### Fixed
- **`HEAD` on the public media route.** Starlette's `Route` adds HEAD to
  anything answering GET; FastAPI's `APIRoute` does not, so `@router.get`
  returned 405. Buffer probes with HEAD before downloading and refused the post
  with "Video could not be read from its URL" — a message pointing at the file,
  the URL and the tunnel, none of which were the problem.
- **Required post metadata per platform**, read out of Buffer's schema by
  introspection after the first real attempt was refused three times: YouTube
  needs `title` + `categoryId`, Instagram needs `type` + `shouldShareToFeed`.
  `isAiGenerated` now goes to all three — every one of them exposes it.
- The caption's AI disclosure said "Contains AI-generated visuals" on videos
  whose every picture is a licensed Pexels photograph. It names the synthetic
  narration instead, which is what is actually true of every generated piece.

## [0.67.3] — 2026-08-30

### Fixed
- **Generated videos ended four words early.** Scene spans ran from the first
  word of a group to the last, so every pause BETWEEN groups belonged to no
  scene. The picture track came out shorter than the voice by the sum of those
  pauses and `-shortest` took the difference off the end — exit code 0, nothing
  in the log. Spans now tile the audio; `apad` plus an explicit length replaces
  `-shortest`; and the result is measured against the last word before the
  render continues.
- The end card is timed against the video's measured length, not the planned
  one, so the brokerage identification cannot be squeezed off the end.

### Changed
- Captions are yellow (#FFFF00) on a heavy black outline, and the spoken word is
  drawn at 126% as it is said.

## [0.67.2] — 2026-08-30

### Corregido — lo que destapó encender la generación de verdad

- 🔴 **«single-family home» retenía borradores.** Es como el sector inmobiliario
  estadounidense llama a una vivienda unifamiliar, y la denylist veía «family»
  como palabra suelta. Cazado en la primerísima generación real. La exención
  quita el compuesto ANTES de comparar, así que «a family standing outside a
  single-family home» sigue cayendo por el primer «family».
- 🔴 **La organización «Demo» generaba su propio contenido cada día.**
  `run_for_every_org` visita todos los inquilinos por diseño y nada le decía de
  quién es este carril: dos facturas de LLM al día —y dos de imágenes en cuanto
  Kling tenga clave— para contenido que nadie miraría y que el publicador
  habría rechazado igual. `CONTENT_PUBLISH_ORG_ID` pasa a llamarse
  **`CONTENT_ORG_ID`** y lo consultan **todos** los trabajadores del carril: el
  escritor, las dos colas de render y el publicador. Es una sola pregunta.
- El primer guion volvió **truncado** y se tiró a la basura: `max_tokens=900`
  era el tope de cuando un borrador eran tres cadenas cortas. Sube a 2000, y el
  prompt deja de pedir `narration`, que duplicaba `script` casi palabra por
  palabra.
- Un borrador envuelto en ```` ```json ```` se descartaba como malformado. Una
  generación pagada perdida por tres comillas invertidas.
- Los subtítulos partían un precio en dos líneas y ponían un espacio antes de
  la coma: se conserva el espaciado que Whisper indica y un fragmento que
  continúa una palabra nunca abre línea.

## [0.67.1] — 2026-08-30

### Corregido — hallazgos de la auditoría del carril B

- 🔴 **El filtro Fair Housing no leía la narración ni los rótulos.** Los dos
  campos que estrenó la v0.67 eran justo los dos que ninguna puerta miraba: un
  guion podía decir «great schools» y «perfect for families» **en voz alta, en
  un vídeo publicado**, con la fila registrando cero hallazgos. Tercera vez que
  este repo envía un filtro que no cubre el carril vivo. Ahora hay **una sola**
  función, `content_studio.text_violations`, que el escritor, la consola y la
  puerta de publicación comparten — tres copias de «qué campos cuentan» es
  exactamente cómo se añade un campo al producto y se olvida al filtro.
- 🔴 **Editar una pieza borraba el hallazgo contra una imagen.** Nadie puede
  editar las escenas desde la consola, así que la única salida para una pieza
  retenida por un prompt rechazado era tocar un texto o pulsar Enviar — y eso
  recalculaba los hallazgos desde tres campos, los limpiaba, y el obrero
  acababa **pagando por dibujar el prompt que la puerta había rechazado**.
- «$1.2 million» se leía «one point two **dollars** million». Ahora las escalas
  escritas con palabra (million, billion, thousand) valen igual que la letra.
- Un vídeo del carril B **sin voz** ya no se acepta: el panel exige pista de
  audio para ese tipo de trabajo, en vez de fiarse de que el obrero la ponga.
- La denylist de personas tenía huecos de singular/plural entre sus propias
  palabras («neighbors» sí, «neighbor» no; «toddler» sí, «toddlers» no).
- El carril B ya no se encola sin línea de brokerage: el obrero fallaba, el
  enfriamiento de 24 h lo reencolaba, y cada vuelta costaba una narración y
  seis imágenes de pago.
- Las escenas sobrantes cuando hay más planos que palabras ya ocupan tiempo
  real; antes se pagaba su imagen y nunca aparecía en pantalla.
- Dos tests que no podían fallar: el del cargo al saldo de Kling (llamaba al
  contador a mano) y el de los precios (solo probaba «$1.2M»).

### Añadido

- **La voz del canal, elegida por el dueño**: `English_CalmWoman` a velocidad
  1,06 con emoción — cálida sin sonar a anuncio. La velocidad no es adorno: la
  emoción sola estiraba el mismo guion de 15,5 s a 17,9 s.

## [0.67.0] — 2026-08-30

### Añadido — el carril B: guion → vídeo narrado

- El borrador generado gana `scenes` (4-6 planos con `visual_prompt` y
  `on_screen_text`) y `narration` — migración **048**. **El vídeo se construye
  ANTES de la aprobación**: lo que una persona aprueba es el vídeo, no una
  descripción de él.
- **Fair Housing se aplica también a la imagen**: cada `visual_prompt` pasa el
  filtro de frases Y una denylist de descriptores de personas
  (`fair_housing.picture_violations`). Un fotograma lleno de un solo tipo de
  hogar dice quién es bienvenido sin una sola frase que nadie pueda editar.
- `services/lang_guard.py`: guarda de idioma **sobre el texto NARRADO**, no
  sobre el titular, y caza también la MEZCLA — que es lo que un modelo produce
  de verdad cuando sus instrucciones y su contexto no coinciden.
- Obrero: narración por MiniMax T2A (edge-tts de respaldo), imágenes por Kling
  → Pexels → tarjeta de marca, planos **cortados a la voz** con los tiempos de
  Whisper, y `worker/spoken.py` que convierte cifras en palabras («$450,000» →
  «four hundred and fifty thousand dollars»). Caché de imagen **en el punto de
  pago** y tope diario propio: ese paquete de Kling es un saldo compartido con
  otros dos proyectos.
- La declaración «Contains AI-generated visuals» va en el caption de las piezas
  generadas y **solo** en ellas: un clip que alguien filmó no es generado.

### Corregido — hallazgos de la auditoría de v0.66.0

- 🔴 **La música cortaba la narración por la mitad.** El comando emitía un
  SEGUNDO `-filter_complex`; ffmpeg se queda con el último, así que el grafo de
  vídeo desaparecía y `[0:a]` se consumía dos veces. Medido: vídeo de 6 s con
  audio de 2,5 / 3,5 / 3,0 s en ejecuciones sucesivas del mismo comando, con
  código de salida 0. Ahora es un solo grafo con `asplit`. El test que existía
  comprobaba una subcadena y no podía verlo; el nuevo renderiza y mide.
- 🔴 **Un obrero rezagado podía pisar un vídeo ya publicado** y borrar el
  fichero aprobado. `/result` y `/fail` exigen ahora que el trabajo esté
  reclamado y la pieza siga esperando vídeo — y se comprueba ANTES de gastar la
  subida.
- Un resultado ya no mete en la cola de aprobación una pieza con hallazgos
  pendientes (era una segunda puerta que se saltaba el filtro de la primera).
- Modelo de voz **por idioma**: `small.en` era inglés puro en un producto
  bilingüe.
- Los errores de ffmpeg llegaban VACÍOS a la persona: se leía `stdout` con los
  errores en `stderr`.
- Un trabajo FALLIDO ya no es una condena perpetua para el clip: se reintenta
  pasadas 24 h, así que un disco lleno una tarde no lo mata para siempre.
- Nada queda en el volumen cuando la entrega se rechaza.
- **Los tests del obrero no corrían en CI** — `testpaths` apuntaba solo a
  `backend/tests`.
- 🔴 **`violations=None` se guardaba como JSON `null`, no como SQL NULL**, así
  que `IS NULL` no casaba nunca y el barrido del carril B no encontraba trabajo.
  `message.py` ya llevaba `none_as_null=True`; el modelo de contenido no lo
  había heredado. La 048 normaliza las filas existentes.

## [0.66.0] — 2026-08-30

### Añadido — el obrero de render y los subtítulos

- Migración **046** `render_jobs` (RLS default-deny) y **047**
  `monitor_state.last_heartbeat_at`. El carril A deja de renderizar en el
  contenedor de la API y **encola** el trabajo para la máquina que tiene el
  equipo de vídeo; el camino local se conserva como respaldo
  (`RENDER_WORKER_ENABLED=false`), no es código muerto.
- `worker/`: paquete propio, sin importar nada de `backend/`. **Tira, nadie le
  empuja** — ningún puerto se abre en la máquina de render. Subtítulos con
  faster-whisper en **CPU** (la GPU de esa máquina es de otro proyecto),
  ensamblado 9:16 sin recorte, marca arriba a la derecha, brokerage y dominio
  quemados al final, y **verificación mirando un fotograma**: el vídeo se
  correlaciona contra la marca que debía llevar, porque en el proyecto vecino
  salió uno con la marca de otra empresa pasando todas las puertas.
- Router `/api/v1/internal/render-jobs` con token propio. **Token vacío = 503**,
  nunca abierto. El guard va en el constructor del router: FastAPI copia esa
  lista al registrar cada ruta, así que asignarla después no protege nada.
- Vigía del obrero: avisa **por cambio** y solo cuando hay trabajo esperando —
  un obrero ocioso con la cola vacía no es una avería.

### Corregido — hallazgos de la auditoría de v0.65.0

- 🔴 **Una pausa por cuota dejaba plataformas sin publicar para siempre.** El
  conjunto de «ya hechas» incluía las filas `PENDING`, así que la plataforma que
  un 429 liberaba se saltaba en cada tick siguiente y la pieza se quedaba en
  `PUBLISHING` sin nadie que la rescatara. Ahora `PENDING` es trabajo pendiente
  y su fila se reutiliza.
- **Una pieza fallada y vuelta a aprobar no podía publicarse nunca.** La
  segunda aprobación de una persona tiene que significar algo: las filas
  `FAILED` del intento anterior se liberan al empezar un episodio nuevo.
- 🔴 **Cualquier organización publicaba en los canales de la primera.**
  `BUFFER_CHANNEL_*` es un solo juego de ids para toda la instalación y el
  barrido corre para TODAS las organizaciones — y producción tiene dos (la real
  y una «Demo» en trial). Sin esto, una pieza aprobada en la demo se publicaba
  en los canales de Denver Home Story. `CONTENT_PUBLISH_ORG_ID` dice de quién
  son; sin él, con más de una organización, no se publica nada.
- El test de la pausa por cuota **no podía fallar**: comprobaba el estado
  intermedio y nunca el siguiente tick.

## [0.65.0] — 2026-08-30

### Añadido — la publicación a los canales (Buffer)

- `services/buffer_publisher.py`: una pieza APROBADA se publica en YouTube,
  TikTok e Instagram por Buffer. **Reclamar-luego-registrar por PUBLICACIÓN**:
  la fila de `content_publications` se escribe y se confirma ANTES de la
  llamada, así que una caída no puede confundirse con «nunca se intentó» y
  convertirse en un segundo post público. Una fila atascada en `PUBLISHING` no
  se reintenta sola: aflora en la consola para una persona.
- **La puerta se consulta al publicar, no al aprobar**: `ensure_publishable`
  relee la pieza bajo bloqueo (estado, línea de brokerage, filtro Fair Housing).
  `test_content_gate_is_absolute.py` ahora lo verifica por AST — la promesa que
  ese fichero llevaba escrita desde v0.52 y no podía cumplir sin un publicador.
- **Guarda de organización**: antes de publicar nada, el sistema pregunta a
  Buffer qué canales tiene la organización configurada y se niega si los ids no
  son suyos. Es el fallo exacto que publicó un vídeo en el canal de otra marca
  en el proyecto vecino.
- Ruta pública `GET /api/v1/public/content/{id}/media`: dirección **estable**
  (Buffer descarga al publicar y rechaza URLs firmadas o caducables) cuya puerta
  es el **estado** de la pieza. Un borrador, una pieza rechazada y una
  inexistente devuelven el mismo 404. Responde peticiones `Range`.
- `_content_publish_loop` + ajustes `BUFFER_*` y `CONTENT_PUBLISH_*`, todos
  apagados y simulados por defecto. `scripts/buffer_channels.py` lista los ids
  de canal sin imprimir el token.

### Corregido

- `BodySizeLimit` respondía `http.disconnect` a la segunda lectura del cuerpo, y
  Starlette escucha ahí la desconexión de **toda** respuesta en streaming: el
  resultado eran cabeceras correctas con **cero bytes**. Ahora delega en el
  servidor, que es quien sabe si el cliente se fue.

## [0.64.2] — 2026-08-28

### Corregido

- El zoom del parallax (1,154×) más el recorte centrado de `object-cover` se
  comían ~17 % de la parte alta del retrato del equipo — la frente de Robbie.
  El encuadre ancla ahora en `50% 12%` y el parallax baja a 0,10.

## [0.64.1] — 2026-08-28

### Añadido — el motor de efectos del diseño v4

- Portado el motor de `deploy-v4` de Claude Design (coreografía de scroll por
  atributos `data-*`): la casa del héroe sube y escala con el scroll y su vídeo
  se frota los primeros 30 % y luego corre libre; reveals con stagger; drift de
  títulos; parallax del retrato y del panel; carril de mercados arrastrable.
- `prefers-reduced-motion` deja la página estática correcta. NO se portó el
  truco de mesas de trabajo fijas del diseño (la página es responsive real) ni
  su CTA telefónico: el formulario real sigue siendo el punto de conversión.
- Vídeo del héroe comprimido a 4,8 MB con keyframes densos (el frotado fija
  `currentTime` constantemente).

## [0.64.0] — 2026-08-28

### Añadido — la landing de Denver Home Story

- La página pública pasa al diseño v4: héroe cinematográfico con vídeo/poster,
  sección «nosotros dos» con retrato, «cómo trabajamos», tres mercados y el
  formulario de consulta sobre panel oscuro. Cormorant Garamond auto-hospedada.
- **El formulario avisa a la agencia**: cada captura real manda un correo a
  `booking_contact_email` con nombre, teléfono, email, mensaje y atribución,
  registrado en el hilo como nota interna. Un duplicado no avisa dos veces y
  un fallo del aviso jamás rompe la captura.
- **Pausa de citas automáticas** (`BOOKING_OFFERS_PAUSED`): mientras las citas
  se cuadran en persona, el chat no ofrece huecos (instrucción de callback en
  su lugar) y las herramientas de voz prometen la llamada. El panel manual no
  cambia. Tres mutaciones verificadas en rojo.
- El formulario exige email también en el navegador y el 422 `email_required`
  tiene mensaje propio; el subtexto promete lo que el embudo cumple.

## [0.63.1] — 2026-08-28

### Corregido — antes de encender el calendario real

- **El idioma del asistente de Cal.com**: las confirmaciones y recordatorios al
  cliente iban cableados en español, contra la norma de que los clientes van en
  inglés.
- **Abrir la página ya no puede vaciar la oferta**: aprovisionar crea una agenda
  deliberadamente vacía, y una fila activa desde el nacimiento haría que el
  asistente prefiriera ese calendario vacío al de la agencia — cero horas
  ofrecidas porque alguien miró una página. Las filas nacen apagadas; **guardar
  horas es el interruptor**, y vaciarlas todas lo apaga.

## [0.63.0] — 2026-08-28

### Añadido — «Mi disponibilidad»: cada agente declara su horario

Hasta ahora el producto **no tenía forma de decir cuándo puede trabajar una
persona**, y no era una función que faltara sino un sustantivo: nada en el
esquema pertenecía a un agente, así que «la disponibilidad de Natalia» no se
podía ni escribir. Las horas que el asistente ofrecía salían de una lista fija
—10, 11, 14, 15 y 16— que nadie había elegido.

- **Página nueva, Disponibilidad.** Cada usuario entra con su Google y fija sus
  franjas por día y por **tipo de cita**: visita a propiedad, valoración de
  vivienda, llamada de consulta y jornada de puertas abiertas, cada uno con su
  duración y su margen de desplazamiento.
- **El asistente cita ese horario en los DOS carriles**, voz y mensaje. Convertir
  solo uno habría dejado al teléfono ofreciendo las horas reales del agente y al
  chat las de la agencia — dos respuestas distintas a la misma pregunta.
- **Quien quiere vender reserva una valoración**, no una visita de comprador.
- Cada cita registra **de qué tipo es y de quién es**, que es lo que permitirá
  que entre un segundo agente sin que se ofrezcan las horas del otro.

**Seguridad:** el correo del agente sale del token de sesión y de ningún otro
sitio — no hay parámetro ni campo donde nombrar a otra persona. La contraseña
compartida de oficina, que da acceso sin identidad, queda fuera de estas
páginas.

**Límite conocido, dicho en voz alta:** con una sola cuenta de Cal.com los
conflictos se leen de los calendarios conectados a esa cuenta. Mientras reserve
un solo agente no se nota; el día que reserve un segundo hará falta Cal.com de
pago.

## [0.62.0] — 2026-08-27

### Corregido — la cancelación no salía de nuestra base de datos

- **`cancel_visit` no avisaba a nadie.** `send_visit_invitation(cancelled=True)`
  y el `METHOD:CANCEL` de `icalendar.py` estaban escritos, comentados y **sin
  llamador**: los dos únicos usos eran reservas. La cita seguía en pie en el
  calendario del cliente y en el del agente.
- Y el flag **no estaba completo por dentro**: solo llegaba al `.ics` y al
  `method=` del MIME, así que el correo habría dicho *«Your visit is
  confirmed»* con un adjunto que la cancela. Textos de cancelación EN/ES.
- **`SEQUENCE`**: `build_visit_ics` lo aceptaba y nadie lo pasaba. Un CANCEL con
  `SEQUENCE:0` **puede ignorarse** (RFC 5546) y Outlook lo ignora.
- El aviso sale **después** del commit y su fallo **no** revierte la
  cancelación. `local_only` también avisa: significa «no llames al proveedor»,
  que es cuando más importa que lo sepa una persona.

### Corregido — el expediente de una llamada y el nombre de la cita

- `get_conversation_for_lead` no desempataba por `id`. Una llamada escribe su
  transcripción entera al colgar: **27 filas sobre 2 marcas de tiempo**, y
  Postgres las devolvía en cualquier orden.
- La cita lleva ya el nombre que dijo quien llamó (`visit.title`). `lead.name`
  **no** se toca: un nombre corregido a mano no lo pisa una transcripción.

## [0.61.0] — 2026-08-27

### Cambiado — la plataforma deja de asomar por las superficies del cliente

Regla del dueño: **Eko AI Realtors es la plataforma DETRÁS de
`denverhomestory.com`; su público no debe verla.**

- **La asistente telefónica es ahora «Clara»**, de Natalia y Robbie en Denver
  Home Story. Y si le preguntan qué es, **dice que es una IA sin evasivas**:
  hoy ninguna ley de Colorado lo exige (la SB 24-205 nunca entró en vigor; su
  sustituta llega el 1-ene-2027), pero quien reserva una visita creyendo hablar
  con una persona y luego se entera, reclama al broker con licencia.
- **`/about` sale del dominio de marca.** Esa página vende *esta plataforma* a
  inmobiliarias; servírsela a un vendedor de casa llegado de un vídeo era la
  peor página disponible ahí. Estaba en `PUBLIC_PATHS`.
- **El nombre de pantalla de inicio.** Los metadatos de Next se *mezclan*, no se
  reemplazan: la landing heredaba «Eko AI Realtors» del layout raíz.

### Corregido — dos trampas que muerden al configurar los dominios

- Un `Host` acabado en punto (`www.denverhomestory.com.`) es el **mismo nombre**
  para DNS y otra cadena para `===`: caía por todas las comparaciones y servía
  el panel interno bajo el dominio de marca. Normalizado en ambos lados.
- `BRAND_URL == PANEL_URL` producía **redirección infinita**. Ahora se trata
  como «sin configurar». La guarda deja además de comprobar las URLs:
  `hostOf("") === ""`, así que esas cláusulas eran código muerto con forma de
  comprobación.

## [0.60.0] — 2026-08-27

### Añadido — el expediente de la cita, y la atribución que ya se guardaba

- **La invitación de la cita entra en la conversación del lead.** Hasta ahora
  `visit_invite.py` llamaba a `send_email` directo: el correo comercialmente
  más importante del embudo no dejaba rastro en el panel.
- La copia que recibe la agencia se guarda como **nota interna**
  (`messages.internal`, migración 044). Está en el hilo del lead porque es su
  expediente, pero **nunca fue un mensaje para él**, y por eso la excluyen
  cuatro sitios: el barrido de reenvío (`delivery.py::_still_owed` — sin ese
  filtro, la nota con el nombre y el teléfono del propio lead le habría sido
  **entregada a él**), los dos constructores de historia del LLM, y el Inbox.
- **La regla del Inbox era la más sutil**: `reached_somebody()` decidía «quién
  habló el último». La nota interna alcanzaba a la agencia, no al lead, así que
  un lead con una pregunta sin responder salía del triaje **en silencio** al
  agendarle una visita. Peor en el lead solo-teléfono, donde esa nota es la
  única fila que se escribe.
- **El registro reutiliza el hilo ACTIVO más reciente del lead**, no crea uno
  de email. Crearlo lo convertía en «primario» (nace con `last_at` = ahora): el
  composer del panel saltaba a email para un lead que solo tiene teléfono
  —todo envío moría con `channel_identifier_mismatch`— y las sugerencias
  devolvían `empty_conversation`. Solo se crea el hilo de email si el lead no
  tiene ninguno Y tiene dirección; sin hilo y sin email, se omite con log.
- **El registro corre en su propia sesión de base de datos.** Un `rollback`
  sobre la sesión del llamador expira todos sus objetos, y el handler de
  reserva lee `visit` justo después: habría devuelto un **500 sobre una cita ya
  comiteada y con los correos ya enviados**, que es justo lo que el módulo
  promete que no puede pasar.
- **La atribución se puede leer por fin.** `utm_*`, `gclid`, `fbclid`,
  `landing_variant`, `tier` y `referrer` se capturan desde que existe la
  landing y no los devolvía ninguna API. Ahora salen en el lead, **filtrados
  por la misma lista blanca que los escribe** (importada, no copiada): `meta`
  lleva también enriquecimiento, marcadores internos y el `captured_at` del
  propio escritor, y volcarlo entero sería mandar a la interfaz un JSON libre
  de la base.
- Se devuelve el **primer toque**, que es el que `_record_attribution` se niega
  a sobrescribir a propósito: la pregunta es qué contenido encontró a esta
  persona, y acreditar el último envío acreditaría siempre al anuncio de
  retargeting. Los toques posteriores siguen guardados en
  `meta["attribution_later"]` y **no** se exponen todavía.
- 🔴 **Corregido antes de salir, y el fallo era mío**: la primera versión leía
  el primer nivel de `meta` cuando el escritor anida bajo `meta["attribution"]`,
  así que devolvía vacío **para todo lead real** — y sus tests fabricaban a mano
  la forma plana, de modo que pasaban contra un camino que no podía funcionar.
  Ahora todo test que toca la forma almacenada pasa por `capture_lead`.
- Siete mutaciones verificadas, una por guard.

## [0.59.0] — 2026-08-27

### Cambiado — la rotación de temas apunta al vendedor, y el pie lleva a la web

- **Medido, y el plan tenía mal el número**: no eran «10 de comprador contra 5
  de vendedor». `content_topics.py` tenía **7 temas: 6 de comprador y 1 de
  vendedor** (`first_week_selling`). Peor de lo que estaba escrito.
- `Topic` gana el campo **`audience`** (`seller` / `buyer` / `both`). Declarado
  y no deducido del brief: el equilibrio de la rotación es una decisión de
  negocio, y una decisión que solo vive en prosa no se puede probar.
- **Cinco temas de vendedor nuevos**: qué decide el valor de una casa hoy, qué
  arreglar antes de listar, lo que cuesta vender de verdad, por qué el precio
  alto sale caro, y vender y comprar a la vez. **Tres reencuadrados a `both`**
  —inspección, oferta→cierre y pulso de mercado— porque quien vende vive esos
  tres momentos igual que quien compra y el brief solo miraba a un lado.
- Reparto resultante: **6 vendedor, 3 los dos, 3 comprador** (9 de 12 alcanzan
  a quien vende). No se borró ningún tema de comprador: traen alcance, y un
  vendedor en Denver casi siempre compra después.
- **Llamada a la acción** `CONTENT_CTA_URL`, vacía por defecto. Se añade al pie
  **antes** de `find_violations`, no después: lo que se publica tiene que haber
  pasado por el filtro Fair Housing — publicar texto que la puerta no leyó es
  la forma exacta del defecto que se corrigió en v0.56.0. El texto del enlace
  no lo escribe el LLM: un modelo al que se le pide reproducir una URL acaba
  dejándose un carácter, y un enlace roto en un vídeo que costó cuota es una
  pérdida total silenciosa.
- Mutaciones verificadas: pasar tres temas de vendedor a comprador pone en rojo
  el test del equilibrio; quitar la CTA de antes del filtro pone en rojo el test
  que comprueba que la puerta ve el pie publicado. Una cada uno, la correcta.

## [0.58.1] — 2026-08-27

### Corregido — el idioma por defecto de una agencia nueva estaba al revés

- `models/agent_settings.py` creaba toda fila nueva con
  `languages = ["es", "en"]`. El campo es **ordenado**: `languages[0]` es el
  idioma en que se escribe a un lead que **nunca nos ha escrito** — justo el
  caso de una cita agendada desde el formulario o por teléfono, donde la
  invitación sale antes de que nadie teclee una palabra.
- **No afectaba a la agencia viva**, cuya fila se puso a mano con
  `["en", "es"]`, y por eso el defecto podía quedarse ahí: solo alcanza a una
  organización creada después, y este producto se vende multi-tenant. Los dos
  sitios que crean la fila lo hacen con un `AgentSettings()` desnudo
  (`api/v1/settings.py:144` y `scripts/seed_demo.py:216`), así que se llevaban
  el defecto entero.
- Contradecía además al resto del código: `conversation.py` cae a
  `["en", "es"]`, `followups.py` a `["en"]`, y `services/i18n.py` documenta
  *"en (English, the DEFAULT)"*. El modelo era el único que decía lo contrario.
- **Sin migración y sin riesgo para los datos vivos**: la columna no tiene
  `server_default` (baseline de la fase 1), y un default de SQLAlchemy solo
  actúa al INSERTAR — ninguna fila existente se reescribe.
- Tests nuevos que fijan el **comportamiento**, no el literal: una agencia
  recién creada arranca en inglés, y un lead que nunca escribió se responde en
  inglés. Mutación verificada: devolver el default a `["es", "en"]` pone los
  **dos** en rojo.

## [0.58.0] — 2026-08-27

### Añadido — invitaciones de calendario (.ics), y las citas dejan de ser mentira

- Medido en producción: **las 4 visitas llevan `external_booking_id`
  `calcom-sim-…`**. `CALENDAR_SIMULATED` está en true, así que `create_booking`
  inventa un id y no reserva nada. El panel mostraba la cita y el asistente de
  voz se lo decía al que llamaba **en voz alta**.
- `services/icalendar.py` construye el VEVENT a mano. Las cuatro cosas que
  fallan en un `.ics` y ninguna falla ruidosamente: **CRLF** (Outlook y Apple
  rechazan el fichero sin él), **plegado a 75 OCTETOS** sin partir un carácter
  multibyte, **escapado** (una coma sin escapar corta la dirección), y **UTC de
  verdad** — un naive se **rechaza** en vez de suponerlo, que es el fallo de
  seis horas que este repo ya pagó.
- Se envía al lead y a la agencia, con adjunto `text/calendar; method=REQUEST`.
  La copia de la agencia lleva **quién, teléfono, correo y qué pidió**.
- El camino del lead **consulta la baja** (`may_send_automated`): lo cazó el
  barrido AST del repo, y tenía razón — una invitación a un lead es un mensaje
  a un lead. La copia interna a la agencia no pasa por ahí porque no lo es.
- Nunca rompe una reserva: la visita es el hecho, la invitación es el aviso.

### Cambiado — el formulario público exige email mientras el SMS esté caído

- Twilio acepta el SMS (201) y la operadora lo tira: **error 30034**, el número
  no está registrado en A2P 10DLC. Un lead que solo deja teléfono no es
  alcanzable por ningún canal automático. `CAPTURE_REQUIRE_EMAIL` (ajuste, no
  constante) lo exige; vuelve a false cuando el SMS entregue.

## [0.57.0] — 2026-08-27

### Añadido — copias de seguridad, que no existían

- Ni el ROG antes ni el VPS después tenían copia de la base de datos. Timeshift
  **nunca** cubrió los volúmenes de Docker: `/var/lib/docker/*` es una regla
  **built-in** del `exclude.list` de cada snapshot que `timeshift.json` no puede
  anular. 38 leads y 72 mensajes de clientes reales, sin una sola copia.
- `deploy/backup-db.sh` (VPS, 04:15 UTC) y `deploy/backup-pull.sh` (ROG, 04:45).
  **El ROG tira, el VPS no empuja**: un push exigiría credenciales en el VPS
  capaces de borrar el propio almacén de copias.
- Dos guardas antes de rotar, verificadas por separado. Y el hallazgo dentro del
  hallazgo: restaurar en un clúster limpio daba **36 errores, todos
  `role "eko_app" does not exist`** — el dump lleva las 49 entradas POLICY/ACL
  pero `pg_dump` es de base y los roles son de clúster. Sin ellos la
  restauración devuelve todas las filas y **ninguna seguridad**, con
  `pg_restore` saliendo con código 0. Se dumpean también los roles.

### Añadido — la sección de mercados de la página pública

- Las tres tarjetas con foto (Aspen y Snowmass, Roaring Fork Valley, Denver
  Metro): la única parte del diseño v4 que nunca se construyó. Imágenes servidas
  desde `public/landing/`, no desde la CDN de la herramienta de diseño.

### Cambiado — la credencial de envío ya no es la que valida las firmas

- `TWILIO_AUTH_TOKEN` autenticaba lo que enviamos **y** validaba la firma de lo
  que recibimos. Una fuga entregaba las dos cosas y rotarlo rompía las dos
  mitades. Ahora el envío usa una API Key (`TWILIO_API_KEY_SID` +
  `TWILIO_API_KEY_SECRET`) y el auth token se queda **solo** para la firma, que
  es lo único que Twilio no permite hacer de otra forma. Con las dos vacías no
  cambia nada.

### Añadido — enrutado por nombre de host, inerte hasta que exista el dominio

- `middleware.ts` + canónicas + `robots: index:false` por defecto, para que
  `www.denverhomestory.com` sirva la marca y `realtors.ekoaiautomation.com` el
  panel. **No es un `robots.txt`**: Cloudflare antepone su `Allow: /` y Google
  se queda con la regla menos restrictiva.
- Todo desactivado mientras `NEXT_PUBLIC_BRAND_URL`/`PANEL_URL` estén vacías.

### Corregido

- `.gitignore` ignoraba los secretos **por nombre**; los respaldos de `.env`
  vuelven siempre con otro nombre. Ahora por forma (`.env.*` + `!.env.example`).
  Nunca se commiteó un valor real, verificado en los 8 commits que tocan la
  cadena.

## [0.56.0] — 2026-08-26

### Añadido — el filtro Fair Housing llega al carril que habla con leads

- `find_violations` no se llamaba en **ningún** punto del camino que responde a
  leads reales: sus tres consumidores eran del carril de vídeo. Ahora corre
  sobre el texto final que sale por SMS, email y WhatsApp — **después** del pie
  de broker, que se reproduce verbatim por obligación legal y era por donde una
  frase prohibida entraría sin que nadie la mirase.
- **Registra y avisa, no bloquea** (decisión del dueño): el lead recibe su
  respuesta sin retraso y sin una segunda llamada al LLM en el camino caliente.
- **Su techo, dicho por escrito**: caza frases literales, no paráfrasis. Medido
  contra el módulo real: `"It's a safe neighborhood with good schools"` → 2
  hallazgos; `"You'll love how safe this area feels for raising kids"` → **0**.
  Es un suelo, no un techo, y el comentario del código lo dice con el
  contraejemplo delante.
- Vigilante propio (`fair_housing_watch`) con ventana rodante de 24 h, no día
  natural UTC: un corte a medianoche daba por comunicada una avería no entregada
  y abría una ventana muda hasta el primer tick del día siguiente.

### Corregido — una zona horaria pegada archivaba las citas seis horas antes

- `" America/Denver"` con un espacio delante guardaba una visita de las 10:00 a
  las 04:00 hora de Denver, respondía **201** y dejaba la cadena mala al lado.
- **Cuatro sitios, no uno.** El primer barrido buscó la forma del `except` que
  yo acababa de escribir en vez de la pregunta que importaba, y encontró uno.
  Los otros tres estaban escritos distinto: el asistente telefónico, el GET de
  huecos libres y el carril de texto que ofrece horas a un lead por SMS.
- **`ZoneInfo` lanza tres familias de excepción**, no dos. El primer guard cogía
  dos, así que una zona de 300 caracteres —que siempre había sido un 422 limpio
  de `max_length`— pasaba a **500**. Ese conocimiento vive ahora en un módulo
  que comparten sus llamadores. (Una auditoría contó **cinco**, no cuatro:
  `conversation.py:_office_hours_note` seguía con su `ZoneInfo` a mano. Su
  comportamiento ya era correcto; la cifra de esta frase no lo era.)
- Con la zona de la agencia inservible **no se ofrecen horas**, en vez de
  ofrecerlas en UTC: una hora equivocada es peor que ninguna.

### Corregido — el aviso de tamaño llega antes de gastar la subida

- **`CONTENT_UPLOAD_MAX_MB` baja de 500 a 95**, en `config.py`, `.env.example` y
  `docker-compose.yml` a la vez. El túnel se rinde sobre los 100 MB, así que un
  tope de 500 era una promesa que la infraestructura no cumplía. 95 y no 99
  porque ~100 es donde se **observó** que rompe, no una cifra documentada: un
  tope al borde de un acantilado medido falla de forma intermitente en vez de
  limpia. El coste es real y va dicho: un clip de 96 MB que ayer pasaba, hoy se
  rechaza.

- **El navegador mira `file.size` antes de abrir la petición**, y la página dice
  el tope antes de que se elija el fichero. Antes no lo miraba en ninguna parte.

- **Qué capa responde, corregido tras una auditoría.** El primer intento afirmó
  que al bajar el tope respondería la ruta con su mensaje. No: cualquier cliente
  que declare `Content-Length` —toda subida de navegador— lo corta el middleware
  `BodySizeLimit` de `main.py`, y el mensaje de la ruta sigue siendo
  inalcanzable para él. El 413 del middleware lleva ahora `limit_mb`, y el panel
  lo convierte en la misma frase traducida que el aviso del cliente, en vez del
  token interno `body_too_large`. La comprobación de la ruta **no** sobra: es la
  única guarda contra un cuerpo troceado que no declara longitud.

- **Deuda anotada, no arreglada:** un clip de 4K de más de 95 MB sigue sin poder
  subirse. La salida real es subida por trozos, y es otra versión.

## [0.55.1] — 2026-08-26

### Corregido — el tamaño de subida que anunciábamos no era el real

- **Decíamos «hasta 500 MB» y el límite real es ~100 MB.** `CONTENT_UPLOAD_MAX_MB`
  vale 500 y el backend lo respeta, pero el panel se sirve por un túnel de
  Cloudflare que corta el cuerpo de la petición **en el borde**, antes de que
  llegue a nosotros. Medido contra producción el 26-ago-2026:

  ```
   99 MB -> HTTP 401  (respondió nuestro backend: pasó)
  120 MB -> HTTP 413  (respondió Cloudflare: cortado)
  ```

  Lo detectó una auditoría como sospecha («verifícalo contra tu plan, no lo leí
  de una fuente») y se comprobó midiendo. Corregido en las notas de v0.52.0 y
  v0.55.0, que es donde la cifra estaba publicada al cliente.

- **Pendiente cuando se escribió esto, resuelto después** (ver «No publicado»):
  el navegador no comprobaba el tamaño antes de subir, así que un clip de 4K
  subía ~100 MB para recibir una página HTML en vez de una frase.

## [0.55.0] — 2026-08-26

### Añadido — el Estudio de Contenido deja de estar escondido

- **Página `/content` propia y entrada «Contenido» en el menú**, también en el
  tab-bar del móvil: el clip se graba y se sube desde un teléfono. Antes la cola
  vivía al fondo de «Hoy», bajo la consola de llamadas — construida, funcionando
  y en la práctica invisible.
- **Subida de clips desde el móvil con barra de progreso.** `XMLHttpRequest` y
  no `fetch`, porque `fetch` no puede reportar progreso de subida en ningún
  navegador y un vídeo de cientos de MB sin progreso parece una página colgada.
  Cuerpo crudo en streaming a disco. Que los bytes llegan intactos lo ata
  `test_upload_stores_the_clip_and_serves_it_back`, que compara el fichero
  servido con el subido. **Límite real: ~100 MB**, no los 500 que el ajuste valía entonces (95 desde la 0.56.0) de
  `CONTENT_UPLOAD_MAX_MB` — ver v0.55.1.
- **`GET /api/v1/content/status`**: booleanos y conteos, sin valores de
  configuración. El vacío pasa a decir POR QUÉ está vacío, y una pestaña vacía
  en un estudio con trabajo señala dónde está ese trabajo en vez de culpar a la
  configuración.
- **`render_error` visible por fin.** El render lo escribía desde la v0.52 y
  ninguna ruta lo devolvía. Las palabras de ffmpeg se quedan en el log: la
  tarjeta muestra un mensaje escrito para una persona.

### Corregido

- **`brokerage_line` no tenía puerta de entrada.** El campo existía en el modelo
  y dos puertas lo exigían, pero `SettingsPatch` lo rechazaba con 400 y no había
  campo en Ajustes: la única forma de ponerlo era un `UPDATE` a mano.
- **Un apóstrofo mataba todos los clips en cola, para siempre.** `text='...'`
  con `'` escapado como `\'` rompía el grafo de filtros, y un render rechazado
  estampa `rendered_at` sin que nada lo reinicie. El texto del operador pasa a
  `textfile=`, que no tiene micro-lenguaje. «O'Brien Realty» y
  «Smith & Jones, Realty, Inc.» renderizan.
- **`booking_contact_email` se podía escribir y no se guardaba nunca.** Salía
  «Guardado ✓» y el valor desaparecía de la pantalla. Sin él, un lead que solo
  dejó teléfono no se puede agendar.
- El endpoint de estado filtra por organización explícitamente, y se niega
  ruidosamente si no hay ninguna atada.

## [0.54.4] — 2026-08-25

### Corregido — un aviso que no salió daba la avería por comunicada

Una revisión adversarial de Codex encontró el **mismo defecto en las dos capas**
de vigilancia de v0.54.3: se consumaba la transición de estado aunque el email
no hubiera salido. Un tropiezo del transporte en el momento equivocado retiraba
la avería y la siguiente comprobación veía "sin cambio": **detectada y luego
olvidada para siempre**, que es exactamente el fallo que un vigilante existe
para impedir, reproducido dentro del vigilante.

**Capa 1 — `services/llm_monitor.py` + migración 042.** Ver y decir pasan a ser
dos hechos: `monitor_state.state` es la última lectura (avanza siempre; es lo
que publica `/api/v1/health`) y `alerted_state` es lo último que el operador
recibió confirmado. Un envío **rechazado** ya no lo avanza, así que la avería
sigue pendiente y se reintenta. Misma regla para `last_seen_fallback_at`, que es
la única señal aquí que describe daño consumado y no riesgo: un mensaje
rechazado no puede borrar la prueba de que un cliente real recibió la línea de
espera.

**La excepción, dicha en voz alta:** si el canal **no está configurado**
(sin `OPS_ALERT_FROM`, sin destinatarios o sin clave), los dos avanzan sin que
salga ningún correo. No es un descuido: ningún número de reintentos llega a
nadie hasta que un humano edite el `.env`, y mantener el hueco abierto dejaría
el cutoff del barrido congelado, recontando una ventana sin límite en cada
organización cada cinco minutos. Queda en el log y en `/api/v1/health`, y en el
caso del barrido la prueba sigue en `messages.llm_provider`.

**Capa 2 — `deploy/heartbeat.sh`.** `send_alert` pasa de booleano a tres
desenlaces: entregado, el intento falló (reintentar) y no se puede entregar en
absoluto (canal sin configurar → consumir, porque ningún número de intentos
llega a nadie hasta que un humano edite el fichero). El fichero de estado se escribe
en el **primero y el tercero**; el segundo —el intento que falló— es el único
que **no** lo escribe, que es exactamente lo que hace posible el reintento.

### El reintento tiene techo, y esa es la mitad difícil

Dos auditorías independientes encontraron que la primera versión de este arreglo
cambiaba un fallo por otro peor: el contador diario solo subía con éxito, así
que el presupuesto nunca cerraba y cada tick reintentaba — 288 al día en la capa
1, 96 en la capa 2. Y como **un mensaje que el proveedor aceptó pero cuya
respuesta expiró se lee aquí como fallo**, esos reintentos serían duplicados
reales contra la misma cuota que responde a los leads: el vigilante tumbando el
producto que vigila. Ahora se cobra el **intento**, no la entrega. Un reintento
acotado puede retrasar un aviso un día; uno sin acotar no puede existir.

El backfill de la migración también estaba mal por la misma clase de error: daba
por comunicada toda fila existente, sobre la premisa —falsa— de que v0.54.3 solo
escribía `state` tras intentar avisar. Esa asignación estaba fuera de todo
condicional. Solo se rellenan las filas sanas; cualquier otra queda NULL, que
bajo las reglas nuevas es una deuda y se entrega en el siguiente tick.

### Añadido — el vigía externo tenía cero pruebas

`deploy/heartbeat.sh` corre por cron en otra máquina, así que nada en la suite
lo tocaba. Ahora hay **12 tests**, y **11 lo ejecutan de verdad como subproceso** contra un
proveedor de correo simulado: ninguno manda un email. El doceavo es una
afirmación sobre el fuente — que la clave no aparezca en el `argv` del `curl` —
porque comprobarlo en caliente exigiría leer la tabla de procesos y eso no es
portable entre macOS y CI. Ese sí se verificó a mano contra un envío en vuelo. `RESEND_URL` es
overridable justo para eso — la rama de éxito decide si una avería cuenta como
comunicada, y la única otra forma de probarla es escribirle a una persona real
en cada ejecución.

### Seguridad

La clave de Resend viajaba en el `argv` de `curl`, donde `/proc/<pid>/cmdline`
es legible por cualquier usuario local: el `chmod 600` del fichero de entorno no
servía de nada. Ahora va por stdin (`--config -`) y el cuerpo por un fichero
`0600`, no por una línea de comandos que nombra hosts y contenedores internos.
Verificado leyendo el `argv` de un envío en vuelo.

### Límites, dichos en voz alta

Cobrar intentos puede dejar mudo al vigía tras un bache del proveedor, y el
peor caso es más largo de lo que parece: el presupuesto se indexa por **día
UTC**, no por ventana móvil, así que tres intentos quemados poco después de las
00:00 UTC dejan mudo **hasta ~23 h**. Es el intercambio consciente frente al
bucle sin techo, y no es peor que antes (donde el aviso se perdía del todo).
Cierre pendiente: un techo **horario** para intentos, reservando el diario para
entregas.

997 backend + 90 frontend en verde; ruff, tsc, shellcheck y `bash -n` limpios.
Mutaciones verificadas en las dos capas.

## [0.54.3] — 2026-08-25

### Añadido — la vigilancia, en dos capas y con sus límites dichos

v0.54.2 puso `llm_fallback` en `/health` y ahí se quedó: **una foto del arranque
que nadie consultaba**. Una medición que nadie lee es la misma forma de error
que un flag que nadie comprueba. Tres puntos ciegos, verificados antes de tocar
código:

1. Se sondeaba una vez en el lifespan. Si Ollama moría a las 3 de la mañana,
   `/health` seguía diciendo `ok` hasta el siguiente reinicio.
2. **No existía ningún canal de aviso.** `PLATFORM_ADMIN_EMAILS` era solo una
   lista de identidad; nada le escribía.
3. Un mensaje sellado `provider='fallback'` —un cliente real que recibió la
   línea de espera— solo se veía abriendo esa conversación, una por una.

**Capa 1, dentro (`services/llm_monitor.py`).** Un cuarto worker re-mide cada
`LLM_MONITOR_INTERVAL_SECONDS` (300 por defecto) y barre la base en busca de
respuestas enlatadas nuevas, vía `run_for_every_org` — un worker sin org vería
cero filas bajo RLS default-deny, para siempre y en silencio. **Cero cambios en
el camino de respuesta al lead**: el bucle observa la base de datos, no se mete
en el hot path.

**Aviso por CAMBIO de estado, nunca por reloj**, y con el comando que lo arregla
en el cuerpo. Un correo al romperse, uno al recuperarse. Tope duro de 3 al día:
comparte la cuota de Resend con las respuestas a clientes, y un aviso de nivel
cada 5 minutos (288/día) agotaría el free tier y **tumbaría el producto que
vigila**.

**Canal propio (`services/ops_alert.py`), no `send_email()`.** Aquel resuelve la
identidad *de la organización actuante*; un worker no tiene org, y un aviso al
operador no es tráfico de inquilino. Confundirlos es el patrón que ya hizo que
la agencia B respondiera desde la dirección de la A.

**Capa 2, fuera (`deploy/heartbeat.sh`).** Un proceso no puede avisar de su
propia muerte. Cron cada 15 min en `ender-vps` contra el endpoint público, por
Resend directo y nunca a través del ROG. **Debounce de dos fallos consecutivos**:
cada despliegue reinicia el backend, y un vigía que avisa en cada despliegue es
un vigía al que se deja de creer.

**Tabla `monitor_state`** (migración 041): compartida, **sin `org_id` y sin RLS
a propósito**, como `properties` y `sync_state` — la salud de la instalación no
pertenece a ninguna agencia. Persistida y no en memoria porque un backend en
crash-loop mandaría un correo por reinicio.

Mutación verificada: quitar la comparación `previous != status` pone en rojo
`test_second_tick_in_the_same_state_says_nothing`. 977 backend + 90 frontend.

### Límites, dichos en voz alta

Las dos capas comparten transporte: **si Resend cae o se queda sin cuota,
enmudecen a la vez.** Y no se vigilan activamente Kimi ni MiniMax: cada sondeo
gastaría cuota de suscripción, así que el vigilante causaría el agotamiento que
busca. Se observan gratis desde el tráfico real — y lo que hace tolerable ese
hueco es que el eslabón local está ahora probadamente sano.

## [0.54.2] — 2026-08-24

### Corregido — el tercer eslabón de la cadena de LLM no existía

La cadena es Kimi → MiniMax → Ollama local. El tercero llevaba **doce semanas
declarado y muerto**, por **dos averías independientes** — cualquiera de ellas
bastaba, y arreglar solo una habría dejado el fallback igual de inútil con
aspecto de arreglado:

- **Red.** Ollama escucha solo en `127.0.0.1`, pero el backend lo busca en el
  gateway del puente de Docker (`172.20.0.1`): `Connection refused` desde el
  contenedor, `200` desde el host. Arreglado con un proxy `socat` en el host
  (`ollama-bridge.service`) atado **exclusivamente** a esa interfaz. Ollama no
  se reconfigura ni se reinicia: no tiene autenticación, y este host está en una
  WiFi doméstica y en una tailnet con `ufw` inactivo, así que `OLLAMA_HOST=0.0.0.0`
  habría publicado una API abierta en las dos redes.
- **Modelo.** `OLLAMA_MODEL=gemma3:4b` no estaba descargado (`/api/show` → 404).
  Descargado; es además el único candidato que cabe en la VRAM libre.

No es hipotético: el **1-jun-2026** Kimi devolvió 403 y MiniMax 429 en el mismo
minuto, y ese Ollama respondió **10 conversaciones reales** (`llm_provider='ollama'`
en `messages`). Hoy no habría podido. MiniMax aquí es plan de suscripción, así
que el 429 es el modo de fallo normal, no un accidente.

Nota: el lead nunca se quedó sin respuesta — `conversation.py` captura
`LLMUnavailable` y devuelve un acuse bilingüe sellado `provider="fallback"`. El
daño era de **calidad**: una línea de espera en vez de una respuesta.

### Añadido — que un proveedor declarado tenga que demostrarlo

`OLLAMA_ENABLED=true` era una declaración de intenciones que no afirmaba nada
sobre el mundo, y por eso las dos averías sobrevivieron tres meses.

- `check_fallback_provider()` comprueba **las dos** cosas: que el servidor
  responde **y** que `OLLAMA_MODEL` está realmente ahí. Una sonda de solo-puerto
  habría cazado la primera avería y declarado sana la segunda.
- Se ejecuta al arrancar (con `log.error` accionable, sin bloquear el arranque)
  y su resultado se publica en `GET /api/v1/health` como `llm_fallback`:
  `ok` | `unreachable` | `model-missing` | `off`. Mismo precedente que el campo
  `captcha`, y por el mismo motivo: el fallo es invisible desde fuera.
- Test de mutación: borrar la comprobación del nombre del modelo pone en rojo
  `test_probe_reports_model_missing_when_server_answers_without_it`.

## [0.54.1] — 2026-08-20

### Corregido — la duodécima ronda de auditoría (auditor independiente)

Primera auditoría del Estudio de Contenido entero. Dos huecos reales, los dos
**latentes** — el publicador aún no existe, así que ninguno era visible hoy;
cerrarlos antes de que exista es exactamente para lo que se audita. Y por
primera vez en doce rondas, **los arreglos de la ronda anterior volvieron
limpios**.

- **La vigilancia del futuro publicador se fiaba del nombre.** Solo examinaba
  funciones llamadas publish_*/upload_*: un publicador llamado de otra forma
  habría entrado sin pasar por la puerta de aprobación, con todo en verde — el
  mismo defecto de filtro-por-nombre que la ronda once quitó del control de
  bajas, sentado en la puerta de contenido. Ahora clasifica por lo que la
  función hace, y cada función que toca la red debe estar declarada o exenta
  con motivo.
- **Una agencia podía referenciar la pieza de otra.** La clave foránea solo
  comprobaba que la pieza existiera — y esa comprobación no pasa por el
  aislamiento entre agencias. Reproducido: la agencia B insertó un registro de
  publicación apuntando a una pieza de la agencia A que no puede ni leer, y con
  ello habría bloqueado para siempre que A registrara su propia publicación en
  esa plataforma. Ahora la base de datos misma exige que publicación y pieza
  pertenezcan a la misma agencia.
- El filtro de vivienda justa aprende dos frases más ("kid-free",
  "child-free") y la reparación de contadores fija sus dos bordes exactos en
  pruebas: una fila futura no pudo tener retenciones (0) y una de hoy
  exactamente una.

## [0.54.0] — 2026-08-20

### Nuevo — el clip del móvil sale listo para publicar

El primer carril de render del Estudio de Contenido. Un clip grabado con el
teléfono se convierte solo en un vídeo vertical publicable — y si no puede,
dice por qué en la propia cola, no en un registro que nadie lee.

- **Vertical sin recortar el encuadre.** El clip se ajusta a 1080×1920 sobre un
  fondo desenfocado de sí mismo: el agente encuadró el plano, no nosotros.
- **La identificación de la brokerage va QUEMADA en el vídeo.** Colorado exige
  que la publicidad identifique la brokerage; unos píxeles grabados sobreviven
  a los recortes, silencios y re-codificaciones de cada plataforma — un pie de
  texto no. Sin línea de brokerage en Ajustes, los clips esperan con el motivo
  visible y se renderizan solos en cuanto se rellena.
- **La puerta de calidad mide estructura, nunca estética**: que haya vídeo, que
  la duración sea trabajable, que el audio del original siga en el resultado.
  Lo aprendido al lado: las puertas que miden cómo "se ve" un vídeo rechazan
  trabajo correcto que no entienden — para eso está la persona que aprueba.
- **El resultado se verifica contra el archivo, no contra el comando.** Un
  render que devolvió éxito pero produjo otra cosa es un render fallido.
- Un clip corrupto falla visible en su fila y no bloquea a los demás.

## [0.53.1] — 2026-08-20

### Corregido — la undécima ronda de auditoría (auditor independiente)

- **La reparación del contador que la propia corrección envenenó.** La 0.51.2
  separó el contador de la quincena de permiso, y su relleno inicial copió el
  total contaminado por errores: un cliente retenido UNA vez que atravesó una
  avería llegaba con el contador a 14, su segunda retención real se convertía
  en la rendición número quince, y la secuencia entera moría dos días después
  de la visita — el mismo defecto que esa versión arreglaba, resucitado por su
  propia migración. La reparación acota el contador a los días realmente
  transcurridos (las retenciones son como mucho una al día): una fila retenida
  con honestidad conserva su cuenta exacta y una envenenada recupera la
  quincena que se le debe. **Y esta vez el relleno tiene pruebas que lo
  ejecutan contra datos**, que es exactamente lo que faltó la primera vez.
- **Un error pasajero ya no indulta un mensaje rancio.** El reintento por error
  dejaba una marca que contaba como "alguien decidió aplazar esto", así que
  tras una caída larga el gemelo con un error de hace días se enviaba 30 horas
  tarde mientras el limpio se cancelaba. La marca de un error compra su hora de
  reintento y nada más.
- **El contador de errores mide un episodio, no una vida.** No se reiniciaba
  nunca, así que una fila que sobrevivió averías durante semanas moría al
  primer tropiezo de un día por lo demás sano.
- **La vigilancia de canales de envío ya no se fía del nombre.** Solo
  examinaba funciones llamadas send_*: un canal nuevo llamado de otra forma
  (notify..., place_call...) entraba con cero control de bajas y todo en
  verde. Ahora clasifica por lo que la función HACE, no por cómo se llama, y
  las tres formas de fuga encontradas en tres rondas distintas quedan cazadas.

## [0.53.0] — 2026-08-20

### Nuevo — el Estudio de Contenido escribe borradores solo

La generación diaria, con las dos puertas automáticas por delante de la humana.
**Sigue sin publicar nada**: lo generado termina, como máximo, en la cola de
aprobación de la consola.

- **Un borrador de vídeo al día por defecto (máximo 3), apagado de fábrica.**
  Encenderlo es una decisión por instalación (`CONTENT_STUDIO_ENABLED`), y el
  tope diario acota la factura de IA desde el primer día.
- **Temas de Denver que no necesitan permisos de nadie**: qué compra un
  presupuesto hoy, la inspección, de la oferta al cierre, el depósito de
  seriedad, preaprobación, la primera semana de venta, cómo leer el mercado.
  Sin fichas de propiedades (eso requiere el feed MLS y derechos de imagen).
  Los temas rotan y el idioma alterna entre los que trabaje la agencia.
- **El filtro de vivienda justa corrige a la máquina antes que a nadie.** Si el
  borrador sale con frases prohibidas, se le pide UNA reescritura nombrando las
  frases; si reincide, se queda en Borradores con las frases señaladas para que
  una persona lo edite. Un borrador marcado nunca entra solo en la cola.
- **La salida del modelo se trata como entrada hostil**: se valida contra un
  esquema y, si no es un borrador, se descarta con registro — nunca tumba el
  ciclo, porque un ciclo caído es también el borrador de mañana.

## [0.52.0] — 2026-08-20

### Nuevo — Estudio de Contenido: el carril y la puerta

La base del estudio de vídeo corto para agentes. **Todavía no genera ni publica
nada**: esta versión construye, a propósito y primero, la puerta que hace
imposible publicar sin una persona.

- **Cola de aprobación en la consola.** Pestaña "Contenido": borradores,
  pendientes de aprobar, aprobados y rechazados, con reproductor para clips,
  edición en línea y los dos botones que lo resuelven. En inglés y español.
- **Nada se publica sin una persona.** El estado APROBADO solo puede ponerlo
  alguien desde la consola, y queda registrado quién y cuándo. Editar una pieza
  aprobada la devuelve a la cola: lo aprobado era el texto anterior.
- **Filtro de vivienda justa (Fair Housing), determinista y en dos idiomas.**
  Más de 90 frases que la ley no permite en publicidad de vivienda —
  "perfect for families", "barrio seguro", "good schools" — se detectan al
  escribir, al enviar a aprobación y OTRA VEZ al publicar. Un borrador con
  frases marcadas no llega solo a la cola: se queda en borradores con las
  frases señaladas para que una persona las corrija.
- **Sin identificación de brokerage no se publica.** Colorado exige que la
  publicidad identifique la brokerage; el campo existe ahora en Ajustes y la
  puerta se niega mientras esté vacío.
- **Clips desde el móvil.** Subida de vídeo en streaming (el ajuste decía 500 MB entonces; son 95 desde la 0.56.0;
  el límite real por el sitio es ~100 MB — ver v0.55.1) que
  queda como borrador; el archivo se sirve solo autenticado y dentro de la
  frontera de cada agencia.

### Interno

- Tablas `content_pieces` y `content_publications` (migraciones 035–037) con
  aislamiento por agencia verificado en ambos sentidos y por mutación.
- Máquina de estados cerrada: toda transición no declarada es un error, y un
  barrido del árbol garantiza que nadie escribe un estado por fuera.
- `PUBLISH_PRIMITIVES` está vacío y una comprobación lo obliga a ser honesto:
  el primer publicador que llegue sin declararse pone la suite en rojo.

## [0.51.2] — 2026-08-19

### Corregido — la décima ronda de auditoría (auditor independiente)

- **Una hora de errores ya no mata una secuencia entera.** Un contador servía
  para tres cosas a la vez: los días que llevamos esperando permiso para
  escribir a un cliente, los fallos al elegir canal, y los intentos de envío.
  Solo el primero debe agotar la quincena de reintentos, pero cualquiera de los
  tres la gastaba — y la rama de error, además, no dejaba marca de "reintentar
  luego", así que el mensaje volvía a vencer a los cinco minutos. Trece pasadas
  de una avería de una hora agotaban trece días de margen; dos pasadas normales
  después la secuencia se cerraba, y desde la 0.51.0 se cierra **entera**. Un
  cliente que visitó una propiedad el día 3 no recibía **ninguno** de los tres
  mensajes, y la secuencia moría el día 5. Ahora la quincena tiene su propio
  contador y **solo una espera de permiso puede gastarla**; un error espera una
  hora y se cuenta aparte.
- **El recuento de la pasada volvía a mentir**, ahora al alza: un mensaje
  retenido al principio del lote y cerrado después por su secuencia se contaba
  dos veces. Cuatro resultados para tres mensajes.
- **Una secuencia sin visita ya no alcanza a los demás clientes.** El cierre en
  cadena buscaba "los demás mensajes de esta visita"; en un seguimiento de
  llamada, que no tiene visita, eso significaba **todos los seguimientos de
  llamada de la organización**. Un cliente quedándose sin margen habría cerrado
  los recordatorios de llamada de toda la cartera. La protección existía; lo que
  no existía era nada que avisara si alguien la quitaba.
- **Dos formas de enviar se escapaban del control de bajas.** La comprobación
  que vigila que ningún canal salga del sistema de opt-out no reconocía una de
  las maneras habituales de mandar una petición HTTP, ni miraba fuera de una
  carpeta concreta — justo donde va a vivir el canal de voz. Las dos quedan
  cubiertas.

## [0.51.1] — 2026-08-19

### Corregido — la novena ronda de auditoría

Tres fallos en los arreglos de la 0.51.0, encontrados borrando cada arreglo y
comprobando si algo se ponía en rojo. Ninguno cambia lo que usted recibe; los
tres afectan a lo que podemos garantizarle sobre lo que ya está en marcha.

- **Un mensaje ya descartado podía seguir acumulando reintentos.** Al cerrar una
  secuencia entera, los mensajes que caían con ella volvían a pasar por las
  reglas de envío en la misma pasada y quedaban marcados como "reintentar
  mañana" pese a estar cerrados. Un registro que se contradice a sí mismo, y es
  el que lee la consola.
- **El recuento de la pasada mentía.** Al cerrar una secuencia de tres mensajes
  informaba de uno.
- **El plazo de 30 días no estaba anclado a nada.** Se podía cambiar sin que
  ninguna comprobación se enterara — lo verificamos poniéndolo en 114 días y
  todo siguió en verde. Ahora está fijado al número que le prometemos aquí: si
  alguien lo mueve, algo se pone en rojo y esta entrada tiene que actualizarse.

## [0.51.0] — 2026-08-19

### Corregido — la octava ronda de auditoría

- **La secuencia de seguimiento ya no se muere a plazos.** Cuando pasan catorce
  días sin que ningún canal tenga permiso, el sistema se rinde con ese mensaje.
  Hasta ahora se rendía **solo con ese**: el siguiente de la secuencia quedaba
  liberado y empezaba su propia quincena, y el tercero la suya. Tres relojes en
  fila superan el límite de antigüedad, así que el mensaje de los 7 días se
  cancelaba sin enviarse — y si el permiso llegaba tarde, el cliente recibía un
  único "¿qué tal la visita?" un mes después de la visita, con los dos mensajes
  anteriores nunca enviados. La secuencia tiene un solo destino y ahora se cierra
  entera a la vez.
- **El límite de antigüedad se calcula, ya no se escribe a mano.** Estaba fijado
  en 30 días, un número elegido que no guardaba ninguna relación con la quincena
  de reintentos que tiene que dejar pasar; por eso cancelaba trabajo que todavía
  estaba en curso. Ahora se deriva de esa quincena. **El plazo real no cambia:
  siguen siendo 30 días.** Lo que cambia es que subir los reintentos mueve el
  límite con ellos en vez de reintroducir el fallo en silencio.
- **Un mensaje ya resuelto no se vuelve a procesar en la misma pasada.** El
  barrido recargaba cada fila de memoria sin comprobar que siguiera pendiente,
  así que una decisión tomada sobre un mensaje al principio del lote podía
  deshacerse sobre ese mismo mensaje al final.

### Corregido — dos comprobaciones que no comprobaban nada

Ninguna de las dos afecta a lo que usted ve; las dos afectan a lo que podemos
prometerle sobre lo que ya está en marcha.

- La regla de orden publicada en la v0.50.0 **no tenía ninguna prueba que la
  respaldara**: se podía borrar entera y todo seguía en verde. La prueba que
  debía cubrirla se detenía en una regla anterior sin llegar nunca a ella. Ya
  está cubierta, y verificada borrándola: ahora se pone en rojo.
- La comprobación que vigila que ningún canal de envío se escape del control de
  bajas **aceptaba cualquier cosa** por cómo estaba escrita. Ahora compara la
  lista real contra la declarada, nombre a nombre.

## [0.50.1] — 2026-08-16

### Corregido — los tres menores de la séptima ronda

- **El contador se marcaba antes de que la base de datos lo confirmara.** En el
  handler de selección de canal, `counted` se ponía antes del commit: si ese
  commit fallaba, el handler exterior deshacía el incremento —así que el límite
  de rendición era inalcanzable por esa vía— mientras `counted` silenciaba el
  recuento de fallos y la fila volvía a PENDING. El número afirmaba un
  desenlace que la base de datos no tenía. Ahora se cuenta después del commit.
- **La consola no decía cuándo se volverá a intentar.** Desde que el
  aplazamiento tiene columna propia, `scheduled_for` se queda en la fecha para
  la que era el mensaje —correcto y más útil—, pero el asesor veía "retenido, 7
  intentos, vencía hace 7 días" sin saber cuándo lo intentará el sistema. Añadido
  `next_attempt_at`.
- **El canario por módulo comprobaba que hubiera *alguno*, no cuántos**, así que
  pasaba si un módulo bajaba de dos emisores a uno — el mismo adelgazamiento que
  el umbral global permitía.

## [0.50.0] — 2026-08-16

### Corregido — séptima ronda de auditoría

La ronda confirmó que el cambio estructural cerró lo suyo (tres visitas el mismo
día: 9 encoladas, 9 entregadas, 0 canceladas) y encontró que **no lo terminé**.

- **El arreglo del orden no se ejecutaba nunca, y el changelog ya lo prometía.**
  Puse la cadencia como segundo criterio de ordenación, detrás de la fecha — y
  las fechas **no empatan**: una retención estampa "mañana + el desfase del
  tick" sobre una fila ya vencida mientras su hermana conserva su hora exacta.
  El desempate nunca llegaba a consultarse. Reproducido al ritmo real de
  producción. Ahora es una **invariante**, no un truco de ordenación: un mensaje
  post-visita espera mientras siga pendiente otro anterior **de la misma
  visita**. Ninguna fase de reloj puede con eso.
- **La agenda se arregló en el filtro y no en la proyección.** Seleccionaba y
  ordenaba por la fecha efectiva y luego devolvía la columna cruda, así que un
  seguimiento aplazado se pintaba semanas en el pasado, antes del propio suelo
  del endpoint. Arreglar una consulta en su WHERE y no en su SELECT la deja a
  medias y con aspecto de estar bien.
- **El defecto de "una columna, dos significados" se había mudado a
  `attempts`.** Lo quité de `scheduled_for` y añadí `attempts == 0` a la regla
  de antigüedad, que le daba un cuarto significado ("¿alguien tocó esto?")
  encima de los tres que ya tiene. Además exentaba para siempre a cualquier fila
  que hubiera tenido **un** fallo transitorio: un aviso de cuatro meses volvía a
  salir. Migración **033** hace explícitos los aplazamientos anteriores a la 032
  y el conjunto sobra.
- **Nada acotaba lo tarde que podía llegar un mensaje aplazado por el tope.**
  Se drena uno por lead y día, así que un comprador con quince visitas recibía
  "hay pisos nuevos" seis semanas después. Ahora hay un techo absoluto de 30
  días — escribible solo porque `scheduled_for` ya es honesto.
- **Migración 034: el índice que la 032 decía tener, no lo tenía.** Postgres no
  puede usar un índice de ninguna de las dos columnas para un predicado sobre
  `COALESCE(a, b)`; medido con 50.000 filas, el barrido recorría **todas** las
  PENDING, unas 10× más lento y creciendo con la cola. Índice de expresión
  parcial, y fuera el que no usaba nadie.

## [0.49.1] — 2026-08-16

### Corregido — los tres residuos de la sexta ronda, y dos tests que mentían

- **El orden de la cadencia era una convención tipográfica.** El desempate era
  `id`, e `id` coincidía con la cadencia solo porque `enqueue_for_visit` recorre
  `_POST_VISIT_OFFSETS` en el orden en que ese diccionario está *escrito*.
  Reordenar tres líneas —una edición que pasa cualquier revisión— invertía lo
  que recibe el cliente. Ahora el orden se deriva de los propios offsets.
  **El test que escribí para esto pasaba sin probar nada**: cada fila tomaba su
  `datetime.now()` y difería en microsegundos, así que el primer criterio ya
  desempataba. Con las marcas igualadas se puso rojo y mostró el fallo real.
- **El canario del nuevo barrido estaba un punto por debajo de la cuenta real**
  (exigía 3 emisores habiendo 4), así que el renombrado que existe para atrapar
  seguía pasándolo. Ahora cada canal —`sms`, `whatsapp`, `email`— responde por
  sí mismo. Verificado por mutación.
- **Un test prometía más de lo que comprueba**: la invariante de la ventana solo
  acota la ruta de las filas que nadie ha tocado; a las retenidas las acota el
  contador de rendición y la ráfaga la impide el tope por barrido. Nombre y
  docstring dicen ahora exactamente eso.

## [0.49.0] — 2026-08-16

### Cambiado — una columna nueva que cierra una clase entera de fallos

Migración **032** (aditiva y reversible): `follow_ups.postponed_until`.

La sexta ronda de auditoría no solo encontró ocho cosas — encontró **la causa
que llevaba seis rondas generando parches**. `scheduled_for` significaba dos
cosas a la vez: *cuándo era este mensaje* y *cuándo volver a mirar*. La
retención y el tope por barrido sobrescribían la segunda encima de la primera, y
de ahí salían síntomas que parecían no tener relación:

- la regla de antigüedad no podía distinguir "nadie ha mirado esto en un mes" de
  "aplazado ayer a propósito", así que necesitaba una holgura **adivinada** a
  partir de constantes — dimensionada para una visita, cancelaba en silencio el
  "¿qué tal fue?" de un lead con **tres visitas el mismo día** (8 mensajes de 9);
- la consola no podía distinguir una fila aplazada de una que simplemente aún no
  toca, así que el filtro que la mostraba **inundaba** la lista de retenidos con
  todas las reservas futuras del sistema, enterrando las retenciones reales.

Con dos significados en dos columnas, los dos desaparecen: `scheduled_for` no se
sobrescribe nunca más, la holgura adivinada **se elimina entera**, y el filtro de
la consola es exacto (`postponed_until IS NOT NULL`).

### Corregido — el resto de la sexta ronda

- **El seguimiento de llamada no tenía límite de antigüedad**: la regla estaba
  condicionada a los tipos derivados de visita, y el aviso de llamada se añadió
  después. Uno programado hace cuatro meses salía en el primer barrido de vuelta,
  preguntando si algo había cambiado desde una conversación que nadie recuerda.
- **El handler exterior inventaba un `FAILED`**: lo ponía también para
  excepciones que ningún handler interno había visto (un fallo transitorio en la
  consulta del lead o de la visita). `FAILED` es terminal, así que **un parpadeo
  de conexión cancelaba para siempre** el aviso de ese lead — lo contrario de lo
  que la ruta de retención promete. Ahora solo restaura un estado que alguien
  eligió de verdad.
- **Una fila podía contarse como saltada y fallida a la vez.**
- La agenda del calendario y el orden del barrido leen ahora la fecha efectiva
  (`COALESCE(postponed_until, scheduled_for)`), así que una fila retenida no
  desaparece del calendario ni aparece en el pasado.

## [0.48.2] — 2026-08-16

### Corregido — quinta ronda de auditoría independiente (sobre v0.48.0/0.48.1)

Quinta ronda, y tampoco limpia — pero con un matiz nuevo: **las dos regresiones
son dos arreglos del mismo commit chocando entre sí**, no con código viejo.
Ninguno de los dos está mal por separado.

- **REGRESIÓN (v0.48.0): el mensaje "¿qué tal fue la visita?" se cancelaba en el
  escenario para el que se escribió el arreglo.** El límite absoluto dejaba
  1 h 1 min de holgura sobre la rendición de la retención, y el tope de un
  mensaje por barrido gasta **un día entero** de esa holgura por cada mensaje
  aplazado. Con el consentimiento llegando el día 14, el lead recibía el de 7
  días y el de 72 h, y el de 24 h quedaba `cancelled`, nunca enviado.
  El límite cuenta ahora también los días que el tope puede consumir.
- **REGRESIÓN (v0.48.0): el orden de entrega era un empate puro, y salía al
  revés.** Cada retención escribe el mismo `now + 1 día` en todas las filas
  vencidas, así que tras la primera retención común las tres comparten
  `scheduled_for` y el `ORDER BY` no discrimina: al cliente le llegaba "hay
  pisos nuevos como el que viste" primero y "¿qué tal fue la visita?" dos días
  después. Ahora se desempata por `id`, que es el orden en que se insertan y por
  tanto la cadencia. Era además la causa próxima del punto anterior: la fila con
  el margen más ajustado se servía la última.
- **Mi test de la invariante tenía el defecto que describe su propio
  docstring**: comprobaba `_POST_VISIT_GRACE` (24 h) cuando la ventana que
  decide si una fila sigue siendo enviable es `_SEND_STALE_AFTER` (25 h).
- **El contador de fallos sumaba dos veces** cuando la recuperación interna
  lanzaba hacia el handler exterior, y el rollback de ese handler descartaba el
  estado FAILED que el interno acababa de escribir, dejando la fila PENDING para
  que el siguiente ciclo la reenviara. Ambas cosas cerradas.
- **Una fila aplazada por el tope no aparecía en ninguna pantalla**: la lista de
  retenidos de la consola filtra por `attempts > 0` y el tope aplaza sin tocar
  el contador.
- **El barrido de primitivas no tenía canario propio.** Un barrido que no
  recorre nada pasa, y este fichero existe precisamente porque eso ya ocurrió
  aquí. Ahora comprueba cuántos ficheros recorre y cuántos emisores considera.

## [0.48.1] — 2026-08-16

### Corregido — los tres residuos que la cuarta ronda dejó señalados

- **Un comentario afirmaba la invariante equivocada.** Decía que la ventana de
  gracia era "el hueco más pequeño de la cadencia" cuando es el *offset* más
  pequeño (24 h; el hueco menor es 48 h). Las dos son seguras hoy, así que la
  prosa seguiría siendo cierta mientras la propiedad que dice garantizar se
  rompía — bastaba añadir un cuarto mensaje a menos de 24 h de su vecino. Ahora
  hay un test que lo comprueba contra los valores reales en vez de un comentario.
- **El test de completitud de primitivas tenía cuatro salidas.** `glob` no veía
  subpaquetes, `tree.body` no veía métodos de una clase cliente, `AsyncFunctionDef`
  no veía ayudantes síncronos, y buscar solo `post` no ve al SDK de Twilio, que
  envía con `messages.create`. Ampliado en las cuatro direcciones.
- **Verificado, no supuesto**: las dos rutas que reservan en Cal.com —el panel y
  el agente de voz— comprueban el opt-out antes de reservar (`visits.py:287`,
  `voice.py:353`). Importa porque Cal.com envía correos al asistente, así que
  reservar es contactar.

## [0.48.0] — 2026-08-16

### Rendimiento — la bandeja deja de cargar entidades que no usa

`gather_inbox` con 10.000 leads: **10,0 s → 0,17 s** (mismo script, mismo
protocolo; en régimen estable, y con 5.000 leads 0,08 s). Es lo que pollea el
badge del nav.

Lo importante es **dónde estaba el coste**, porque no era donde el plan decía ni
donde yo supuse. Perfilando: 6,2 s en cargar los 10.000 objetos `Lead`, 3,6 s +
3,1 s en las dos consultas de mensajes, y **0,07 s de ensamblado en Python**.
Mi hipótesis fue que el problema era planificar una cláusula `IN` con 10.000
literales: **falsa**. La subconsulta que probé lo empeoró a 18,3 s y `= ANY(array)`
no cambió nada. La medición del auditor lo cerró: el filtro cuesta ~20 ms, y
`load_only` tampoco ayuda — el coste es que SQLAlchemy construya diez mil
objetos instrumentados con su identity map. Se seleccionan las nueve columnas
que alguien lee de verdad, y ya está.

Caveat honesto: las filas del banco de pruebas son sintéticas y sin campos
largos, así que la proporción es el hallazgo, no los milisegundos exactos.

### Corregido — cuarta ronda de auditoría independiente (sobre v0.47.8)

Cuarta ronda seguida en la que el arreglo anterior rompe a su vecino.

- **REGRESIÓN (v0.47.8): usar `attempts == 0` como discriminador cambió
  "la secuencia se descarta" por "la secuencia sale de golpe, 38 días tarde".**
  Un contador dice si alguien tocó la fila, nunca **cuándo**; y exentar a todas
  las tocadas dejaba que un apagón largo liberase las tres a la vez. Verificado
  ejecutando: con v0.47.7 salían 0 mensajes, con v0.47.8 salían 3. Ahora el
  retraso se acota en absoluto desde la fecha de la visita a la que el mensaje
  se refiere, dejando transcurrir antes toda la ventana legítima de retención.
- **Añadido un tope que no depende de acertar con las fechas**: como mucho **un
  mensaje post-visita por lead y por barrido**. Cubre además un defecto
  pre-existente que ninguna de las dos ventanas de gracia podía ver — la
  retención empuja todas las filas vencidas al mismo "mañana", así que quince
  días de espera colapsan la cadencia 24h/72h/7d en un solo tick y la llegada
  del consentimiento las dispara juntas.
- **REGRESIÓN (v0.47.8): puse el arreglo de la hora inexistente en uno de los
  dos resolutores.** `voice.py` tiene el suyo y seguía convirtiendo las 02:30
  del cambio de horario en una cita real a las 03:30 — con las dos horas
  resolviendo al mismo instante, que es justo el choque que el commit decía
  arreglar. Es el defecto característico de este repo cometido dentro del
  arreglo de ese mismo defecto.
- **El `try` anidado no lograba su objetivo en el fallo para el que se escribió**:
  la recuperación corre sobre la misma sesión que acaba de fallar, así que con
  la sesión rota también falla, la excepción escapa del bucle y el siguiente
  ciclo reenvía. El cuerpo por elemento tiene ahora un `except` de verdad.
- Eliminada una salida temprana duplicada que quedó inalcanzable en v0.47.8.

## [0.47.8] — 2026-08-16

### Corregido — tercera ronda de auditoría independiente (sobre v0.47.7)

Tercera ronda seguida en la que **el arreglo de la anterior rompe a su vecino**.
Esta vez el propio informe lo dice: "esta es exactamente la forma de las dos
rondas previas".

- **REGRESIÓN (v0.47.7): un apagón de 25 h cancelaba para siempre toda secuencia
  retenida.** El corte por antigüedad que añadí para evitar la ráfaga se ejecuta
  **antes** de la rama de retención, y juzgaba por `scheduled_for` — que la
  propia retención mueve un día cada vez. Con el worker caído algo más de un
  día, cada seguimiento en espera de consentimiento se cancelaba, tirando hasta
  13 de los 14 días de gracia que la retención existe para dar. El
  discriminador correcto no es la fecha sino si **alguien tocó la fila**: un
  apagón es precisamente el caso en que `attempts` sigue en 0.
- **Las dos ventanas de gracia usaban la misma constante contra relojes
  distintos.** Una visita registrada 47 h 59 m tarde conservaba su mensaje por
  un minuto en la creación, y el siguiente ciclo lo cancelaba: justo el mensaje
  que la lógica de creación se había esforzado en salvar. El corte al enviar
  tiene ahora una hora de holgura.
- **El tercer handler no hacía rollback y sus dos hermanos sí.** Si el envío
  falla con un error de base de datos —y el envío escribe a través de la misma
  sesión—, se perdían la fila del mensaje y el estado FAILED mientras el
  seguimiento quedaba PENDING: el siguiente ciclo lo componía y **lo enviaba de
  nuevo**, un SMS duplicado con la exposición que eso conlleva. Ahora registra
  FAILED y renuncia al reintento: enviar dos veces es el peor resultado.
- **Una hora que no existe se guardaba como otra.** En el cambio de horario de
  primavera las 02:30 no existen en Denver, y `replace(tzinfo=...)` no lanza
  error: se convertían silenciosamente en una cita real a las 03:30, y 02:30 y
  03:30 resolvían al mismo instante — con lo que el guard de doble-reserva
  recién añadido leía dos peticiones distintas como un choque. Ahora se rechaza
  con 400. La hora ambigua del cambio de otoño se resuelve al primer paso,
  de forma determinista y documentada.
- **La lista de primitivas de envío no estaba garantizada.** Todo el barrido de
  opt-out depende de que `SENDING_PRIMITIVES` esté completa, y nada lo
  aseguraba: añadir MMS, voz o push habría hecho que el barrido siguiera
  informando "limpio" sobre código que nunca miró — en silencio, porque una
  entrada que falta **quita** trabajo en vez de añadir un fallo. Es el defecto
  original de este fichero subido un nivel. Ahora se afirma lo inverso: todo
  `async def send_*` de `app/services` que haga un POST debe estar declarado.
  Verificado por mutación (renombrar a `send_mms` pone el test en rojo).
- La consulta añadida en v0.47.7 se ejecutaba antes de la salida temprana de
  bandeja vacía.

## [0.47.7] — 2026-08-16

### Corregido — segunda ronda de auditoría independiente (sobre v0.47.6)

Otra vez el mismo patrón, y esta vez lo vi venir: **el arreglo de la ronda
anterior rompió a sus vecinos**. Encontrado por el auditor y reproducido de
forma independiente con una sonda propia y un control limpio.

- **REGRESIÓN (v0.47.6): el `rollback` que evitaba que la tanda muriera se
  llevaba por delante el trabajo de los elementos anteriores.** Las ramas de
  saltar, cancelar y retener no comitean —dependían del commit final—, así que
  cuando un elemento posterior fallaba, un `SKIPPED` terminal volvía a
  `PENDING` y, lo serio, un seguimiento retenido perdía **su contador y su
  aplazamiento de un día**: no avanzaba nunca hacia rendirse y se quedaba a la
  cabeza de la cola en cada ciclo. Exactamente la inanición que el rollback
  venía a evitar, trasladada a los vecinos.
  Ahora cada elemento persiste su resultado en un `finally`, así que las diez
  salidas anticipadas del bucle quedan cubiertas por construcción — que es la
  clase de cosa que este repo olvida justo en una de ellas.
- **REGRESIÓN (v0.47.6): un envío recién fallido se volvía invisible.** Mi
  ranking sacaba la fila fallida de **todos** los campos, no solo del criterio:
  la bandeja mostraba el mensaje anterior, `last_message_at` se congelaba en su
  hora y el lead se caía de la ventana de actividad reciente. Ahora hay dos
  consultas con dos propósitos: la de **mostrar** devuelve el mensaje más
  nuevo, fallos incluidos; la de **decidir si se debe respuesta** mira el más
  nuevo que llegó a alguien.
- **La gemela de `leads.py` seguía discrepando.** Ya compartía la regla de los
  envíos fallidos, pero ignoraba `inbox_handled_at`, así que las dos pantallas
  seguían contradiciéndose para cualquier lead ya atendido — mientras su
  docstring afirmaba reflejarlas. Ahora implementa las dos mitades.
- **Un corte del worker devolvía la ráfaga por la puerta de atrás.** La ventana
  de gracia solo protegía la *creación*: con el worker caído una semana, los
  tres mensajes post-visita vencían solos y el primer ciclo de vuelta los
  mandaba juntos. La misma regla se aplica ahora también al enviar.
- **El barrido de opt-out se evadía con `getattr`.** `getattr(lead,
  "opted_out_at")` no es ni `ast.Attribute` ni `ast.keyword`, así que el
  detector decía "no comprueba" para una función que sí comprueba. Cerrado y
  con test.

## [0.47.6] — 2026-08-16

### Corregido — hallazgos de la auditoría independiente sobre v0.47.5

Cuatro defectos reales, los tres primeros confirmados ejecutándolos. Dos son
regresiones **mías**, introducidas por los arreglos de v0.47.5.

- **REGRESIÓN (v0.47.5, en producción): un lead desaparecía de la bandeja
  entera.** Mi filtro de outbounds fallidos quitaba filas de un `DISTINCT ON`, y
  `gather_inbox` construye su conjunto de leads con las claves de esa consulta
  (`inbox.py:150`). Un lead cuyo único mensaje es un primer contacto fallido
  —importado de discovery, o tecleado a mano— perdía **todas** sus filas y
  desaparecía de la bandeja: de todas las pestañas, no solo de Pendientes.
  Exactamente el daño que el arreglo pretendía evitar, invertido y peor.
  Ahora la fila se **degrada en el orden**, no se elimina.
- **La gemela en la lista de leads no se actualizó.** `_needs_response_map`
  (`leads.py:221`) hacía la misma consulta sin la regla nueva, y su propio
  docstring decía "Mirrors the inbox's `needs_response`" — ya no. Las dos
  pantallas se contradecían sobre el mismo lead. Ahora comparten una única
  expresión, `inbox.reached_somebody()`.
- **REGRESIÓN (v0.47.5): mi `try` por elemento no hacía rollback**, así que un
  error de base de datos —la clase de fallo que el propio comentario nombra—
  dejaba la transacción abortada, la siguiente iteración moría fuera de todo
  handler, y el contador de rendición se escribía en la transacción condenada y
  se perdía: la fila mala se quedaba PENDING, la primera por `scheduled_for`, y
  **mataba de hambre toda la cola de seguimientos de ese inquilino** en cada
  ciclo, en silencio. Mi test usaba `RuntimeError`, que nunca toca la sesión, así
  que pasaba sin cubrirlo. Ahora hay rollback, relectura de la fila y commit del
  contador — y el bucle itera por **id**, porque un rollback expira los objetos
  ORM y hasta leer `fu.id` después dispara una carga síncrona que revienta.
- **El acuse de re-alta no se reintentaba.** El mismo handler cubría STOP y
  START. Para STOP no reintentar es correcto; para START es al revés: la persona
  lo ha pedido, ha consentido por definición, y se quedaba creyendo que se había
  vuelto a suscribir al silencio.

### Corregido — estabilidad de la suite

- **`test_webhook_e2e.py` fallaba al azar** (medido por el auditor: 1-2 de cada
  10 ejecuciones). Construía teléfonos con letras (`34666E2E` + sufijo hex en
  mayúsculas) y comprobaba que lo guardado coincidía con lo enviado, pero el
  canonicalizador de identificadores reescribe algunos de esos valores. Sufijos
  solo de dígitos.
- **`test_shared_resources.py` solo podía correr en un portátil.** Tres URLs con
  host, puerto y contraseña fijos (`localhost:5434`): verde en local y en CI
  —donde Postgres está en 5432— ni siquiera conectaba. Lo encontró el primer CI
  sobre estos commits. Ahora deriva del `DATABASE_URL` configurado.

### Corregido

- **Una hora sin zona anulaba la comprobación de solapamiento.** `book_slot`
  aceptaba un `start_time` naive y lo pasaba tal cual; comparar un naive con las
  horas con zona que ya están en la agenda da simplemente `False` —sin error—,
  así que el guard de doble reserva se ejecutaba, no encontraba nada y confirmaba
  dos visitas en la misma media hora (**verificado**: 201 en lugar de 409).
  `create_manual_event` sí resolvía el reloj de pared contra la zona de la
  oficina desde siempre; la ruta hermana no. Extraído a `_resolve_wall_clock` y
  usado por las dos.
  Nota: en modo simulado el valor acababa guardándose bien porque el Cal.com
  simulado localiza con `timezone_name`. Contra un Cal.com real se envía
  `start_time.isoformat()`, que sin zona va **sin offset** y queda a
  interpretación del proveedor; no hay cuenta viva para verificar ese extremo.
- **Una visita retro-fechada disparaba la secuencia entera de golpe.** El guard
  de "solo si sigue en el futuro" existía para el recordatorio y no para los tres
  post-visita, así que una visita con fecha pasada —una que se registra después
  de hacerla, un año mal tecleado, una fecha que el agente de voz oyó mal— los
  programaba los tres ya vencidos y el siguiente barrido mandaba "¿qué tal fue?",
  el recordatorio y "hay pisos nuevos" con segundos de diferencia.
  **Corregido con ventana de gracia, no con "solo futuro"**: la primera versión
  de este arreglo tiraba también el mensaje de una visita de hace exactamente
  24 h, que es justo cuando debe salir. Un test existente lo señaló. Ahora se
  admite **un** mensaje vencido, por menos que el hueco más pequeño de la
  cadencia — lo que hace imposible que sobrevivan dos, que es la ráfaga.
- **El barrido de opt-out se podía satisfacer con un docstring.** El detector
  hacía `"opted_out_at" in ast.dump(node)`, y `ast.dump` incluye las cadenas de
  texto: un docstring o un log que mencionara el campo certificaba a esa función
  como cuidadosa para siempre — cuanto mejor documentabas por qué tu emisor era
  seguro, más seguro era que el barrido dejara de mirarlo. Ahora exige un acceso
  real al atributo. Y las exenciones pasan de nombre suelto a `ruta::función`,
  porque un nombre suelto eximía a esa función **en todos los módulos**. El
  detector tiene ahora su propio test con dos funciones escritas para engañarlo.
  Barrido actual: 71 funciones alcanzan un envío, 0 sin guard, 5 exenciones.
- **El changelog prometía algo que el producto bloquea.** La entrada de STOP
  decía que los mensajes del lead siguen llegando "para que le contestes en
  persona", pero el compositor devuelve 409 a quien se dio de baja — que es lo
  correcto. Reescrita: llegan a la bandeja, el lead queda marcado, y llamar es
  otro consentimiento y decisión del asesor.

## [0.47.5] — 2026-08-16

### Corregido

- **Un envío fallido dejaba de existir.** `send_human_message` marcaba el mensaje
  `FAILED` y nada más: `next_attempt_at` quedaba en NULL, que no casa con ninguna
  rama de la consulta del barrido de reintentos, así que la respuesta del asesor
  se quedaba en la base de datos para siempre. La ruta automática siempre estuvo
  encolada; la humana nunca. Ahora pasa por `schedule_retry`.
- **El barrido de reintentos ignoraba el opt-out de los mensajes humanos.** El
  lead solo se cargaba `if message.sender == MessageSender.AGENT`, así que para
  un mensaje escrito por una persona `lead` era `None` y *ni* la puerta de
  consentimiento *ni* el bloque de opt-out llegaban a evaluarse: un mensaje
  encolado antes de que alguien respondiera STOP se entregaba igualmente después.
  El lead se carga siempre; la distinción por remitente vive ahora en la puerta
  de consentimiento, que es la que trata de envíos automáticos.
- **Un error transitorio reenviaba seguimientos ya entregados.** La elección de
  canal quedaba fuera de todo `try` por elemento y la tanda tenía un único commit
  al final, así que una excepción tiraba las filas que decían "ya enviado" y el
  siguiente ciclo los mandaba otra vez, con exposición TCPA por mensaje. Ahora se
  hace commit tras cada despacho y un lead ilegible cuesta un seguimiento, no la
  tanda.
- **Un intento fallido contaba como respuesta en la bandeja.** La fila OUTBOUND
  fallida pasaba a ser el mensaje más reciente del lead, así que `needs_response`
  se apagaba y quien seguía esperando desaparecía de Pendientes.
- **El compositor limpiaba la caja aunque no se hubiera enviado.** Ya leía
  `outbound_status` el backend pero el frontend no lo miraba; ahora avisa de que
  quedó en cola.

## [0.47.4] — 2026-08-16

### Corregido

- **Dos clientes ya no pueden reservar la misma media hora.** Al ofrecer huecos
  se consultaba la agenda ocupada; al **reservar** no se consultaba nunca. No
  era una carrera: la segunda petición podía llegar un minuto después, ver el
  mismo calendario libre, y las dos personas recibían confirmación para la
  misma hora — con el agente citado en dos casas a la vez y alguien esperando
  en una puerta a la que no va nadie. Vale también para los eventos manuales,
  que es donde el agente bloquea sus propios compromisos.

## [0.47.1] — 2026-08-15

### Corregido

- **La baja se pega ahora a la persona, no al número escrito.** `+17205558217`
  y `720-555-8217` son el mismo teléfono y eran dos contactos distintos, así que
  un STOP guardado contra uno no decía nada del otro: bastaba con volver a dar
  de alta a alguien copiando el número de tus notas con otro formato para que el
  sistema le escribiera. Sin mala intención — un guion basta. El normalizador ya
  existía para esto; esta ruta no lo usaba.
- **El aviso de la ficha decía lo contrario de lo que hace el sistema.** Ponía
  "puedes escribirle personalmente", que dejó de ser cierto en 0.47.0. Y si lo
  intentabas, el compositor mostraba el error crudo de la API en inglés dentro
  de un panel en español. Ambas cosas corregidas.

## [0.47.0] — 2026-08-14

### Corregido

- **Nadie recibe un mensaje después de pedir que paremos, tampoco escrito a
  mano.** Todas las rutas automáticas ya lo respetaban —el barrido de
  seguimientos, el reintento de envío, la puerta de despacho, la reserva de
  visitas—. La única que no era **la del agente escribiendo en el panel**, que
  es justo la que más se usa con un cliente que se ha quedado callado, y a veces
  se ha callado porque pidió la baja. Medido antes de arreglarlo: un contacto
  que escribió STOP recibía el mensaje, con HTTP 200 y todo. Ahora sale un 409
  explicando por qué y **no se escribe nada**. Llamarle por teléfono es un
  consentimiento distinto y una decisión que no toma este sistema.

## [0.46.4] – [0.46.14] — 2026-08-14

Una sola línea de trabajo, diecinueve rondas de auditoría adversarial sobre
ella. Sin funciones nuevas: es lo que hacía falta para que 0.45.0 fuese cierto.
Cada versión intermedia está en `git log --oneline v0.46.3..v0.46.14` con su
razonamiento completo; esto es lo que cambió para quien usa el producto.

### Corregido

- **Un mensaje entrante ya no se pierde por un dato con mala forma.** Un valor
  demasiado largo o inesperado —de un mensaje, de una llamada de voz o del feed
  de propiedades— tumbaba la escritura que lo guardaba, y en las rutas de
  entrada esa escritura era **la misma transacción que guardaba lo que dijo el
  cliente**. Como el proveedor reenvía lo mismo, cada reintento fallaba igual y
  el mensaje se perdía del todo. Ahora se ajusta antes de llegar, y lo que no se
  puede leer se descarta con aviso en vez de adivinarse.
- **Dos personas distintas ya no pueden acabar siendo el mismo contacto.** Un
  identificador demasiado largo se recortaba, así que dos direcciones iguales al
  principio se resolvían al mismo lead. Ahora conserva una cabeza legible más un
  resumen criptográfico: cabe, es estable, y dos personas siguen siendo dos.
- **Una visita agendada ya no puede quedar fuera del CRM.** La reserva se crea
  primero en Cal.com, así que un fallo al registrarla dejaba una cita real en el
  calendario del agente que la aplicación no podía ni listar ni cancelar. Si la
  referencia que devuelve el calendario no se puede guardar, la reserva **se
  deshace**: no se puede recortar (una referencia acortada no identifica ninguna
  cita) ni ignorar (quedaría una cita real e invisible).
- **Un rango de presupuesto al revés es imposible** (`CHECK` en Postgres,
  migración 030): no emparejaba con ninguna casa y la página lo contaba como
  "no hay nada disponible" en vez de "esta ficha está rota".
- **`"450k"` valía 450 y `"450,000"` valía 450.** La lectura de cifras estaba
  escrita para formato europeo en una correduría de Colorado, y al arreglarla se
  perdieron los sufijos. Ambos casos salían positivos, en rango y no invertidos:
  invisibles para todos los controles.
- **Un anuncio con un dato mal formado ya no atasca el feed MLS entero.** La
  página se escribe en una sola sentencia con su cursor, así que un registro
  malo hacía que cada ejecución posterior volviera a pedir la misma página y
  fallara igual, para siempre.
- Un código postal solo se guarda si el campo **es** un código postal. Adivinarlo
  a partir de texto libre guardaba números de portal o de parcela como si fueran
  el código, en silencio.

## [0.46.3] — 2026-08-14

### Corregido

- **Ningún texto puede volver a costar un mensaje.** Nueve rondas encontraron
  este mismo fallo campo a campo: primero `urgency`, luego `zone`, luego el
  nombre en un constructor **dos líneas debajo** de otro que acababa de
  arreglar, luego el asunto de un correo. Cada arreglo era correcto y cada uno
  cubría el campo que yo estaba mirando. Ahora el recorte vive en el modelo
  (`@validates`), así que vale para toda escritura del ORM — incluidas las que
  nadie ha escrito todavía— y un test **recorre la tabla** y falla si aparece
  una columna nueva sin cubrir. Postgres no recorta: rechaza, y en estas rutas
  el rechazo tira la transacción que guardaba lo que dijo el cliente.
- **Una redelivery de VAPI ya no deshace la corrección del agente.** Al pasar la
  ruta de voz por `merge_budget` cambié sin querer su semántica: pasó de
  «rellena huecos» a «un rango completo manda». Como esa función corre en cada
  entrega, incluidas las repetidas, el agente corregía 100k-900k a 300k-400k,
  VAPI reenviaba la misma llamada y su corrección desaparecía sin rastro.
- `"450kk"` y `"450 mil millones"` se descartan en vez de salir mil o un millón
  por debajo.

## [0.46.2] — 2026-08-14

Lo mismo que 0.46.1, en la ruta que no había visitado.

### Corregido

- **Una llamada de voz con datos imposibles ya no borra su propia
  transcripción.** El agente de voz devuelve `structuredData` —su lectura de lo
  que dijo la persona por teléfono— y se aplicaba con `int(float(val))` como
  única defensa, dentro de la transacción que guarda la transcripción. De siete
  cargas hostiles, seis destruían la transacción y la séptima reventaba con
  `OverflowError` sin que nadie lo capturase. Es exactamente el fallo de 0.46.1
  en la ruta a la que el arreglo no llegó.
- **`"450k"` valía 450.** Al arreglar el separador de miles quité las letras, y
  con ellas los sufijos: `450k`→450, `1.2M`→1.2, y `"entre 300k y 500k"`→300500,
  un número **inventado** juntando dos. Positivos, en rango y no invertidos, o
  sea invisibles para todo lo demás. Ahora se leen los sufijos y un texto con
  dos números se descarta en vez de adivinar.
- **`NaN` ya no puede llegar a la base.** Pasa cualquier comparación (`nan < 0`
  es falso, y `nan > máximo` también), Postgres lo guarda tan tranquilo, y luego
  cualquier comparación contra él **lanza** — dentro de la transacción del
  mensaje. Entraba porque `json.loads` acepta `NaN` a secas.
- **Textos recortados a lo que cabe.** `urgency` son 40 caracteres y un agente
  de voz contesta "as soon as possible, ideally within the next thirty days",
  que son 52. Postgres no recorta: rechaza.

Todo esto vive ahora en `app/services/lead_fields.py`, un único sitio para las
dos rutas, porque el error que este código lleva repitiendo es poner el guarda
en el camino que uno está mirando.

## [0.46.1] — 2026-08-14

Corrección de una regresión que introduje en 0.46.0, y de las graves.

### Corregido

- **Un mensaje entrante ya no se pierde por un presupuesto imposible.** Las
  restricciones de 0.46.0 cerraron un problema silencioso, pero el clasificador
  lee texto libre con un modelo de lenguaje y no tenía límites: una extracción
  negativa llegaba a la restricción, la restricción abortaba la transacción, y
  esa transacción era la que guardaba **el mensaje del cliente**. Como el mismo
  mensaje se reintenta igual, los reintentos del proveedor fallaban idénticos y
  el mensaje se perdía del todo. Ahora un valor que la base no admitiría se
  descarta antes —en el validador y otra vez en el punto de escritura— y se
  pierde un campo en vez de una conversación.
- **`"450,000"` valía 450.** La conversión de números estaba escrita para
  formato europeo (`1.200.000,50`) y esta es una instalación en Colorado. El
  resultado era positivo, en rango y no invertido, así que pasaba todos los
  controles: el cliente quedaba emparejado con casas mil veces más baratas de
  lo que pidió. Ahora se detectan las dos convenciones.
- **Un mínimo viejo ya no bloquea para siempre el rango que el cliente acaba de
  decir.** El arreglo de la ronda anterior descartaba las dos mitades si el
  resultado quedaba al revés; con un mínimo obsoleto de 500 000, un cliente que
  dijera "entre 100 y 300" no se guardaba nunca, repitiéndolo las veces que
  fuera. Un rango completo en un mensaje es el cliente diciendo su presupuesto,
  y manda.
- La consola ya no puede listar el mismo seguimiento dos veces.

## [0.46.0] — 2026-08-14

Seis rondas de auditoría adversarial sobre la consola de llamada. No hay
funciones nuevas: es lo que hacía falta para que lo de 0.45.0 sea cierto.

### Corregido

- **Un rango de presupuesto al revés ya no es posible.** Tres rondas seguidas
  encontraron el mismo defecto en una ruta distinta cada vez —la consola, el
  editar, el alta— y una cuarta lo escribía desde lo que el modelo de lenguaje
  extrae de la conversación, sin comprobar nada y para siempre. Eso ya no es un
  descuido de una ruta: es una regla guardada en el sitio equivocado. Ahora está
  en la base de datos (`ck_leads_budget_not_inverted`, `ck_leads_budget_non_negative`,
  migración 030), donde vale para todo el que escriba, incluido el que aún no se
  ha escrito. Importa porque un rango invertido no empareja con ninguna casa y
  `/matches` lo cuenta como «no hay nada», no como «esta ficha está rota».
- **La página del mal día ya no se queda en blanco el mal día.** La lista de
  retenidos mezcla consentimientos pendientes y envíos fallidos en una sola
  página. Una caída del proveedor marca cientos de fallos de golpe, todos más
  nuevos que la retención que espera desde ayer, así que se quedaba con todos
  los huecos. Cada tipo tiene ahora su cupo, y `limit` vuelve a significar lo
  que dice.
- **Una visita no se reserva antes de comprobar que la casa existe.** En la ruta
  de Cal.com la reserva se creaba antes de guardar la fila, así que un anuncio
  retirado por el MLS entre que se pinta la tarjeta y se pulsa el botón dejaba
  al cliente con una invitación real de una visita que el CRM nunca registró.
- **Reservar desde una propiedad propuesta ya refresca la lista de visitas**, y
  dos refrescos simultáneos no se pisan. La lista quedándose vacía es lo que
  hace que alguien reserve otra vez, y una segunda reserva es una segunda
  invitación real en el correo del cliente.

## [0.45.0] — 2026-08-14

La consola de llamada. Natalia y Robbie ya tienen llamadas; lo que aprendían en
ellas moría en una libreta, y esa libreta es la razón de que el emparejador de
propiedades, el scoring y el nurture —todos construidos— no giraran.

### Añadido

- **Panel de registro de llamada** en cada ficha de contacto. Toques, no
  escritura, con presupuesto de **un minuto**: si marcar cuesta más, no se
  marca, y el dato que llegue es peor que ninguno. Lo que se registra va **al
  `Lead`**, que es de donde ya leen `match_properties_for_lead` y
  `compute_lead_score`.
- **Guardar ejecuta, no archiva.** Cada resultado dispara una única acción:
  programar el seguimiento, o cancelar todo lo pendiente cuando la persona dice
  que ya tiene agente o pide que no la contacten.
- **Consentimiento verbal registrable**: si lo pidió en la llamada, queda
  escrito con fecha y quién lo marcó. De una sola escritura — el primer
  registro es el que se mostró o se habló.
- **Página `/console` — Hoy**: llamadas y correos por hacer, seguimientos
  **retenidos por falta de consentimiento** (antes solo visibles en los logs) y
  calientes sin tocar. Un lead no aparece dos veces.
- **Nuevos: `call_logs`** (con RLS y GRANT explícito), `leads.preferred_channel`,
  `visits.property_id`, `follow_ups.call_log_id` + `UNIQUE(call_log_id, kind)`.
  Migración 029, aditiva y reversible.
- **`enqueue_after_call()`** — los cuatro tipos de seguimiento existentes
  colgaban de una visita, así que el caso más común tras una llamada
  (interesado, todavía no) no tenía forma de seguirse.

### Decisión de cumplimiento

**Solo SMS tiene emisor automático.** El correo y la llamada se atienden a mano
desde la lista de Hoy, y eso está escrito en el código:

- No hay proveedor de voz, y una llamada automática a un móvil es exactamente
  lo que castiga TCPA.
- `services/email.py` no manda cabecera de baja ni dirección postal, y
  `optout.py` no reconoce el correo: correo comercial automático sin baja
  operativa es una violación de CAN-SPAM.

Ofrecer un canal que el sistema no puede honrar es el patrón del campo de
perfil muerto que este repositorio ya ha pagado cuatro veces. Mejor decir en
voz alta cuáles dos son manuales.

**La preferencia estrecha, nunca abre**: reordena los canales permitidos y
jamás salta la retención por falta de consentimiento ni el opt-out.

### Corregido

- Los seguimientos sin emisor automático se excluyen **en SQL**, no en el
  bucle: permanentemente pendientes y siempre los más antiguos, habrían ocupado
  la cabeza de cada lote y matado de hambre a los que sí se pueden enviar.

## [0.44.0] — 2026-08-13

Primera cara pública del producto: la landing de la agencia, en la raíz del
dominio. Portada del diseño aprobado en Claude Design, con las correcciones que
un anuncio de una inmobiliaria con licencia necesita para poder publicarse.

### Añadido

- **Landing pública en `/`** — tipografía editorial (Instrument Serif/Sans,
  autoalojadas en el build; sin peticiones a terceros), paleta cálida propia
  con prefijo `ln-` que no puede tocar ni un píxel del panel, y versiones
  completas en inglés y español con el selector de idioma de siempre.
- **Formulario de asesoría de 15 minutos** que entra por el **mismo camino de
  captura que `/contact`**: mismo endpoint, mismo honeypot, mismo Turnstile y
  la misma casilla de consentimiento TCPA, cuyo texto se guarda exactamente
  como se mostró. El diseño original no traía casilla; sin ella no se puede
  escribir a nadie por SMS.
- **Todo dato factual sale de la configuración** (`NEXT_PUBLIC_LANDING_*`):
  nombres, brokerage, dirección, teléfonos, años de oficio y testimonios. Lo
  que no está configurado **no se muestra** — su sección desaparece entera. Un
  teléfono o un testimonio inventados en el anuncio de una inmobiliaria no son
  un marcador de posición, son publicidad engañosa.
- **Test que impide repetir el fallo de la v0.43.0**: comprueba que cada
  variable de la landing está documentada en `.env.example`, declarada como
  `ARG` **y** como `ENV` en el Dockerfile, y pasada por `docker-compose`.
  Faltando cualquiera de las cuatro, Next la incrusta vacía en el build y la
  página sale en blanco mientras el `.env` parece correcto.

### Cambiado

- **La raíz `/` ya no redirige al panel.** Es la landing. El personal entra por
  `/login`, que sigue llevando a `/leads`; hay un enlace discreto en el pie.
- El `landing_variant` de atribución marca los leads que llegan por esta página,
  para poder comparar de dónde vienen los que sí agendan.

## [0.43.0] — 2026-08-12

Al planear cómo activar Turnstile resultó que no estaba apagado: estaba **mal
cableado y fallando abierto**. Y no era un caso aislado.

### Corregido
- **18 ajustes documentados que el contenedor no podía leer nunca.**
  `docker-compose.yml` enumera ~60 variables a mano y faltaban dieciocho:
  `TURNSTILE_SECRET` (el captcha aceptaba todo sin verificar, indistinguible por
  fuera de uno que funciona), **todo el bloque de Cal.com** (el calendario de
  producción era simulado y no se podía cambiar), `CORS_ORIGINS`,
  `DEFAULT_TIMEZONE` — el ajuste del bug de horario que arreglamos hace dos
  versiones, inconfigurable — y `LOG_LEVEL`, que el ROG tenía puesto y se
  ignoraba. `RESO_PAGE_SIZE` además divergió cuando un fix llamado *"align RESO
  replication with the real MLS Grid contract"* subió el default en el código y
  no tocó compose: la alineación nunca llegó a una instalación real.
- **`test_compose_env.py`**: falla si un ajuste documentado no se pasa, si un
  default de compose contradice al código, o si un secreto recibe un valor por
  defecto en vez de impedir el arranque. Escribiendo el bloque me equivoqué en
  dos defaults **de memoria** y el test los cazó antes del commit.
- **Turnstile activable de verdad**: `/api/v1/health` dice ahora
  `captcha: on|off`, el `remoteip` deja de mandar la IP Docker del frontend
  cuando no hay cabecera de proxy, hay tests de la llamada real —incluido el
  **fallo cerrado** por red, que estaba escrito y nadie probaba—, el instalador
  pregunta por las dos claves, y `docs/` explica el procedimiento y **el orden**
  (la clave pública primero: al revés se pierden todos los leads).
- **WhatsApp explícitamente deshabilitado** (`WHATSAPP_ENABLED=false`). El
  ajuste anterior era una trampa: `WHATSAPP_SIMULATED` controla el envío **y**
  la verificación HMAC de entrada, así que obedecer la regla vieja habría
  devuelto 403 a todo lo entrante hasta que Meta desactivara la suscripción. El
  arranque se niega ahora en esa combinación, un canal deshabilitado responde
  404 en vez de crear leads, y el aviso permanente se limita a instalaciones que
  usen el canal.

### Cambio visible
`APP_NAME`: el `.env` del ROG pide "Eko AI Inmobiliario" y llevaba tiempo
ignorado. Ahora toma efecto (solo en `/api/v1/health` y la raíz).

526 tests (eran 507). 13 mutaciones, 13 muertas.

## [0.42.4] — 2026-08-11

Ronda 6 de auditoría adversarial, la más productiva: siete defectos, dos
críticos y ambos introducidos por los arreglos de la ronda 5.

### Corregido
- **Reabrí un agujero y borré el test que lo cazaba**: el consentimiento se
  podía plantar en cualquier lead llegado por email, porque su identificador
  **es** la dirección. Restaurado y con su test.
- **Un desconocido podía destruir un consentimiento genuino**: permitir
  refrescarlo sonaba bien ("uno genuino cura uno falso") pero funciona igual al
  revés, y el registro genuino es la única prueba del broker. Se escribe una vez.
- **El guard de "visita ya pasada" estaba en la rama muerta**, así que el
  recordatorio salía igual días después de la visita.
- **Un nombre de contacto en blanco atascaba el worker**: `" ".split()[0]`
  lanzaba IndexError fuera del `try` por fila, el lote nunca commiteaba y el
  proveedor recibía el mismo SMS en cada ciclo sin registrar ninguno.
- **`baja` y `alta` fuera de las palabras clave**: "¿planta baja o alta?" es de
  lo más común que pregunta una agente bilingüe. Y con ellas cambió el texto de
  confirmación, que decía "Responde ALTA" — ahora hay un test que lee las
  palabras que el mensaje nombra y exige que funcionen.
- Un STOP repetido borraba la fecha de la **primera** baja.
- La cola de reintentos descartaba también el mensaje **escrito a mano** por la
  agente, que es justo el que sí puede enviarse.
- Dos leads que comparten dirección podían fusionarse sin test que lo impidiera.

504 tests. 47 mutaciones, 47 muertas.

## [0.42.3] — 2026-08-11

Rondas 5 y 6 de auditoría adversarial. Tres defectos más, dos introducidos por
los arreglos de la ronda anterior.

### Corregido
- **"Sí" levantaba la baja.** `yes`, `si` y `sí` estaban en las palabras de
  alta, y son la palabra suelta más común que envía una persona: quien se había
  dado de baja y respondía "Sí" a cualquier cosa se resuscribía solo. CTIA
  exige START y UNSTOP; no exige palabras de asentimiento, y leer asentimiento
  como reconsentimiento es exactamente al revés.
- **Un recordatorio "tu visita es mañana" llegaba días DESPUÉS de la visita**:
  la retención diaria convertía un mensaje suprimido en uno equivocado.
- **La guarda de consentimiento preguntaba mal**: "¿se ha alcanzado a este lead
  por otro canal?" — un lead **importado** responde que no, porque las filas de
  una exportación de contactos no tienen ninguna conversación. Ahora pregunta si
  **este formulario creó** el lead.
- El recordatorio previo ya no se dispara para una visita marcada COMPLETED.
- El plazo de gracia de una retención se cuenta en retenciones, no desde
  `created_at`: un seguimiento de 7 días **nace** una semana antes de vencer.

494 tests. 40 mutaciones, 40 muertas.

## [0.42.2] — 2026-08-11

Rondas 4 y 5 de auditoría adversarial, esta vez apuntando a **los arreglos** de
la ronda anterior en vez de al código original. Encontraron cuatro defectos
vivos; dos permitían que un mensaje automático llegara a quien había dicho STOP.

### Corregido
- **La revocación duraba exactamente un turno.** La intercepción cazaba el
  mensaje que *contenía* la palabra, y nada cazaba el siguiente: el lead decía
  STOP, recibía la confirmación, escribía cualquier cosa al día siguiente y el
  modelo le contestaba. Ahora su mensaje se guarda y llega a la bandeja, pero
  responde una persona.
- **La cola de reintentos entregaba lo que ya estaba encolado** cuando llegó la
  baja. La puerta ahora también está en el punto de despacho.
- **El plantado de consentimiento solo estaba medio cerrado**: fallaba para todo
  lead cuyo identificador *es* un email. El consentimiento solo puede
  registrarlo un envío que **creó** el lead, o uno sobre un lead creado por este
  mismo formulario y nunca alcanzado por otro canal.
- **"Retenido por consentimiento" significaba "cancelado"** en silencio:
  `SKIPPED` es terminal. Ahora se reintenta a diario y se abandona a los 14 días.
- Mi propio tope de cuerpo **rompía la importación de ficheros** (25 MB
  documentados), dejaba el 413 **fuera de CORS** y respondía dos veces en
  cuerpos troceados.
- El techo global se cobraba **después** de resolver el tenant, así que rotar la
  cabecera de IP permitía consultas ilimitadas a la base.
- `cancelar` y `eliminar` dejan de ser palabras de baja: `CANCEL` es del estándar
  CTIA y se queda, pero sus cognados en español no los exige nadie y son lo que
  un cliente bilingüe escribe sobre **una visita**.
- Los teclados de móvil sustituyen comillas y puntos suspensivos: `stop…` y
  `“STOP”` ahora se reconocen.
- El panel **muestra** al lead dado de baja, y la insignia dice "Dado de baja"
  en vez de "AI agent active", que afirmaba algo falso.

489 tests (eran 477). 35 mutaciones, 35 muertas.

## [0.42.1] — 2026-08-11

Dos auditorías independientes sobre v0.42.0. Entre las dos, seis defectos — y el
peor no estaba en el código nuevo, sino en la frase que el código nuevo guarda
como registro legal.

### Corregido
- **STOP no hacía nada, y además invertía la puerta.** El texto del formulario
  promete en los dos idiomas "responde STOP para darte de baja". Como
  `may_send_automated` cuenta cualquier mensaje entrante como contacto iniciado
  por el consumidor, y STOP **es** un mensaje entrante, enviarlo pasaba un lead
  correctamente bloqueado a **enviable**. Ahora: columnas
  `opted_out_at/_channel/_keyword`, reconocimiento por palabra clave (no por
  LLM), la puerta lo consulta **primero** y suprime **todos** los canales
  automáticos incluido el email (más amplio de lo que exige la ley, a
  propósito: "para" significa para, y el agente puede seguir escribiendo a
  mano), una sola confirmación sin llamar al modelo, y `ALTA`/`START` para
  volver.
- **Dar de baja a una agencia metía sus leads en otra.** Una clave de
  formulario que no casaba con ninguna ruta caía al fallback de un solo tenant.
- **Se podía plantar consentimiento en un lead ajeno** conociendo su email.
- **El honeypot respondía antes del límite** y no había tope de cuerpo: 43 MB
  aceptados y parseados. Ahora 256 KB, medidos en ASGI.
- **El techo global se gastaba antes del captcha**, así que 60 peticiones sin
  token dejaban a toda la plataforma sin captación 10 minutos.
- **Turnstile no se podía activar**: no existía el widget, así que poner la
  clave rompía el formulario. Widget añadido y clave pública cableada al build.
- El 422 distinguía claves vivas de muertas (oráculo de enumeración).
- Un seguimiento se descartaba en vez de reencaminarse al canal que el lead sí
  había iniciado.

474 tests (eran 454). 28 mutaciones, 28 muertas.

## [0.42.0] — 2026-08-11

**La puerta de entrada para tráfico frío.** Hasta ahora un desconocido que veía
un vídeo no tenía forma de entrar al sistema: todos los canales exigen que ya
tenga el teléfono o el email de la agencia. `POST /api/v1/public/leads` y la
página `/contact` son esa puerta, y además guardan **de qué vídeo vino cada
lead**, que es lo que permite preguntar cuáles de N vídeos produjeron una cita
en vez de mirar visitas.

### Añadido
- `POST /api/v1/public/leads` — sin autenticación, con honeypot, límite de
  5/IP/10 min y **techo global de 60/10 min**, y Turnstile opcional y
  fail-closed (`TURNSTILE_SECRET`).
- Página pública `/contact` con captura de UTM, casilla de consentimiento y
  honeypot. La casilla **envía el mismo texto que muestra**.
- Canal `web` en `channel_routes`: la clave del formulario decide la agencia,
  con la misma tabla que decide de quién es un SMS entrante. Fallback de un
  solo tenant, así que una instalación con una agencia no configura nada.
- Migración `027_lead_consent`: `consent_at`, `consent_text`, `consent_ip`,
  `consent_user_agent`. Cuatro columnas y no una marca de tiempo, porque TCPA
  exige poder demostrar **a qué** consintió la persona.
- `may_send_automated()` — el worker de seguimiento no envía SMS ni WhatsApp
  automáticos a quien no consintió por escrito ni nos escribió él primero por
  ese canal. El email no pasa por la puerta (CAN-SPAM, no TCPA).
- `docs/public-capture-form.md`.

### Corregido
- El compositor del dashboard **y** el worker de seguimiento elegían la
  conversación activa más reciente de cualquier canal y se la daban al
  despachador. Para un lead de formulario ésa es la de canal `web`, por la que
  no se puede enviar nada: el botón de responder fallaba y cada seguimiento
  quedaba marcado FAILED. Ahora eligen un canal que pueda alcanzar al lead.
- El Inbox etiquetaba **"SMS pending"** a cualquier canal desconocido, así que
  un lead de formulario aparecía como si hubiera enviado un SMS.
- Los leads capturados se quedaban con score 0 y se hundían al fondo de una
  bandeja ordenada por prioridad.
- El patrón de canal de la API de plataforma era una regex escrita a mano que
  duplicaba `CHANNELS`, de modo que un canal nuevo nacía imposible de crear.

### Límites conocidos
- Esta ruta **no** ejecuta el clasificador LLM: una llamada de pago detrás de
  un POST abierto es una factura que puede disparar cualquiera. Los leads web
  llegan sin `intent`/`zone` y el matching de propiedades no dispara para ellos
  hasta que alguien los rellene.
- Sin auto-respuesta: `web` no está en `SENDABLE_CHANNELS`.

454 tests (eran 416). 17 mutaciones lanzadas, 17 muertas.

## [0.41.2] — 2026-08-09

El tag `v0.41.1` apuntaba al árbol que todavía tenía el bug que ese mismo
release decía cerrar: desplegar desde el tag habría instalado la versión
equivocada. De ahí este número.

**La versión vivía en cuatro sitios y tres estaban rancios.** `install.sh`
escribía `APP_VERSION=0.12.0` en el `.env` que genera, así que una instalación
limpia de v0.41.1 habría servido `{"version":"0.12.0"}` mientras el frontend
decía otra cosa. `docker-compose.yml` traía una segunda copia (`0.39.2`) y
`.env.example` una tercera. Subirlas habría arreglado hoy y roto el siguiente
release igual: ahora la versión sale solo de `backend/app/config.py`.

**El esquema de la API seguía servido con la documentación cerrada.**
`docs_url` estaba condicionado a `DEBUG` y `openapi_url` no, así que
`/openapi.json` devolvía 200 en el host de producción con `DEBUG=false` — el
inventario completo de rutas y modelos que esa puerta existe para no dar.

**Dieciocho ajustes no estaban documentados** en `.env.example`, incluida toda
la pila de voz: quien encendiera las llamadas no tenía forma de saber cómo se
llamaban las claves. Y al documentarlos, tres de los valores los escribí de
memoria en vez de leerlos del código — un host de Ollama que no resuelve en
Linux, un modelo que nadie descarga y la mitad del timeout que el código
permite. Cada uno rompe una instalación nueva de forma que parece un proveedor
caído. Ahora hay un test que compara cada valor del ejemplo con el default real
y exige que ningún ajuste falte.

## [0.41.1] — 2026-08-09

Abrir el panel en la dirección de red local del ROG pintaba un botón de Google
que solo podía terminar en la pantalla "Access blocked" de Google. No había
nada roto: **Google rechaza direcciones IP** como origen en clientes de tipo
Web, así que ese origen no puede ofrecer Google por mucho que se toque la
consola — y la instalación ya tenía un dominio registrado que llega a ella. Lo
que faltaba era que la página lo dijera. Ahora lo dice, y también para Apple,
que tiene la misma restricción y se quedó fallando en silencio en el primer
intento de este arreglo.

**La marca `Secure` de la cookie de sesión ya no sale de `APP_ENV`.** Una
variable de entorno no puede ver cómo llegó una petición, así que forzaba una
sola respuesta para una instalación a la que se entra de dos maneras: por TLS
en su dominio y por http plano en la LAN. Marcada como producción, el navegador
se negaba a guardar la cookie en la LAN y allí no había sesión posible; marcada
como desarrollo, la cookie viajaba sin marcar en el dominio, que sí tiene TLS.
Esa era la razón de que producción siguiera en `development`. Decidiéndolo por
petición desaparece el dilema: **`APP_ENV=production` ya está activo, `/docs`
cerrado, y la LAN sigue funcionando.**

Detalles del camino, porque los encontró la auditoría y no yo:

- `Origin` se usaba como prueba de TLS viniera de quien viniera. La respuesta de
  Google es un POST cross-site que trae `Origin: https://accounts.google.com`,
  lo que no dice nada de cómo llegó el navegador: en una instalación de
  desarrollo por http marcaba la cookie `Secure`, Safari la descartaba, y el
  usuario volvía al login sin ningún error. Ahora solo cuenta el mismo sitio.
- El argumento `request` era opcional con un valor por defecto estricto, así
  que tres sitios de llamada se olvidaron de pasarlo y emitían una cookie que el
  navegador descartaba — un login que responde 200 y falla en la siguiente
  petición. Ahora es obligatorio.
- `NEXT_PUBLIC_API_URL=http://localhost:8000` era configuración muerta que
  nadie lee, y me costó tiempo real durante la verificación del despliegue
  creyendo que el panel apuntaba a la máquina del usuario.
- El instalador nunca escribía la URL canónica, así que el mensaje nuevo habría
  salido sin dirección justo en las instalaciones creadas con él.

## [0.41.0] — 2026-08-09

Rondas 22 a 29. Las rondas 23 y siguientes dejaron de mirar el aislamiento
entre agencias —veintidós rondas ya lo habían recorrido— y miraron si el
producto funciona. Encontraron cosas peores.

**Ningún lead llegado por WhatsApp podía reservar una visita.** Cal.com exige
un email del asistente. Los leads se identifican por `phone` en todos los
canales, y la dirección se derivaba como "el teléfono, si lleva una arroba" —
cierto solo para los leads de email. Contra una cuenta real de Cal.com, toda
reserva por WhatsApp, SMS o voz fallaba: el panel mostraba 503 y quien llamaba
oía "tengo problemas con el calendario". Invisible fuera de producción porque
`CALENDAR_SIMULATED` corta antes de la llamada HTTP.

**Una caída de los LLM no respondía nada.** El webhook contesta 200 igual, así
que el proveedor no reintenta: un lead que escribía a las 11 de la noche
recibía silencio, y nada en el panel lo decía.

**Una respuesta que fallaba al enviarse se perdía.** Cada adaptador de canal es
un único POST. Un 503 de Meta o un 429 de Twilio marcaban el mensaje como
fallido y ahí terminaba: no había reintento ni barrido alguno. Ahora hay uno,
por organización, que espacia los intentos y se rinde en voz alta.

**Una propiedad llegaba al lead sin acreditar a nadie.** Colorado exige nombrar
al corredor listante allí donde una propiedad llega a un consumidor, y el
nombre solo vivía en `raw`, que ninguna respuesta de la API exponía. En el chat
había una línea de cortesía, pero en el *prompt*: una obligación de licencia
dependiendo de que un modelo decidiera repetirla. La lógica se reescribió
cinco veces —una de ellas invertida, acreditando solo cuando ya estaba
acreditado— hasta quedar en tres señales precisas: el título, la dirección o el
precio de esa propiedad.

**Un sync filtrado por ciudad ocultaba el resto del feed, para siempre.** El
filtro se aplica de nuestro lado, así que la corrida veía todos los registros e
importaba unos pocos — y luego adelantaba el cursor compartido más allá de
todos. Un solo `POST /properties/sync?city=Denver` volvía invisible cada
propiedad de Boulder modificada en esa ventana, incluidas las que acababan de
entrar bajo contrato.

Además: cancelar una visita devolvía 500 y la dejaba agendada; la voz reservaba
una hora ya ocupada en vez de ofrecer otra; los huecos se ofrecían por lead, no
por agencia; el arranque se niega si RLS no se aplica con más de una agencia;
los logs ya no son una lista de leads; `docker-compose.yml` ya no trae la
contraseña del rol de RLS; la misma persona por WhatsApp y por email es un solo
lead; y los ajustes que el cliente rellena —horario, saludo, zona horaria—
por fin cambian lo que el agente dice.

Hueco conocido: **no hay rate limiting**. El gasto en bloque está tras
`require_platform_admin`; el coste de LLM por conversación no tiene cuota por
organización.

## [0.40.0] — 2026-08-08

Rondas 14 a 21. Ocho rondas, todas DO-NOT-SHIP, y en casi todas el defecto lo
había introducido el arreglo de la ronda anterior.

**Nadie le había dado calendario propio a las agencias.** SMS, WhatsApp, email
y voz se reformaron para tener identidad por organización; el calendario no, y
ni `channel_routes` ni `agent_settings` tenían dónde ponerlo. Así que la reserva
de la agencia B escribía nombre, email y teléfono de su cliente como asistente
en el Cal.com del operador —donde lo ven los realtors de otra agencia— y sus
reservas tapaban la disponibilidad de la agencia A. Sin atacante y sin
configuración rara: lo hacía la primera reserva real. Invisible en desarrollo
porque `CALENDAR_SIMULATED` corta antes de la llamada HTTP.

El guard que lo impide se escribió mal **tres veces**: la primera solo cubría
instalaciones nuevas (todo piloto que se actualiza ya tiene `CALCOM_API_KEY` en
su `.env`); la segunda preguntaba si había *alguna* credencial, y la global lo
es; la tercera, si existía la fila, y una fila con solo el event type es forma
legal de onboarding. La pregunta correcta —¿la credencial viene de ESTA
agencia?— tardó tres intentos en enunciarse.

**El parser de email, otra vez, y la misma lección.** Quitar los miembros de un
grupo RFC 5322 con nombre impedía *añadir* una dirección y regalaba el poder de
*eliminar* la legítima: `undisclosed:<destinatario real>;, leads@agenciab.test`
borraba al destinatario honesto, la regla de "dos agencias nombradas, rehúsa"
veía un solo dueño, y el lead entraba en la agencia B. Ahora un grupo en
cualquier parte invalida la cabecera entera. Más al fondo: la clave de enrutado
salía de `to`/`cc`, que **escribe quien envía**; cuando el proveedor incluye
sobre, manda el sobre.

**Lo que se paga una vez para toda la instalación, ahora es del operador.**
`/properties/sync` (la licencia de REcolorado) y las cinco rutas de
`/discovery` (Outscraper, Yelp, SerpApi y el presupuesto de LLM) estaban tras
`require_auth`: cualquier miembro de cualquier agencia podía agotar el crédito
del que dependen las respuestas de todas las demás. El frontend oculta esos
controles en vez de dejar que el inquilino descubra un 403.

**El arranque se niega** si RLS no se está aplicando y hay más de una agencia
—antes lo registraba en el log y servía tráfico igual— y también si el número
de agencias no se puede leer, que era la forma silenciosa de desactivar las dos
comprobaciones a la vez.

**Los logs eran una lista de leads.** Volcados de payload entrante, salida del
LLM citando ficheros subidos y números de teléfono, en claro, en un stream que
comparten todas las agencias y que el operador puede exportar. Claves en vez de
valores, longitudes en vez de contenido, últimos cuatro dígitos en vez del
número.

Además: cancelar una visita devolvía 500 y la dejaba agendada cuando el
calendario no estaba configurado (el realtor conduce igual hasta la casa);
`docker-compose.yml` traía por defecto la contraseña del rol de RLS, publicada
en el repositorio, y ahora exige ambas variables; la disponibilidad cargaba en
memoria todas las visitas históricas de la agencia en cada consulta; y los
huecos se desduplicaban por lead, así que dos leads distintos recibían la misma
media hora y ambas reservas prosperaban.

Hueco conocido y documentado: **no hay rate limiting**. El gasto en bloque está
cerrado, pero el coste de LLM por conversación no tiene cuota por organización.
Medirlo por `org_id` es requisito previo a facturarlo.

## [0.39.2] — 2026-08-08

Rondas 12 y 13. Ambas devolvieron DO-NOT-SHIP, y las dos veces el defecto lo
había introducido el arreglo anterior.

**El guard de la ronda 11 leía la columna equivocada.** Preguntaba por
`credential_ref` cuando la pregunta es "¿autenticó esta agencia el mensaje?", y
eso vive en `inbound_secret_ref`. Quedaba inerte justo en la configuración que
más importa —agencia con su propia app de Meta que aún responde por la cuenta
compartida— y rechazaba de más en el caso espejo, tirando leads legítimos.

**La identidad se resolvía por `rows[0]`, ignorando el destino.** Una agencia con
dos números en un canal (solo `(canal, destino)` es único) verificaba el segundo
con el secreto del primero: la firma falla, 403, y el lead se pierde sin rastro.

**El rol de RLS conservaba la contraseña publicada.** La migración 015 lo crea con
`IF NOT EXISTS`, así que pasar `APP_DB_PASSWORD` al contenedor no rotaba nada: la
024 emite el `ALTER ROLE`.

Además: el rechazo por destino ambiguo ya no responde 503 antes de que el
handler pueda rehusar (eso hacía inalcanzable el 200 y filtraba 503-vs-403 a un
atacante sin autenticar); un `tool-calls` sin ruta devuelve la forma que VAPI
sabe leer, en vez de dejar la llamada muda; `DATABASE_URL_BYPASS` llega al
contenedor; y una variable borrada del `.env` después de guardar la ruta ya no
rompe los envíos de esa agencia.

---

## [0.39.1] — 2026-08-08

Cuatro auditorías independientes más (rondas 8–11) sobre lo que la 0.39.0 dejó.
Todas devolvieron DO-NOT-SHIP, y en tres de ellas el defecto lo había
introducido el arreglo de la ronda anterior.

**La clave que firmaba el claim de operador se derivaba de la contraseña de la
agencia.** Quitar `superuser=True` del login por contraseña no servía de nada
mientras el token se firmara con `sha256("eko-auth::" + DASHBOARD_PASSWORD)`:
quien tuviera esa contraseña —la comparte la oficina con quien coge el
teléfono— podía derivar la clave y firmarse el claim, y de paso cualquier `org`.
Ahora `AUTH_SECRET` es obligatoria, mínimo 32 caracteres, y el arranque se niega
sin ella en vez de responder 500 a cada petición con el healthcheck en verde.

**Los tres savepoints hacían flush antes de abrirse.** `begin_nested()`
materializa lo pendiente **antes** de emitir el `SAVEPOINT`, así que el `db.add`
que iba delante corría en la transacción externa: la violación escapaba, la
transacción quedaba inservible y el `commit()` posterior daba
`PendingRollbackError` — un 500 que el proveedor reintenta, perdiendo el lead.
Exactamente lo que la 0.39.0 decía haber arreglado. Diez rondas leyeron por
encima porque el único test del patrón escribía **dentro** del savepoint
mientras el código escribía fuera.

**Un mensaje firmado con el secreto global se archivaba en una agencia
concreta.** Con una sola agencia enrutable, un destino sin mapear caía en ella
— aunque quien firmó fuera el operador y no la agencia. Ahora se rehúsa si esa
agencia usa su propia cuenta de proveedor.

**Dos agencias podían apuntar a la misma credencial**, lo que dejaba a una
firmar mensajes dentro del buzón de la otra. El validador afirmaba impedirlo en
un comentario y no lo comprobaba.

Además: las rutas de plataforma exigen `AUTH_ENABLED`, lista de operadores no
vacía y que el email del token **siga** en ella; `POST /platform/routes` valida
las referencias igual que el PATCH; la denylist se calcula de los campos de
`Settings` en vez de siete nombres a mano; `DELETE /platform/members` no puede
dejar una agencia sin admin (salvo `?force=true`); y los rechazos permanentes de
webhook responden 200 en WhatsApp, email y voz — Meta desactiva un endpoint que
falla, y eso tumbaría el canal para **todos** los inquilinos.

Operación: `APP_DB_PASSWORD` y `APP_DB_ROLE` ya llegan al contenedor (la
migración crea ahí el rol, y sin ellas el rol que guarda la frontera entre
inquilinos nacía con la contraseña publicada en el repo), y el dedup de la
migración 022 funciona aunque el rol no sea superusuario.

---

## [0.39.0] — 2026-08-08

Séptima ronda de auditoría. Tres auditores independientes resolvieron las cinco
sospechas que quedaron abiertas y encontraron doce defectos que ninguna ronda
anterior vio. Todos corregidos, y cada arreglo revertido uno a uno para
comprobar que su test se pone en rojo.

### Cada agencia responde desde su propio número (C3)

El bloqueante que arrastrábamos. La entrada se enrutaba por destino desde hacía
varias rondas, pero la **salida** tenía una sola identidad por canal: un número
de Twilio, un id de WhatsApp, un remitente de Resend. El lead de la agencia B
recibía la respuesta desde el número de la agencia A, contestaba a ese número, y
el resto de su conversación se escribía en el inquilino de A. Sin adversario ni
error de configuración: funcionaba así.

`channel_routes` gana columnas de identidad que guardan el **nombre** de una
variable de entorno, nunca el secreto: las claves siguen en `.env` y la base
solo guarda el mapeo. `PATCH /platform/routes/{id}/identity` las configura y
rechaza nombres que no estén realmente definidos. Una referencia rota **falla en
vez de caer al global** — un fallback silencioso significaría que una errata
envía las respuestas de B desde el número de A, que es el bug original de vuelta.

Nada cambia para la instalación de un solo cliente: sin fila de ruta, se usa
exactamente la configuración de `.env` de siempre.

### Dejamos de perder leads cuando llegan dos mensajes a la vez

Cuatro webhooks simultáneos contra un inquilino nuevo dejaban **un** lead de
cuatro. Los cuatro competían por crear la misma fila `agent_settings`, uno
ganaba, y el `IntegrityError` de los otros destruía una transacción que ya
contenía su lead, su conversación y su mensaje. El manejador lo leía como
duplicado y devolvía **200**, así que el proveedor nunca reintentaba y el log
decía "idempotent skip".

Los cuatro webhooks ahora devuelven 5xx cuando algo falla de verdad. Migración
022: una conversación activa por lead y canal, que el modelo llevaba
documentando sin que nada lo hiciera cumplir.

### Enrutado por todos los destinos, no por el primero

Un lead que escribe a la agencia B con copia a la agencia A tenía todo su hilo
archivado en A, porque se tomaba la primera dirección de `to`. Y en voz, VAPI
manda unas veces el número E.164 y otras el id opaco, así que una ruta mapeada
por número daba **503 a mitad de llamada** en las tool-calls: el asistente no
podía agendar visitas mientras el transcript sí se guardaba bien.

### Acceso de plataforma, que era inalcanzable

El claim `su` solo lo emitía el login por contraseña compartida, y la propia
documentación recomienda ponerle una cadena aleatoria que nadie sabe en los
despliegues con Google. En esa configuración era **imposible dar de alta una
segunda agencia**. `PLATFORM_ADMIN_EMAILS` nombra a los operadores reales.

También: un email permitido por dominio sin fila en `allowed_users` entraba como
miembro de la agencia 1; la org demo (pública) era enrutable; suspender la org 1
encerraba al operador fuera de la ruta que lo deshace; `AUTH_ENABLED=false` con
dos agencias servía la primera a todo el mundo; e invitar como `viewer` daba
permisos de escritura en silencio.

---

## [0.38.0] — 2026-08-07

### Inbound messages are attributed by destination

`channel_routes` maps a destination — Twilio number, WhatsApp
`phone_number_id`, mailbox — to an organization, managed at
`/api/v1/platform/routes`. Before this, every webhook defaulted to the first
organization: a second agency's leads and their entire conversation transcript
were written into the first agency's dashboard, while the real recipient saw
nothing and their follow-ups never fired.

`webhook_org_or_refuse` is the single decision point, deliberately independent
of `AUTH_ENABLED` — routing it through the request resolver meant that with
auth off (the dev and single-customer default) an unmapped destination silently
resolved to the first organization, which is the misfiling the mechanism exists
to stop.

Uniqueness is global per channel, unlike `leads.phone` which is per-org: a
number belongs to exactly one agency, and two claiming it is the ambiguity the
table prevents. Destinations are normalised on write and lookup, since Twilio
sends `+1555…`, a form post may arrive as `1555…`, and an address in mixed case.

SMS, WhatsApp and email are wired. Voice was wired one commit later; its
extractor is still **unverified against a live VAPI account** — there is none —
so it yields nothing on any shape it does not recognise, which makes the caller
fall back or refuse rather than guess an agency.

### Platform operator routes (Fase 2)

Create and suspend tenants, and enter one explicitly. Impersonation is recorded
in `user_activity` *before* the session cookie is issued, so the trail survives
a response that never arrives. Gated by `require_platform_admin`, not
`require_admin` — the latter authorises the admin of *some* organization, and
every client agency has one.

### Fixed

- A suspended or deleted organization kept full read and write access; only its
  background sweeps stopped. Status is now checked per request.
- `/health` had a database round-trip in front of it and hung during an outage —
  the one endpoint whose job is to answer then.
- `TenantMiddleware`'s own 403 and 503 responses skipped CORS, so a browser saw
  an opaque network error instead of a status the dashboard could act on.

## [0.37.0] — 2026-08-06

### Multi-tenant: one installation, many client agencies

The product stops being one deploy per agency and becomes the mother system.
Each client is an `Organization`; `properties` and `sync_state` stay shared
because there is a single REcolorado feed behind one Software Vendor account.

Isolation is enforced by Postgres, not by application discipline:

- `FORCE ROW LEVEL SECURITY` on all nine tenant tables — without FORCE the table
  owner ignores policies silently.
- The request path connects as `eko_app`, a role without `BYPASSRLS`
  (`DATABASE_URL_APP`). Postgres superusers bypass RLS even with FORCE, so
  connecting as the owner would leave every isolation test green while isolating
  nothing. `DATABASE_URL` remains for migrations, login and the workers.
- Default-deny: an unset org resolves to `NULL`, and `org_id = NULL` is never
  true, so a forgotten scope returns zero rows instead of everyone's.
- `WITH CHECK` alongside `USING`, since `USING` alone still permits writing into
  another organization.

`TenantMiddleware` is raw ASGI rather than `@app.middleware("http")`: Starlette's
`BaseHTTPMiddleware` runs the endpoint in a separate anyio task, so a ContextVar
set before `call_next` never reaches it.

`test_tenant_isolation.py` is verified by mutation — five of its seven cases fail
when the app is pointed at a superuser, so it detects the failure mode instead of
asserting that a policy exists.

### Fixed

- The WhatsApp webhook's error handler referenced `parsed.wa_message_id`, which
  does not exist on `ParsedMessage`. It only ran when the try block raised, so it
  had never fired — and when it did, it masked the real exception.

## [0.36.0] — 2026-07-31

### REcolorado / MLS Grid replication aligned with the official docs

With MLS Grid access granted, the adapter written against assumptions in `6b6bc1e`
was verified against the API v2 docs + Best Practices Guide. Confirmed correct:
`OriginatingSystemName=recolorado`, the 11 `StandardStatus` values, the unquoted
OData date literal, and the 15-minute cadence. Fixed:

- **`City` removed from `$filter`** — MLS Grid exposes a fixed set of searchable
  fields and `City` is not among them, so the request errored out. City narrowing
  is now client-side, while the replication cursor keeps tracking the greatest
  `ModificationTimestamp` *received* (per MLS Grid's rule for partial storage);
  tracking only stored records would re-pull the discarded window forever.
- **`$orderby` removed** — not a supported segment, and we send `$expand=Media`
  where the docs explicitly reject it. The feed already arrives ordered.
- **Request pacing** (`RESO_MIN_REQUEST_INTERVAL_SECONDS=0.5`) to respect the hard
  2 req/s ceiling; exceeding MLS Grid's limits suspends the token. `$top` raised to
  1000 (the cap when `$expand` is used) and clamped, cutting request count 5×.
- **Rentals were classified as sales** — the lease signal is in `PropertyType`
  (`Residential Lease`), not `PropertySubType`. Rent leads were being matched
  against for-sale listings and vice versa.
- **Millisecond precision** in the OData cursor literal; MLS Grid stamps to the
  millisecond and truncating re-scanned a full second every run.
- `Accept-Encoding: gzip,deflate` sent explicitly (required); dropped the
  always-null `ListingURL` mapping.

### Replication health is now visible

`GET /api/v1/properties/sync-status` returns the cursor, last run, counts and
`last_error` for the feed. With the background worker doing the backfill
unattended, a failure otherwise only surfaced in the logs.

> Displaying real REcolorado listings still requires local media copies, the
> `MlgCanUse` (IDX) gate, and stripping the `REC` prefix — tracked separately.

## [0.34.1] — 2026-06-05

### Version history now follows the selected language

- The version-history modal was always shown in Spanish, even with English selected.
  Every changelog entry in `lib/version.ts` is now bilingual (`{ en, es }`) and
  `VersionButton` renders `title`/`changes` in the active UI language.

## [0.34.0] — 2026-06-04

### Admin: change demo access to Member + per-user engagement stats

- **Change access level**: admins can switch a demo registration from view-only to
  **Member** (read+write) via a per-row dropdown in Settings. `PATCH /api/v1/team/accounts/{id}`
  updates `Account.role`; `login/account` then mints a member session.
- **Per-user stats** (Google/Apple **and** demo accounts): each Settings row has a 📊 toggle
  showing logins, total actions, active days, last seen, most-used sections (mini-bars),
  device/browser, and IP — to understand users and improve the system.
- **Lightweight tracking**: a middleware upserts one `UserActivity` row per session-email on
  each authenticated request to a tracked section; login endpoints bump login_count. The
  shared office password (no email) isn't tracked. Stats are admin-only.
- Backend: `user_activity` table (Alembic `013`), `services/activity.py`, the middleware,
  `GET /api/v1/team/activity`. IP + device only (no geolocation).

## [0.33.0] — 2026-06-04

### Admin: registered-users view (Google/Apple + view-only demo signups)

- **Settings** now shows a **"Demo registrations (view-only)"** panel listing everyone who
  self-registered via the public form — name, email, phone, company, location, registration
  date — for sales follow-up. Admins can delete a registration (e.g. test accounts).
- Google/Apple access is still managed in the **"Team & access (Google/Apple)"** panel (the
  allow-list). Both sit together in Settings, admin-only.
- Backend: `GET /api/v1/team/accounts` + `DELETE /api/v1/team/accounts/{id}` (admin-gated,
  on the existing `require_admin` team router). Reuses the `accounts` table — no migration.

## [0.32.1] — 2026-06-04

### Fix: the "Create account" (register) link did nothing

- The `AuthGuard` only exempted `/login`, so navigating to `/register` while
  unauthenticated (on the AUTH_ENABLED demo) bounced straight back to `/login` —
  the link appeared to do nothing. `/register` is now a public route in the guard,
  so the registration page opens. `components/ui/AuthGuard.tsx`.

## [0.32.0] — 2026-06-04

### Self-registration → read-only ("viewer") demo accounts

- **New `/register` page**: anyone can sign up with name, email, phone, company,
  address, state, country + password. Registration auto-signs them in.
- These are **read-only "viewer" accounts** — they can browse the whole dashboard
  but cannot mutate anything. Intended to showcase the system to prospective clients.
- **Read-only enforced server-side**: `require_auth` rejects any non-GET request
  from a viewer with 403 (single choke-point for the whole data API). Passwords are
  hashed with stdlib PBKDF2 (no new dep). New `accounts` table (Alembic `012`).
- **UI**: a "view-only" banner + the create/edit controls hide for viewers
  (Add lead, Composer reply, book/cancel visit, calendar Add event, lead quick
  actions). `/login` gains an email+password sign-in for these accounts alongside
  the office password and Google/Apple.
- Endpoints: `POST /api/v1/auth/register`, `POST /api/v1/auth/login/account`. New
  role `viewer` in the session token.

## [0.31.1] — 2026-06-03

### Calendar: clicking an appointment opens the lead

- Calendar items (in both the Agenda list and the Month grid) are now clickable —
  a visit or follow-up navigates straight to the lead's page (`/leads/{id}`).
  Lead-less manual events are not clickable. `components/calendar/CalendarView.tsx`.

## [0.31.0] — 2026-06-02

### New Calendar tab: agenda + month grid + manual events

- New **Calendar** nav tab aggregating, in the office timezone: all lead **visits**,
  **manual events**, and **pending system follow-ups** — one place to see everything
  the system schedules.
- Two views (toggle): **Agenda** (list grouped by day — Today/Tomorrow/date) and
  **Month** (month grid with each day's items).
- **Add event** creates a manual calendar entry (title, date/time, duration, notes)
  that doesn't need a lead. The naive wall-clock is localized to the office timezone.
- Backend: `Visit.lead_id` is now **nullable** + `Visit.title` (Alembic `011`).
  New `GET /api/v1/visits` (all, optional from/to), `POST /api/v1/visits` (manual
  event, `provider=manual`, no Cal.com round-trip), `GET /api/v1/visits/agenda`
  (visits + PENDING follow-ups unified). `VisitOut` gains `lead_id?`/`title`.

## [0.30.0] — 2026-06-02

### Office timezone: visits booked in local time (not UTC) + a Settings preference

- **Bug**: the voice agent treated a spoken "2 PM" as 2 PM **UTC**, so the visit
  landed at 8 AM Denver. Booking now interprets the spoken wall-clock time in the
  **office timezone** and stores it correctly (2 PM Denver → 20:00 UTC). `_parse_dt`
  localizes the wall-clock to the office tz; `book_visit` + manual `book_slot` load
  the office tz from settings; the assistant prompt now passes a tz-less local time.
- **New Settings preference — Timezone**: auto-detected from the browser on first
  load (one-time persist), changeable anytime. Drives how the agent interprets
  spoken times and how all visits are displayed.
- Visits now render in the office timezone **with the tz abbreviation** (e.g.
  "2:00 PM MDT"), consistent regardless of the viewer's location.
- `AgentSettings.timezone` (Alembic `010`, default UTC); `tzdata` added to
  requirements (python-slim has no system zoneinfo). `GET/PUT /settings` validate
  the IANA name.

## [0.29.1] — 2026-06-02

### Friendly "lead not found" state (no more raw red API error)

- Opening a lead that no longer exists (e.g. an old link to a lead that was merged
  or removed) showed a raw red `API 404: Lead not found` box. It now renders a clean
  "Lead not found" empty state — with a hint that it may have been merged/removed and
  a **Back to leads** link. Real (non-404) errors still show the error box.
- `components/leads/LeadDetail.tsx` distinguishes 404 from other errors; i18n
  `lead.notFoundHint` (EN+ES).

## [0.29.0] — 2026-06-02

### Inbox: "new + pending" badge count + quick-access dropdown menu

- The nav **Inbox badge** now counts **`needs_attention`** = awaiting our reply **OR**
  a fresh (<24h) untriaged conversation (e.g. a just-finished voice call where the
  agent spoke last). So a new call shows up immediately, without old leads inflating
  the number.
- Clicking the Inbox badge opens a **dropdown**: a **"Go to inbox"** header (general
  section) and below it direct links to each new/pending communication (channel icon
  🗣️/✉️/💬 + name + preview) that jump straight to `/leads/{id}`.
- **Opening a lead** marks it reviewed → clears it from the badge, *unless* it's still
  awaiting our reply (that clears on reply or explicit "handled").
- Backend: `services/inbox.py` computes `needs_attention` (`NEW_ACTIVITY_WINDOW_HOURS=24`);
  `GET /inbox` gains a `filter=attention` + `attention_count`; `GET /inbox/count` gains
  `attention`. `pending` is unchanged for back-compat.

## [0.28.1] — 2026-06-02

### Fix voice: a call lands on ONE lead (transcript + visit + extracted fields)

- **Split-lead bug**: a single call produced two leads — the **visit** went to the
  number the caller *dictated* (`book_visit` arg) while the **transcript** went to the
  real **caller id** (end-of-call report). Fix: `book_visit` now keys the lead on the
  **caller id** (same identifier the end-of-call ingest uses) and keeps the dictated
  number as a callback note → visit + transcript land on the same lead.
- **Structured-data bug**: VAPI returned `structuredData` in a **nested** auto-shape
  (`customer_info` / `property_inquiry`) that wasn't mapped → the lead had no
  intent/zone/budget. Fix: `_flatten_voice_structured` normalizes both the flat and
  nested shapes; `scripts/setup_vapi.sh` now sets an **explicit** `structuredDataPlan.schema`
  so future calls return a deterministic flat shape.

## [0.28.0] — 2026-06-02

### Phase 13 · Voice agent (VAPI) — calls that qualify leads and book visits

- **New VOICE channel.** The agent answers calls via VAPI (female English 11labs
  voice + Claude Sonnet 4.5 as the realtime brain). It qualifies the caller
  (buy/rent/valuation, zone, budget, timeline) and can **book a visit during the
  call** through a tool-call into the Cal.com booking service (Phase 5).
- **End-of-call ingest.** When the call ends, VAPI POSTs an `end-of-call-report`
  to `POST /api/v1/webhooks/voice`; we ingest the full transcript into the lead's
  timeline as `channel="voice"` (turns as Messages), apply the extracted fields,
  and rescore — same lead pipeline as SMS/email. No LLM call on ingest (the
  conversation already happened live). Idempotent per `call_id`.
- `services/voice.py`: `verify_vapi_secret` (shared `x-vapi-secret`),
  `parse_end_of_call_report`, and `handle_tool_call` (`check_availability` /
  `book_visit`). `conversation.py::ingest_voice_call` upserts the lead and stores
  the transcript. Voice stays OUT of `SENDABLE_CHANNELS` (no outbound text).
- `VOICE_SIMULATED=true` by default (dev + the public demo need no VAPI account;
  the webhook accepts unsigned requests). Outbound calling (the agent calling
  leads) is deferred to a future phase. Setup: `docs/setup-vapi.md`.
- Tests: `test_voice_service.py` (secret/parse/tool-calls) +
  `test_voice_webhook_e2e.py` (end-of-call → lead+conversation+messages+score,
  idempotency, tool-call book_visit → Visit).

## [0.27.1] — 2026-06-01

### More robust email threading: full References chain

- The agent's reply now sets the `References` header to the **full chain** (thread
  root … the lead's message), not just `In-Reply-To` to the parent — so Gmail/
  Outlook reliably nest the reply inside the conversation instead of starting a new
  thread.
- `services/email.py::send_email` takes a `references` arg; `conversation.py` builds
  the chain from `thread_id` (root) + `external_id` (inbound message) and passes it.

## [0.27.0] — 2026-06-01

### Inbound email: fetch real body + Message-ID (Received Emails API) → correct threading

- **Root cause of "replies as a new email instead of threading"**: Resend's
  `email.received` webhook is **metadata-only** (no body/headers), so inbound
  messages were stored with empty content and without the real RFC822 Message-ID
  — so the agent's reply couldn't be threaded.
- **Fix**: the webhook handler now calls `GET /emails/inbound/{id}` (Received
  Emails API) to fetch the **full** email — `text`, RFC822 `message_id`, and
  `references`/`in_reply_to` — and passes that to the orchestrator. The agent now
  reads the real message and its reply carries correct `In-Reply-To`/`References`
  → Gmail threads it into the conversation.
- `services/email.py`: new `fetch_inbound_email(id)` + `_strip_quoted_reply()`
  (drops quoted "On … wrote:" / ">" history so the agent sees only the new
  message). The SIMULATED path (tests) skips the fetch (body already present).
- Note: external delivery (Gmail→Resend) was working all along — the emails were
  in the Received Emails API; we just weren't pulling their content into the backend.

## [0.26.1] — 2026-06-01

### Email self-loop guard: the agent never replies to itself

- **Security fix**: an inbound email whose sender is **our own sending address**
  (`noreply@<domain>`) is now ignored. Without it, a reply/bounce addressed back
  to `noreply@` re-entered via the inbound webhook and the agent answered itself
  in an infinite loop (burning LLM calls + sending emails). Found during inbound
  testing.
- `services/conversation.py`: guard at the top of `handle_inbound_message` — if
  `channel=email` and the sender equals the `RESEND_FROM` address, it returns
  `ignored_self_loop` without creating a lead or replying. +1 test.

## [0.26.0] — 2026-06-01

### Agent language: English by default, mirroring the lead's language (or the one they ask for)

- Outbound agent communications now default to **English**. If the lead writes in
  another supported language (es/en) the agent mirrors it; if the lead explicitly
  asks for another language, the agent switches to it.
- `services/i18n.py`: `DEFAULT_LANGUAGE` changed `es → en` (used when the language
  can't be detected / the text is ambiguous). The steering line now allows an
  explicit override ("UNLESS the client asks for another language").
- `services/conversation.py`: the default supported-language order is now
  `["en", "es"]` (reply + suggestions), so an unsupported detected language falls
  back to English. Previously the default was Spanish.
- i18n tests +3 (English default, English-first mirroring, explicit-request override).

## [0.25.0] — 2026-06-01

### Local Gemma (Google) LLM fallback via Ollama — the agent replies even when paid quotas are exhausted

- **Root cause**: the agent stopped replying to leads because **both** paid LLM
  providers ran out of quota (Kimi: "usage limit for this billing cycle";
  MiniMax: "usage limit exceeded"). Not an email or code bug.
- **Fix**: added a third LLM provider — **Gemma** (Google's open model) running
  **locally on Ollama** on the ROG — as a free final fallback. Order is
  Kimi → MiniMax → local Gemma. Paid providers still go first (quality); when
  both fail, local Gemma guarantees the lead gets an answer at no cost.
- `services/llm.py`: new `ollama` provider speaking Ollama's native `/api/chat`
  (with `format=json` for the classifier), separate from the Anthropic protocol
  used by Kimi/MiniMax. Gated by `OLLAMA_ENABLED`. +1 test.
- Config: `OLLAMA_ENABLED` / `OLLAMA_BASE_URL` / `OLLAMA_MODEL` /
  `OLLAMA_TIMEOUT_SECONDS` in config.py + docker-compose. The ROG demo uses
  `gemma3:4b` (fits the RTX 3070 8GB).

## [0.24.1] — 2026-05-31

### Fix: Add Lead budget accepts "600k"/"1.2M" + readable validation errors

- **Bug**: typing the budget as `600k` / `800k` in Add Lead sent the raw string to
  the backend → `422 Input should be a valid decimal`, and the error was dumped
  as raw JSON in the modal.
- **Fix**: the budget is now normalized client-side — accepts `600k`, `1.2M`,
  `600,000`, `$850000` and converts to a number before sending (k=×1,000,
  M=×1,000,000). If a field is non-numeric, a clear inline message is shown
  instead of sending garbage.
- **Fix**: `errorDetail` (lib/api.ts) now formats FastAPI validation errors
  (when `detail` is an array) as readable `field: message` text instead of
  dumping raw JSON (which could also crash React if rendered as an object).

## [0.24.0] — 2026-05-31

### Power layer on Properties (search + type chips + sort) and Analytics (weekly trend)

Continues the Claude Design desktop pass — the same "intuitive yet powerful"
layer, now on Properties and Analytics. Frontend-only; no backend changes.

- **Properties → CRM-style explorer**: live search (zone / address / title /
  type) with a `/` shortcut; filter chips by property type (derived from the
  loaded listings); a max-price filter; a toggleable Newest ↔ Price sort; an
  "N of M active" counter; and an empty state with clear-filters. The Sync MLS
  button stays.
- **Analytics → real weekly trend**: ▲/▼ deltas computed from the existing
  `leads_per_day` series — a new "New this week" stat card (sum of the last 7
  days) with a % delta vs. the previous 7 days, and the per-day chart now
  highlights the current week (bright bars) vs. the prior week (dimmed). No
  invented metrics — a trend only shows where there is real time-series data.
- Full EN + ES i18n. Everything stays responsive; mobile and the rest of the
  dashboard are untouched.

## [0.23.0] — 2026-05-29

### More powerful desktop: CRM-style Leads + Lead detail with quick actions & "Why this score"

Implements the desktop design handed off from Claude Design — make the realtor
feel the system is intuitive yet powerful. (Mobile shipped in v0.22.0; this is
the desktop layer.) Everything stays responsive; the mobile experience is intact.

- **Leads is now a CRM-style explorer** (`LeadsExplorer`, replacing
  `FilterBar` + `LeadsTable`): live search (name / zone / contact / intent /
  type) with a `/` keyboard shortcut; smart filter chips (All · 🔥 Hot ·
  Pending reply · New · Qualified · Visiting · Won); a toggleable Priority ↔
  Recent sort (server-side) with a live "N of M" counter; richer rows (red→amber
  accent bar on hot leads, amber "waiting for reply" dot, hover chevron); and an
  empty state with a clear-filters action.
- **Backend**: `GET /leads` now returns `needs_response` per lead (last message
  inbound = waiting on us), via a grouped query scoped to the page (no N+1, same
  pattern as the inbox). Powers the "Pending reply" chip and the row dot. +1 test.
- **Lead detail quick-action bar**: Reply (focuses the composer) · Call (`tel:`
  for phone leads) · Book visit (scrolls to the visits section) · Mark won
  (`PATCH status=won`). Plus a **"Why this score"** card that visualizes the real
  `score_breakdown` (Intent / Budget / Engagement / Urgency / Zone / Type /
  Recency / Visit) with gradient bars.
- **Global polish**: accessible `:focus-visible` ring + a dark scrollbar that
  matches the noir console.
- Full EN + ES i18n for the new strings.

## [0.22.1] — 2026-05-29

### Fix: "Sign in with Google" works on mobile (popup → redirect)

On a phone, tapping "Sign in with Google" opened a new tab to
`accounts.google.com/gsi/transform` that stayed **blank**. Mobile browsers open
the GIS popup as a separate tab, so the credential never returns to the original
tab. (Desktop worked; the Google Console config was correct; v0.22.0 did not
cause it — it surfaced on first mobile use.)

- The button now uses `ux_mode="redirect"` + `login_uri` → Google does a
  full-page navigation (no popup) and POSTs the ID token to the backend. Works
  identically on mobile and desktop.
- New `POST /api/v1/auth/login/google/callback`: verifies Google's
  double-submit CSRF token (`g_csrf_token` body == cookie), validates the ID
  token + allow-list (reusing the existing helpers), sets the session cookie,
  and 303-redirects into `/leads`. Failures bounce to
  `/login?error=google_failed|google_denied` (the login page shows the notice).
  +4 backend tests.
- **Requires one Google Cloud Console change**: add
  `https://inmo-demo.ekoaiautomation.com/api/v1/auth/login/google/callback` to
  the OAuth client's **Authorized redirect URIs** (see
  `docs/setup-google-signin.md`). Password login is unchanged. The legacy JSON
  popup endpoint `POST /api/v1/auth/login/google` is kept for back-compat.

## [0.22.0] — 2026-05-29

### Native-app mobile dashboard (bottom tab bar + slim top bar + notch support)

Mobile visitors to `inmo-demo.ekoaiautomation.com` now get a genuinely usable,
native-app-feeling dashboard. Desktop is unchanged.

- **Fixed bottom tab bar** (phones only, hidden ≥ `md`): Discovery · Leads ·
  Inbox · Properties · Stats. The active tab is highlighted in violet based on
  the current route; Inbox shows an amber dot when there are pending
  conversations. This is the primary navigation on mobile.
- **Slim top bar on mobile**: brand + language + sign-out (plus a Settings gear
  for admins, since Settings isn't in the tab bar). The full desktop link row is
  hidden below `md`.
- **Notch / safe-area support**: `viewport-fit=cover` + dark `theme-color` +
  apple-web-app metadata. The tab bar honors `env(safe-area-inset-bottom)`, and
  page content reserves bottom clearance via `body:has(.eko-tabbar)` so login /
  about (which have no tab bar) keep their full-height layout.
- **Touch-friendly composer on mobile**: the channel selector (SMS / Email /
  Voice) spans full width with larger tap targets; the "Suggest replies" and
  "Send" buttons are roomier for the thumb. Desktop layout is untouched.
- Single-column stacking was already handled per-page by Tailwind responsive
  classes; this release adds the native mobile chrome that was missing.

Implements the mobile design handed off from Claude Design (claude.ai/design).

## [0.21.2] — 2026-05-28

### Inbox handled-state moved to a real column (removes the Lead.meta race)

- The inbox "handled" state moved from `Lead.meta["inbox"]["handled_at"]` (JSON
  blob) to a dedicated `leads.inbox_handled_at` column (Alembic `009`, backfilled
  from the existing JSON). Previously, marking handled reassigned the whole `meta`
  dict, so it could clobber (or be clobbered by) a concurrent writer to `meta`
  (e.g. discovery enrichment writing `meta.enrichment`). They're now separate
  columns and can't interfere.
- `set_handled()` is now a plain column assignment (no ISO parse, no dict
  reassign); removed the silent parse-swallow that could leave a lead "pending"
  forever on a corrupt value.
- **Regression test +1**: two overlapping sessions on the same lead (one writes
  `meta.enrichment`, the other marks handled) both survive (the old approach lost
  one on the last commit).

## [0.21.1] — 2026-05-28

### Code-review fixes for the inbox

- **Past visits no longer shown as booked**: `_next_visit_per_lead` now filters
  `scheduled_at >= now`, so a visit still in scheduled/confirmed status only
  because it was never advanced to completed isn't counted as booked, and
  `next_visit_at` is the next *future* visit (was: earliest-ever, possibly past).
- **Channel/identifier guard**: the channel picker allowed choosing Email for a
  phone-only lead (or SMS for an email lead), which dispatched to an invalid
  recipient and persisted the message as FAILED. `send_human_message` now rejects
  with `channel_identifier_mismatch` before creating an undeliverable
  conversation; the composer surfaces a clear message.
- **Channel-scoped counts**: with `?channel=X` the pending/booked counts were
  computed before the channel filter, so the chip badges didn't match the rows.
  Counts are now computed over the channel-filtered set.
- **Tests +4**: past visit not booked (+ next_visit_at is the future one),
  mismatched channel rejected without creating a conversation, create-when-missing
  uses a compatible channel (whatsapp→sms), counts scoped by channel.

## [0.21.0] — 2026-05-28

### Communications inbox — leads buzón with badges, filters, priority

New **Inbox** tab in the Nav (with a pending counter): a mailbox-style view of
leads with open conversations. Each lead shows its priority (🔥/🟡/⚪), a
**pending-channel badge** (✉️ Email / 💬 SMS / 🗣️ Voice) when it's waiting for our
reply, and a 📅 **Visit** badge with date if a visit is booked; leads with nothing
pending show **✅ Up to date**.

- **Filters**: Pending (default) / With visit / All. **Auto-sorted by priority**
  (score desc; within a score, the longest-waiting first). "Pending" = the lead's
  last message is inbound and we haven't replied/handled it since.
- **Mark handled** removes a lead from pending (stored in `Lead.meta` — no
  migration); it re-arms only when a new inbound arrives. Replying from the
  conversation also clears it (last message becomes outbound). "Reply" opens the
  lead's unified conversation.
- **Backend**: `services/inbox.py` (derived state via grouped queries — no N+1:
  last message per lead, channels per lead, next active visit) + `api/v1/inbox.py`
  (`GET /api/v1/inbox?filter=pending|booked|all`, `GET /inbox/count` for the nav
  badge, `POST`/`DELETE /inbox/{id}/handled`). Behind the same `require_auth` gate
  as the rest of the data API.
- **Tests +5**: pending reflects last inbound by channel; handled suppresses then a
  new inbound re-arms; `filter=booked` only with-visit ordered by date; priority
  sort + coherent count; mark-handled idempotent + isolated + 404.

## [0.20.0] — 2026-05-28

### Unified multichannel lead thread + channel picker + real email (plumbing)

A lead's conversation is now a **single timeline merging all channels** (SMS +
email + WhatsApp), time-ordered, each bubble showing its channel icon; the header
lists the active channels. Previously only the most-recently-active channel showed.

- **New endpoint** `GET /api/v1/conversations/{lead_id}/timeline` — merges messages
  across all of the lead's conversations (each tagged with its channel); returns
  `channels[]`, `primary_channel`, and per-channel summaries; 200 with empty arrays
  when the lead has no conversation yet. `MessageOut` now includes `channel`.
- **Channel picker** in the composer (SMS / Email active; Voice disabled "coming
  soon", Phase 13). Sending on a channel the lead hasn't used creates that
  conversation. `send_human_message(channel=…)` (auto-picks when omitted —
  backward compatible) rejects voice; `HumanMessageIn.channel` is
  `Literal["sms","email","whatsapp"] | None` (voice → 422).
- **Fix**: sent messages now appear instantly (client-side timeline refetch via an
  `onSent` callback) instead of relying on `router.refresh()`, which didn't re-run
  the client component effect — the outbound didn't show until a full reload.
- **Real email (plumbing)**: `docker-compose.yml` now passes
  `EMAIL_SIMULATED` / `RESEND_API_KEY` / `RESEND_FROM` / `RESEND_WEBHOOK_SECRET`
  to the backend (was missing); `RESEND_FROM` default moved to a **dedicated
  subdomain** (`realtors.ekoaiautomation.com`) — never mixed with Eko AI Main's
  `biz.ekoaiautomation.com`. New `docs/setup-email.md` (subdomain + Cloudflare DNS,
  isolated from the sales platform).
- **Tests +8**: timeline (2-channel merge ordering, id tiebreak, empty 200) +
  channel selection (reuse existing conversation, create when missing, voice 422 +
  service-level `unsupported_channel`, auto-pick when channel omitted).

## [0.19.0] — 2026-05-27

### Sign in with Apple

Adds a **"Sign in with Apple"** button on `/login`, below Google under the same
"or" divider. Coexists with the password and Google flows — none replaces the
others. It reuses the **same office allow-list as Google** (the list is keyed on
the email, not the provider), so an already-allowed email signs in via Apple with
the same role.

- **Web popup flow** (Sign in with Apple JS, `usePopup: true`): Apple authenticates
  in a popup and returns the `id_token` in-page; the frontend POSTs it to
  `POST /api/v1/auth/login/apple`.
- **Backend verification**: `verify_apple_id_token` validates the identity token's
  **RS256** signature against Apple's public keys (`appleid.apple.com/auth/keys`),
  plus `iss == https://appleid.apple.com`, `aud == APPLE_CLIENT_ID` (the Services
  ID), expiry and `email_verified`. Role resolved via the shared
  `resolve_email_access`. No client secret / `.p8` key needed — only the public
  Services ID. Apple Private Relay emails (`@privaterelay.appleid.com`) log in only
  if explicitly allow-listed.
- **Config**: `APPLE_CLIENT_ID` (backend) + `NEXT_PUBLIC_APPLE_CLIENT_ID` +
  `NEXT_PUBLIC_APPLE_REDIRECT_URI` (frontend, inlined at build), wired through
  `docker-compose.yml` + `frontend/Dockerfile` like Google. `GET /api/v1/auth/me`
  now reports `apple_signin_enabled`. New dependency `pyjwt[crypto]`.
- New component `frontend/components/ui/AppleSignInButton.tsx`; `docs/setup-apple-signin.md`.
- **Tests +4**: `verify_apple_id_token` (happy path with mocked JWKS + decode;
  rejects not-configured + unverified email), `/me` reports the flag, and the Apple
  login flows (pinned admin + DB member + denied) reusing the Google allow-list.

## [0.18.0] — 2026-05-27

### Version button + changelog viewer in the dashboard

Adds a version pill (`v0.18.0`) in the top-right of the Nav (next to the language
switcher). Clicking it opens a modal listing the full version history (version,
date, title, bullet changes) read from `lib/version.ts` — mirroring Eko AI Main.

- Modal closes on ESC, click-outside or the Close button; locks body scroll while
  open; rendered via a portal. Dashboard violet/noir palette, EN/ES i18n.
- New component `frontend/components/ui/VersionButton.tsx`, mounted in
  `components/ui/Nav.tsx`.

## [0.17.0] — 2026-05-27

### Add Lead — manual lead creation (demo + operational) with AI kickoff

Adds an **Add Lead** button + modal on `/leads` to create a lead by hand. One
flow, two uses: (1) the realtor poses as a client to experience the agent
live, and (2) the realtor enters a real referral/contact into their CRM. Either
way the lead enters the **same pipeline** as auto-captured ones — scoring, intent
classification, property matching and follow-ups.

- **First-message kickoff**: an optional "first message from the client" is
  injected as an INBOUND message and triggers the full AI turn (classify → reply
  → send through the chosen channel) via the same path a real webhook takes. On
  save the dashboard lands directly on the lead's conversation with the AI reply
  already generated.
- **Channels**: SMS (default) and Email work today; Voice shows as disabled
  ("coming soon", Phase 13) and WhatsApp is omitted for now. The backend only
  accepts `sms`/`email` for the kickoff so it can't create an undeliverable
  conversation.
- **Backend**: `POST /api/v1/leads` (`LeadCreate`, `extra="forbid"`) with dedupe
  by identifier (409 on conflict), marks `meta.source="manual"` (NOT a demo flag
  → first-class lead, not wiped by `seed_demo --reset`) and rescores on create.
  Reuses `handle_inbound_message` for the first turn; sits behind the same
  `require_auth` as the rest of the data API.
- **Frontend**: `AddLeadButton` modal (dashboard violet/noir palette),
  `leadsApi.create` + `LeadCreate` interface, EN/ES i18n.
- **Tests +5**: create without message (source=manual + score + no conversation),
  create with first message (mocked LLM → conversation + inbound/outbound),
  duplicate 409, missing phone 422, unknown field 422.

## [0.16.2] — 2026-05-27

### Fix — Google login 401'd (missing `requests` transport dependency)

The Google button rendered but selecting an account failed with "Google sign-in
failed". `google-auth`'s `verify_oauth2_token` uses `google.auth.transport.requests`
to fetch Google's public keys, and `requests` is an **optional** dependency of
`google-auth` — it wasn't in `requirements.txt`, so verification raised
`requests library is not installed` → 401. (Password login was never affected.)

- Added `requests==2.32.3` to `backend/requirements.txt`.
- Regression test: `verify_google_id_token` on a malformed token must fail with
  `invalid_id_token`, not `google_auth_library_missing` — so an absent transport
  dep is caught in CI (the existing tests mocked verification and missed it).

## [0.16.1] — 2026-05-27

### Fix — wire the Google Sign In env vars into the containers

v0.16.0 shipped the Google Sign In code but `docker-compose.yml` didn't pass the
`GOOGLE_*` vars to the backend, so `GOOGLE_ADMIN_EMAILS` never reached the
container and the bootstrap admin wasn't seeded into `allowed_users`.

- Backend `environment:` now passes `GOOGLE_CLIENT_ID`, `GOOGLE_ADMIN_EMAILS`,
  `GOOGLE_ALLOWED_EMAILS`, `GOOGLE_ALLOWED_DOMAIN`.
- Frontend gets `NEXT_PUBLIC_GOOGLE_CLIENT_ID` as a **build arg** (Next.js inlines
  `NEXT_PUBLIC_*` at build time — declared in the Dockerfile, not runtime env).

## [0.16.0] — 2026-05-27

### Google Sign In (GIS) + admin-managed team access

Adds "Sign in with Google" on `/login` (coexists with the password) **and**
admin-managed access control. The allow-list moves out of env vars into the
database so an admin edits it live from a restored, admin-only **Settings** tab.

#### Auth model

- The session token now carries **identity + role** (`admin` | `member`), still
  an HMAC-signed `eko_auth` cookie (no new dependency, no JWT lib).
- **Password login → admin** (master key; lockout-proof fallback). **Google login**
  takes its role from the access list.
- **`POST /api/v1/auth/login/google`** verifies the Google ID token (signature +
  `aud == GOOGLE_CLIENT_ID` + `email_verified`) via `google-auth`, resolves the
  email against the access list, and mints the role-bearing cookie. Not on the
  list → `401 email_not_in_allow_list` (safe default deny).
- **`GET /api/v1/auth/me`** now returns `role` + `google_signin_enabled`.

#### Team / access (admin-only)

- New `allowed_users` table (email, role, added_by) — Alembic `008`.
- **`/api/v1/team`** CRUD (`require_admin`): list / add / change-role / remove.
  Guards: cannot demote or remove an env-pinned admin; cannot remove the **last**
  admin.
- **`GOOGLE_ADMIN_EMAILS`** (env) pins bootstrap admin(s) — always admin, seeded
  into the table on startup, immutable from the UI.
- The **entire Settings page is admin-only** now (`/api/v1/settings` +
  `/api/v1/team` under `require_admin`; hidden + 403 for members).

#### Frontend

- **`/login`** shows the GIS "Sign in with Google" button (via `@react-oauth/google`)
  when configured; coexists with the password.
- **Settings** restored to the nav (gear), shown only to admins. New **Team /
  Access** panel: add Gmail addresses, set role, promote/remove; env-pinned admins
  shown as immutable "owner".
- `lib/api.ts` `teamApi` + `MeResult.role`; i18n `settings.team.*` (EN + ES).

#### Config & docs

- `.env.example`: `GOOGLE_CLIENT_ID`, `GOOGLE_ADMIN_EMAILS`, `GOOGLE_ALLOWED_EMAILS`,
  `GOOGLE_ALLOWED_DOMAIN`, `NEXT_PUBLIC_GOOGLE_CLIENT_ID`.
- `docs/setup-google-signin.md` updated for the DB-managed team + bootstrap admin.

## [0.15.2] — 2026-05-27

### Nav reorder — Discovery · Leads · Properties · Analytics · API · EN

- Reordered the top nav to **Discovery, Leads, Properties, Analytics, API, EN**
  (language switcher) — Discovery leads (the prospecting flow starts there).
- **Settings** was removed from the top bar to match the requested menu; the page
  is still reachable at `/settings`.

## [0.15.1] — 2026-05-27

### Discovery — SIMULATED fallback per category with no real provider

- In real mode (`DISCOVERY_SIMULATED=false`, how the ROG demo runs) only
  `investor_llc` returned data (Colorado SOS, free); the seller categories +
  `renter` came back **empty** because they have no free real source (ATTOM is
  paid, FSBO needs a licensed feed) — so most of Discovery looked broken.
- **Fix**: when a category has no configured real provider (or it returns
  nothing), Discovery falls back to that category's curated SIMULATED leads, so
  all 7 categories stay demoable. Real data (Colorado SOS now, ATTOM once keyed)
  takes precedence when present.
- Test: in real mode, `fsbo` with no provider still returns leads.

## [0.15.0] — 2026-05-27

### Discovery v2 — search reoriented to real-estate leads (not businesses)

Discovery now finds **people likely to buy / rent / sell** real estate, not
generic businesses — the whole point of a realtor product. Backed by research
(see [`docs/discovery-realestate-research.md`](docs/discovery-realestate-research.md)).

#### Lead categories (how agents actually prospect)
- **Sellers**: `fsbo` (For Sale By Owner), `expired` (expired listings),
  `absentee` (out-of-state owners), `preforeclosure` (distressed),
  `high_equity` (long-tenure / likely-to-sell).
- **Buyers**: `investor_llc` (real-estate investor LLCs), `renter`
  (renters / relocators).

#### What changed
- Each discovered lead carries **motivation** ("listing expired 2 weeks ago",
  "notice of default recorded"), **timeline** (immediate / 3-6mo / exploring),
  **property type** and **estimated value**. Enrichment uses these to classify
  `intent` (seller → `valuation`, buyer → `buy`/`rent`) and to weight the score
  by motivation + urgency.
- **SIMULATED-first**: ~17 curated realistic Denver-metro leads across the
  categories — $0, no keys. Real per category: `investor_llc` via **Colorado SOS
  (free)**; `absentee`/`preforeclosure`/`high_equity` via **ATTOM**
  (`ATTOM_API_KEY`, key-gated); `fsbo`/`expired`/`renter` need a licensed feed
  (stay SIMULATED).
- API: `POST /discovery/search` now takes **`category`** (+ optional `query`
  refine) instead of `sources`. `BusinessOut` / `Lead.meta` carry
  motivation/timeline/property_type/est_value.
- Frontend: **lead-category preset chips** (Sellers / Buyers) replace the source
  toggles; results show motivation + timeline + type + value; a **DNC/TCPA
  compliance note** is shown (leads are prospects, not consented contacts). i18n
  EN/ES.
- Tests updated to category-based search.

## [0.14.4] — 2026-05-27

### Fix — surface the real API error (no more "body stream already read")

- The API client (`lib/api.ts`) read an error response body twice (`res.json()`
  then `res.text()` in the `catch`), which threw *"Failed to execute 'text' on
  'Response': body stream already read"* and **masked the real error** — a backend
  500 showed up as that confusing message instead.
- Fix: an `errorDetail()` helper reads the body **once** as text, then tries
  `JSON.parse` to pull out `detail`. Applied to `api()` and `discoveryApi.upload()`.
- Context: this surfaced when the backend returned 500 because the ROG disk was
  100% full and Postgres was stuck in recovery (crash-loop on "No space left on
  device"). Freed ~93 GB of Docker build cache and the DB recovered; this fix
  ensures the *real* error shows next time.

## [0.14.3] — 2026-05-27

### Discovery — server-side enrichment (no longer depends on the browser)

Leads passed through the flow but stayed unenriched. **Root cause**: enrichment
only fired from the **frontend** loop over **newly created** leads — so leads
imported before classification (v0.14.2), skipped by dedupe on re-import, or left
when the user closed the tab, never got enriched (`score 0`, no intent).

- **Fix**: a server-side enrichment worker. `enrich_pending_leads()` finds
  discovery leads still unclassified (`score == 0`) and enriches them; it runs as
  an in-process loop (`ENRICHMENT_ENABLED`, every 120s, mirroring the follow-ups
  worker) plus a manual `POST /api/v1/discovery/enrich-pending`. Enrichment no
  longer depends on the browser — every discovery lead ends up classified.
- **Retry cap**: `enrich_lead` tracks `meta.enrichment.attempts`; the sweep gives
  up on a lead after 3 failures so it won't retry forever.
- **Backfill**: on deploy, the worker (or the manual endpoint) classifies the
  older leads that were sitting at `score 0` / no intent.
- The frontend per-lead loop stays for immediate progress feedback; the worker is
  the safety net. Tests +1 (sweep only touches unclassified discovery leads,
  respects the cap, leaves conversation leads alone).

## [0.14.2] — 2026-05-26

### Discovery — imported leads are now classified (intent + 🔥 score) like the rest

Imported discovery leads showed up bare in `/leads` (status `new`, no intent,
score `0` ⚪) next to worked leads with 🔥 / qualified / buy badges. Enrichment now
**also classifies and scores** the lead so it carries the same `IntentBadge` +
`ScoreBadge`.

- The enrichment LLM now also returns **`intent`** (`buy` / `rent` / `valuation` /
  `other` — best-fit if the contact could be a client, else `other`) and
  **`relevance`** (0-10). `enrich_lead` sets `lead.intent` and computes
  `lead.score` + `score_breakdown` via a prospect-lead scoring (no conversation
  to score): `partner_type` (referral_partner 35 / prospect 32 / vendor 18 /
  competitor 6 / other 12) + `relevance×2` + real contact (+25) + website (+10),
  mapped to `hot ≥67 / warm ≥34 / cold` with the same thresholds as `scoring.py`.
- A referral-partner mortgage broker with contact + high relevance → 🔥 hot; a
  competitor with no contact → ⚪ cold. The leads list ranks them by score
  alongside conversation leads.
- Status stays `new` (honest — freshly sourced, unworked). If enrichment fails the
  lead is still saved, just unclassified.
- Tests +3: `_coerce` of intent/relevance, `discovery_score` tiers, and the happy
  path now asserts `lead.intent`, `lead.score > 0`, and
  `score_breakdown.source == "discovery_enrichment"`.

## [0.14.1] — 2026-05-26

### Hotfix — widen `leads.phone` 32 → 254 (discovery import was 500-ing)

- Importing a discovery lead with a long identifier (a LinkedIn URL, or the
  synthetic `discovery:<source>:<slug>:<city>` key) raised HTTP 500
  `StringDataRightTruncationError`. **Root cause**: `leads.phone` was still
  `VARCHAR(32)` in the database even though the model has declared `String(254)`
  since Phase 3 — that migration renamed columns but never actually altered
  `leads.phone` (emails under 32 chars worked by luck).
- **Migration `007_phase12_widen_phone`**: `ALTER leads.phone TYPE VARCHAR(254)`
  to align the DB with the model. Safe widening (no data loss, keeps the unique
  index).
- Without this, the v0.14.0 fix (importing contact-less leads) failed in
  production for most Colorado SOS / LinkedIn results.

## [0.14.0] — 2026-05-26

### Discovery fix — imported leads now save + LLM enrichment with a progress bar

Follow-up to Phase 12 after testing surfaced that "Import selected" appeared to do
nothing.

#### Critical fix: imports were silently dropped

- **Root cause**: `import_business_leads` used `phone | email` as the unique
  identifier, but most sources (Colorado SOS, LinkedIn) carry **neither** → every
  such lead was skipped and never reached `/leads`. The `phone` column is
  `NOT NULL UNIQUE`, so a contact-less lead couldn't even be created.
- **Fix**: identifier now falls back **phone → email → website → synthetic**
  (`discovery:<source>:<slug>:<city>`). Every named business imports, and
  re-imports **dedupe** on that stable key instead of duplicating. Import also
  returns the created `lead_ids`.

#### New: lead enrichment + visible progress

- **`services/enrichment.py`** + **`POST /api/v1/discovery/enrich/{lead_id}`**:
  per lead, the LLM (`json_mode`) infers a normalized **business_type**, a
  **partner_type** (`referral_partner` / `vendor` / `prospect` / `competitor` /
  `other`), a one-line **summary**, an **outreach_angle**, and **tags** — stored
  in `meta.enrichment`. Flags `contact_missing` when there's no real phone/email.
  Graceful (mirrors `classifier.py`): LLM down or bad JSON → `status="failed"`,
  never raises, never loses the lead.
- **Progress bar**: after import, the frontend enriches lead-by-lead with a real
  **X/N progress bar**, then shows a summary + a **"View in Leads"** link.
- `/leads` table renders contact-less discovery leads cleanly (synthetic id → `—`
  with a search glyph; `linkedin.com/in/…` URLs with a globe glyph).

#### Tests

- **+9**: `lead_identifier` fallback + deterministic synthetic key; import with no
  contact **now creates + dedupes + returns `lead_ids`**; `_coerce`
  (invalid `partner_type` → `other`, tag string → list capped at 4); `enrich_lead`
  happy path (persists `meta`, `contact_missing`) + graceful on LLM failure + bad JSON.

## [0.13.0] — 2026-05-26

### Phase 12 — Discovery: lead search (4 sources) + import from any file

Adds proactive lead sourcing — until now leads were inbound-only (WhatsApp /
email / SMS). A realtor can now go find new business leads, or bulk-import an
existing contact database in any file format.

#### Search (4 sources, preview-and-select)

- New **Discovery** tab (mirrors the Eko AI sales platform): search **Google
  Maps, Yelp, LinkedIn, Colorado SOS** for businesses, see a checklist preview,
  pick which to import.
- **`services/discovery.py`** — ported + adapted from the sales platform's
  discovery agent (Paperclip dropped). SIMULATED-first like `listings.py`:
  `DISCOVERY_SIMULATED=true` (default) serves a curated set of plausible CO
  businesses with **zero keys**. Real adapters per source, each degrading to
  `[]` without its key: **Colorado SOS** (public Socrata API — **free, no key**),
  **Yelp** (Fusion), **Google Maps** (Outscraper), **LinkedIn** (SerpApi).

#### File import (any format)

- **`services/file_import.py`** — `extract_text` routes by extension: **PDF**
  (`pypdf`), **XLSX** (`openpyxl`), **images JPG/PNG** via OCR (`pytesseract` +
  `tesseract-ocr` in the Dockerfile), CSV/TXT/HTML (stdlib + tag strip). Then
  `extract_leads` runs the text through the LLM (`json_mode`) to pull contacts
  as a JSON array, with the classifier's graceful-degradation style (bad output
  → `[]`, never crashes).

#### Import → leads

- Search/upload return **transient** results (not persisted). `POST
  /api/v1/discovery/import` creates the selected ones as `Lead` rows
  (`status=new`, `meta.source`), **deduped** by identifier (phone, else email)
  against existing leads. No new table / migration.

#### API + frontend + config

- API under **`/api/v1/discovery`** (`/search`, `/upload` with a
  `FILE_IMPORT_MAX_MB=25` cap, `/import`) — protected by `require_auth`.
- Frontend **`/discovery`**: `DiscoveryPanel` (4 toggleable source chips + a
  reusable `ResultsList` checklist) + `FileImport` (drag-drop). Discovery link
  in the nav (Search icon). i18n EN/ES.
- `config` + `.env.example` + compose: `DISCOVERY_SIMULATED`,
  `YELP_API_KEY` / `OUTSCRAPER_API_KEY` / `SERPAPI_API_KEY` (reuse the sales
  platform keys), `FILE_IMPORT_MAX_MB`. `requirements`: `pypdf` / `openpyxl` /
  `pillow` / `pytesseract`. New **`docs/setup-discovery.md`**.

#### Tests

- **+13 (total 145)**: `test_discovery.py` (6 — simulated search returns
  businesses, source filtering, `max_results` cap, `sanitize_email`, import
  creates + dedupes, import without identifier skips) + `test_file_import.py`
  (7 — `extract_text` plaintext/csv/html-strip/empty, `extract_leads` parses a
  JSON array, tolerates prose, bad output → `[]`, empty text skips the LLM).

Voice (VAPI / Retell) renumbered to Phase 13.

## [0.12.0] — 2026-05-26

### Phase 11 — Pilot hardening: dashboard auth + analytics

Makes the product safe and measurable to hand to a paying office.

#### Dashboard auth (one office = one shared password)

- **`/login`** page + **`AuthGuard`** (redirects to login when the session is
  missing). HMAC-signed session token in an httpOnly cookie (no new dependency).
  **Sign-out** in the nav.
- **`require_auth`** gate on the data API (leads / conversations / visits /
  settings / properties / analytics); webhooks + health stay open. Gated by
  **`AUTH_ENABLED`** — default **off** (dev + the public demo stay open); the
  installer turns it on with a password. Startup **WARN** if `APP_ENV=production`
  and `AUTH_ENABLED=false`.
- `config` + `.env.example` + compose: `AUTH_ENABLED` / `DASHBOARD_PASSWORD` /
  `AUTH_SECRET` / `AUTH_TTL_HOURS`. `scripts/install.sh` now prompts for a
  dashboard password and enables auth.

#### Analytics

- **`GET /api/v1/analytics`** + **`/analytics`** page: funnel by status,
  conversion rate, leads by channel, by score tier (🔥/🟡/⚪), average first-
  response time, and new leads per day (14d). No chart library (div bars).

#### Tests

- **+6 (132 total)**: auth service (password / token / tamper / expiry) + the
  gate (open when disabled; 401 → login → cookie when enabled) + analytics envelope.

#### Roadmap

- Voice (VAPI/Retell) renumbered to **Phase 12**.

## [0.11.0] — 2026-05-26

### Phase 10 — Autonomous nurture + in-conversation listing offers

The agent now works leads **while you sleep**, and offers real inventory in chat.

#### Autonomous follow-ups

- **`FollowUp` model** + Alembic `006` (lead / visit / kind / status /
  `scheduled_for`, UNIQUE(visit, kind) → idempotent enqueue).
- **`services/followups.py`** — `enqueue_for_visit` schedules a 24h-before
  **reminder** + a post-visit sequence (**24h** "how was it?", **72h** nudge,
  **7d** "new similar listings"). `process_due_followups` sends the due ones,
  **skipping** human takeover, cancelled visits, and the 72h nudge if the lead
  already replied. Bilingual templates, sent as the AI agent via the lead's channel.
- **In-process worker** (`main.py` asyncio loop, `FOLLOWUPS_ENABLED` +
  `FOLLOWUPS_INTERVAL_SECONDS`) + **`scripts/run_followups.py`** for cron. Booking
  a visit enqueues the sequence.

#### Agent offers listings in-conversation

- When a lead is buy/rent with a known zone, the orchestrator injects the **real
  matched listings** into the system prompt (only those, never invented) so the
  agent offers them naturally — closing the Phase 7 loop (matching was
  dashboard-only before).
- **Fix**: the matcher crashed on `float * Decimal` when the budget came fresh
  from the classifier (swallowed → empty matches). Normalized with `Decimal(str())`.

#### Tests

- **+6 (126 total)**: follow-up scheduling / due-processing / skip rules +
  agent-gets-real-listings-in-prompt.

#### Roadmap

- Voice (VAPI/Retell) renumbered to **Phase 11** (still deferred).

## [0.10.0] — 2026-05-26

### Multilingual dashboard (English default + Spanish) with a language switcher

The realtor dashboard is now multilingual: **English by default, Spanish second**,
with a **language switcher** (globe + EN/ES) in the nav on **every page**.

- **`lib/i18n.tsx`** — client `LanguageProvider` + `useI18n` hook + full EN/ES
  dictionaries. The choice persists to `localStorage` and syncs `<html lang>`.
  `t(key)` falls back to English, then the key.
- **Every UI string** goes through `t()`: nav, pages, badges (status / intent /
  score / visit), leads table + detail, composer, suggestions, property matches,
  visits, booking dialog, properties grid, settings, takeover toggle, messages.
- **Locale-aware formatters** — `relativeTime` / `exactTime` / `formatBudget`
  (USD, en/es) + visit & booking dates follow the active language.
- Pages use a client `PageHeader`; the lead-detail page is now a client component.
  `/about` landing copy refreshed (MLS matching).

This pairs with the agent already replying in the lead's language (Phase 3) — now
the realtor's interface is bilingual too.

## [0.9.1] — 2026-05-26

### SMS hardening — A2P `MessagingServiceSid` + delivery status callbacks

Two production improvements to the SMS channel, surfaced by reading Twilio's API docs:

- **`send_sms` via `MessagingServiceSid`** — when `TWILIO_MESSAGING_SERVICE_SID`
  is set, outbound goes through the A2P 10DLC-registered Messaging Service (the
  Twilio-recommended path for US delivery) instead of the bare `From` number.
  Falls back to `TWILIO_PHONE_NUMBER`.
- **Delivery status callbacks** — new `POST /api/v1/webhooks/sms/status`. With
  `TWILIO_STATUS_CALLBACK_URL` set, `send_sms` asks Twilio to POST status updates
  (`sent` → `delivered`/`undelivered`/`failed` + `ErrorCode`); the backend
  reflects the final state on the outbound `Message` so the dashboard shows real
  delivery (and logs carrier errors like **30034** = A2P 10DLC unregistered).
- `config.py` + `.env.example` + compose: `TWILIO_MESSAGING_SERVICE_SID` +
  `TWILIO_STATUS_CALLBACK_URL`.
- **`docs/setup-twilio.md`** expanded: A2P 10DLC registration (Sole Proprietor vs
  Standard), the Messaging Service webhook override gotcha, and STOP/HELP opt-out
  (handled by Twilio's default Advanced Opt-Out).
- Tests **+4 (120 total)**: status mapper + status-callback e2e.

## [0.9.0] — 2026-05-26

### Phase 9 — SMS channel (Twilio)

A third channel: SMS via Twilio, on the same multichannel architecture as
WhatsApp and email. SIMULATED-first, so it works without an account.

#### Backend

- **`services/sms.py`** — `send_sms` (SIMULATED logs / real Twilio REST API),
  `verify_twilio_signature` (HMAC-SHA1 over the request URL + sorted POST params,
  keyed by the auth token), `parse_inbound_sms` → `ParsedMessage(channel="sms")`.
- **`POST /api/v1/webhooks/sms`** — parses Twilio's form, validates the signature
  (unless SIMULATED), hands off to the orchestrator, returns empty TwiML (the
  reply is sent asynchronously via REST). Signature URL comes from
  `TWILIO_WEBHOOK_URL` or is rebuilt from forwarded headers.
- Dispatcher gains an `sms` branch; idempotency via UNIQUE `messages.external_id`
  (the `MessageSid`).
- `config.py` + `.env.example` + compose: `SMS_SIMULATED` (default true) +
  `TWILIO_ACCOUNT_SID` / `AUTH_TOKEN` / `PHONE_NUMBER` / `WEBHOOK_URL`.
- `scripts/simulate_inbound_sms.py` for smoke testing.

#### Docs

- **`docs/setup-twilio.md`** — account + number + webhook + signature + cost/safety
  notes.

#### Tests

- **+9 (116 total)**: `test_sms_service.py` (7) + `test_sms_webhook_e2e.py` (2).

#### Roadmap

- Voice (VAPI/Retell) remains **Phase 10**, deferred until a provider account exists.

## [0.8.0] — 2026-05-26

### Phase 8 — Lead intelligence (scoring + prioritization + digest)

Leads are now scored and ranked so the realtor knows who to call first — no
external accounts needed (it scores signals the pipeline already produced).

#### Backend

- **`leads.score`** (0-100, indexed) + **`score_breakdown`** (JSON) — Alembic `005`.
- **`services/scoring.py`** — `compute_lead_score` is deterministic and cheap:
  intent (20) · budget (15) · engagement (15) · urgency (12) · zone (10) ·
  recency (10) · visit (10) · property_type (8), then a **status gate**
  (WON/LOST → 0, PAUSED → ½). Returns an explainable breakdown + tier. No
  per-lead LLM call. `rescore_lead` / `rescore_all` (grouped queries).
- The orchestrator **recomputes the score after every inbound turn**.
- **API**: `score`/`score_breakdown` in `LeadOut`; `sort=score|recent` (default
  `score`); `GET /leads/digest` (top hot/active leads); `POST /leads/rescore-all`.
- **`scripts/daily_digest.py`** — cron-friendly hot-leads digest.

#### Frontend

- **`ScoreBadge`** — 🔥 hot (≥67) / 🟡 warm (≥34) / ⚪ cold, in the leads table
  (now score-sorted) and the lead detail header.
- **`HotLeadsPanel`** — "Leads calientes — a quién llamar primero" on `/leads`,
  fed by `/leads/digest`.

#### Tests

- **+11 (107 total)**: `test_scoring.py` (8 pure) + `test_lead_digest.py` (3 API).

#### Roadmap

- SMS (Twilio) → **Phase 9**, Voice (VAPI/Retell) → **Phase 10** — both still
  deferred until the external accounts exist.

## [0.7.0] — 2026-05-25

### Phase 7 — MLS / IDX listings (RESO) + per-lead property matching

The agent now works against real-estate inventory: listings are ingested from a
RESO Web API feed (SIMULATED in dev), browsable at `/properties`, and matched to
each lead's intent / zone / budget on the lead detail.

#### Backend

- **`Property` model reworked for the USA**: `source` (`reso`/`idx`/`mls`/`manual`),
  `status` (`active`/`pending`/`sold`/`off_market`), `bedrooms`, `bathrooms`
  (half-baths, `2.5`), `sqft`, `property_type`, `address`/`city`/`state`/`zip_code`,
  `zone` (neighborhood), `latitude`/`longitude`, `photos`, `description`,
  `listed_at`. Alembic `004` drops + recreates the (empty) EU placeholder table.
- **`services/listings.py`**:
  - `fetch_listings` — SIMULATED returns a curated 9-listing Miami set; real mode
    queries a **RESO Web API** (OData) feed and maps the RESO Data Dictionary
    fields. Configured via `RESO_BASE_URL` + `RESO_ACCESS_TOKEN`.
  - `sync_listings` — idempotent upsert by `(source, external_id)`.
  - `match_properties_for_lead` — intent gate (rent vs sale) + zone + budget
    (±10%) + property type, ranked by price.
- **Endpoints**: `GET /properties` (filters), `POST /properties/sync`,
  `GET /properties/{id}`, `GET /leads/{id}/matches`.
- **`scripts/sync_listings.py`** ingest CLI (cron-friendly). Config + `.env.example`
  + compose env (`LISTINGS_SIMULATED` default true, `RESO_*` for prod).

#### Frontend

- **`/properties`** — grid of listing cards with zone / max-price filters and a
  **Sincronizar MLS** button.
- **`MatchesSection`** on the lead detail — "Propiedades sugeridas" matched to the
  lead, each with **Enviar al lead** (sends a formatted blurb via the composer).
- **Propiedades** nav link.

#### Docs

- **`docs/setup-mls.md`** — connecting a real RESO Web API / IDX feed + the
  matching rules + an IDX-compliance note (why the public demo stays SIMULATED).

#### Tests

- **+12 (96 total)**: `test_listings_service.py` (5) + `test_properties_api.py`
  (7 — idempotent sync, filters, 404s, buy-lead matches sale-only, rent-lead
  matches rentals-only).

## [0.6.0] — 2026-05-25

### Phase 6 — Single-customer installer + branding panel + public demo

The product is now installable by a single office in one command, brandable
from the dashboard, and demoable from a live public URL — and CI is green for
the first time since Phase 1.

#### Branding panel (Settings API + `/settings` page)

- **`GET/PUT /api/v1/settings`** over the `AgentSettings` singleton (auto-created
  with defaults). `PUT` is a partial update; `languages` is normalized to
  lowercase + de-duped. Empty body → 400, unknown field → 422.
- **`/settings`** dashboard page: agency name + phone, agent persona (system
  prompt), greeting template, languages (es/en/pt/fr chips), and business hours
  (per-day open/close or closed). A **Configuración** link is in the nav.
  Changes apply immediately to new auto-replies.

#### Single-customer installer

- **`scripts/install.sh`** — interactive installer: checks prerequisites
  (Docker/Compose/daemon), generates a `.env` with **strong random secrets**
  (`POSTGRES_PASSWORD`, `WHATSAPP_VERIFY_TOKEN`, mode `600`, never printed),
  builds + starts the stack, waits for the health check, runs
  `alembic upgrade head`, and sets the agency branding via the API. Channels stay
  **SIMULATED** unless explicitly opted in. `--no-prompt` for provisioning scripts.
- **`docs/install.md`** — full single-office install + channel-enable + upgrade
  guide (no GPU — the LLM is cloud-hosted Kimi + MiniMax).

#### Public demo

- **`backend/scripts/seed_demo.py`** — idempotent demo dataset (*Sunset Realty
  Group*, Miami): 6 bilingual EN/ES leads + realistic conversations + 2 visits
  (scheduled / completed). Every row is tagged `meta.demo=true`; `--reset` wipes
  only the demo rows, `--keep-settings` preserves branding.
- **`deploy/cloudflared/config.example.yml`** + **`docs/setup-demo.md`** — a
  **dedicated** Cloudflare Tunnel for `inmo-demo.ekoaiautomation.com`, isolated
  from the sales-platform tunnel. Safety model: all channels SIMULATED (a visitor
  can never trigger a real send), seed data only, optional Cloudflare Access.

#### CI (green for the first time since Phase 1)

- **Backend**: added a real Postgres service + `alembic upgrade head` so the
  DB-backed tests actually run instead of erroring on a missing server. Ruff now
  ignores the 3 rules that conflict with intentional idioms (`B008` FastAPI
  `Depends`/`Query` defaults, `UP042` `str`+`Enum` for pg_enum, `UP037`
  SQLAlchemy quoted forward-refs) and auto-fixes the rest.
- **Frontend**: dropped `cache: npm` (there's no `package-lock.json`, so the
  cache step was aborting the whole job before tsc/lint).

#### Tests

- **+7 (84 total)**: `test_settings_api.py` (GET auto-create, PUT update +
  persistence, partial update, languages normalize/dedupe, empty-body 400,
  unknown-field 422, empty-languages 422). The singleton model test no longer
  couples to a specific `agency_name`.

## [0.5.0] — 2026-05-25

### Phase 5 — Calendar booking (Cal.com) + dashboard VisitsSection

The realtor can now book property visits from the dashboard. `/leads/[id]`
shows a **Visitas** section under the conversation with upcoming + past
visits, an **Agendar visita** button that opens a slot picker (next 7 weekdays,
groups by day, click slot + optional address/notes → Confirm), and a per-card
cancel.

#### Backend

- **`Visit` model** + Alembic migration `003_phase5_visits` (5 columns +
  `external_booking_id` UNIQUE for idempotency + status enum).
- **`services/calendar_cal.py`** — Cal.com v2 API wrapper:
  - `list_available_slots(start, end, timezone, busy_starts)` —
    SIMULATED returns weekday slots at 10/11/14/15/16 in-memory; production
    calls Cal.com `/v2/slots/available` with `cal-api-version: 2024-08-13`.
  - `create_booking(start_time, attendee_name, email, phone, notes, tz, duration)`
    — SIMULATED returns `calcom-sim-<uuid>` ids no-network; real Cal.com
    `POST /v2/bookings` otherwise.
  - `cancel_booking(external_id)` — IDs starting with `calcom-sim-` always
    cancel locally even in production mode (lets you clean up dev data).
- **Endpoints**:
  - `GET /api/v1/leads/{id}/calendar/slots?days=7&timezone=UTC`
  - `POST /api/v1/leads/{id}/calendar/book` → `Visit`
  - `GET /api/v1/leads/{id}/visits`
  - `POST /api/v1/visits/{id}/cancel` `{reason?}`
- Slots **excludes already-booked starts** for the same lead (`busy_starts`
  set built from active visits) so no double-booking.
- Attendee email/phone auto-picked from `lead.phone` (email if it contains `@`,
  phone otherwise). Real Cal.com requires email; SIMULATED accepts phone-only.

#### Frontend

- **`VisitsSection`** — lists upcoming + past visits with status badges,
  formatted ES dates, address, notes, per-card cancel button.
- **`BookingDialog`** — modal slot picker grouped by day, optional address +
  notes, real-time validation, `router.refresh()` style update via
  `onBooked()` callback.
- **`VisitStatusBadge`** — color-coded badge for the 5 visit statuses.
- `lib/api.ts` — `calendarApi.slots/book` + `visitsApi.list/cancel` + types.

#### Config

- + `CALENDAR_SIMULATED=true` (dev default — no Cal.com account required)
- + `CALCOM_BASE_URL=https://api.cal.com`
- `CALCOM_API_KEY` + `CALCOM_EVENT_TYPE_ID` from Phase 0 now actually used.

#### Tests (+13, total 77)

- `test_calendar_service.py` (7): simulated slots weekday-only, hours match
  the constant, busy_starts filter, list_available_slots simulated branch,
  create_booking returns `calcom-sim-` id, cancel_booking returns True,
  `calcom-sim-` id cancels locally even when SIMULATED=false.
- `test_visits_api.py` (6): /slots returns weekday slots, /slots 404 on
  missing lead, /book persists Visit with `calcom-sim-` id, /visits lists
  inserted, cancel flips status + rejects re-cancel, /slots excludes
  already-booked starts (no double-booking).

#### Docs

- `docs/setup-calcom.md` — Cal.com account + event type + API key + smoke
  test + troubleshooting matrix.

## [0.4.0] — 2026-05-25

### Phase 4 — Composer manual + AI reply suggestions

Completes the human-takeover loop. Phase 2 added the toggle that pauses the AI
agent; Phase 4 adds the UI to actually reply from the dashboard, plus an AI
helper that drafts 3 options the realtor can pick / edit / send.

#### Frontend

- **`Composer`** component below the chat in `/leads/[id]`: textarea +
  character counter (0/4000) + Send button. Sends via the lead's last-active
  channel — no channel picker needed for the common case.
- **"Sugerir respuestas"** button generates 3 alternative replies from the
  LLM. Each suggestion is a clickable card that fills the textarea — the
  realtor can edit before sending. Powered by the same Kimi + MiniMax fallback
  used by the agent itself.
- `router.refresh()` after a successful send → the new outbound bubble appears
  immediately, no page reload.
- Errors render inline below the composer (no toast/modal), keeping the
  realtor's attention on the conversation.

#### Backend

- **`POST /api/v1/leads/{id}/messages`** — accepts `{ "text": ..., "subject"?: ... }`.
  Auto-picks the channel from the most recently-active Conversation. For email,
  derives `Re: <subject>` from the last inbound + threads via `In-Reply-To`
  header. Persists as `Message(sender=HUMAN, direction=OUTBOUND)` and routes
  through the existing `_dispatch_send()` dispatcher.
- **`POST /api/v1/leads/{id}/suggestions`** — accepts `{ "count": int }`
  (clamped to `[1, 5]`). Builds a system prompt asking for a JSON array of N
  diverse short replies + the language-steering line from Phase 3. Parses the
  array tolerantly (matches first `[...]` block, drops empties, coerces to
  strings).
- **Degrades gracefully**: any LLM failure / invalid JSON / missing lead /
  empty conversation returns `{"suggestions": [], "error": "..."}` with HTTP
  200 so the UI shows an empty state instead of crashing.

#### Orchestrator

- Two new functions in `app/services/conversation.py`:
  - `send_human_message(lead_id, text, db, subject?)` — dispatches via the
    existing channel dispatcher and persists with `sender=HUMAN`.
  - `generate_reply_suggestions(lead_id, db, count=3)` — re-uses the same
    history-build + language-detection pipeline as the auto-reply, but with a
    "give me 3 options as a JSON array" prompt.

#### Tests

- **63 passing** on live ROG Postgres (+8 new):
  - human-send happy path (WhatsApp SIMULATED → outbound persists SENT
    with synthetic wamid).
  - human-send lead not found → `{status: error, error: lead_not_found}`.
  - human-send empty text → HTTP 400.
  - human-send lead without any Conversation → `error: no_active_conversation`.
  - suggestions happy path (3 quoted in valid JSON).
  - suggestions with prose around the JSON (parser extracts the array).
  - suggestions LLM returns non-JSON → empty list + error field.
  - suggestions count=99 clamps to 5.

## [0.3.0] — 2026-05-25

### Phase 3 — Multichannel + Email (Resend) + Bilingual (USA pivot)

**Strategic pivot**: target customers shift from EU real-estate offices
(WhatsApp-first) to USA realtors where SMS, Email and phone calls dominate.
WhatsApp remains an optional channel for international clients. Roadmap
reordered: Phase 4=SMS (Twilio), Phase 5=Voice (VAPI/Retell), Phase 6=Calendar
booking (moved from Phase 3), Phase 7=MLS/IDX, Phase 8=installer.

#### Multichannel refactor

- Schema rename to channel-agnostic names:
  - `messages.wa_message_id` → `external_id` (120 → 255 chars)
  - `messages.wa_status` → `delivery_status`
  - `conversations.wa_thread_id` → `external_thread_id` (80 → 255)
  - `leads.phone` widened 32 → 254 chars (RFC 5321 max email length — same
    column doubles as identifier for whatsapp/sms/voice and email)
- New `messages.subject` column (nullable, email-only).
- New `conversations.channel` index (queries filter on it constantly).
- `ParsedMessage` moved to `app/services/_common.py` with `channel`,
  `external_id`, `from_identifier`, `content`, `subject`, `thread_id` —
  single shared type emitted by every channel parser.
- Orchestrator routes outbound through `_dispatch_send(channel, ...)` →
  `whatsapp_send` / `email_send` (lazy imports). One conversation per
  `(lead, channel)`: a lead writing via both WhatsApp AND email gets two
  active conversations.

#### Email channel (Resend)

- `services/email.py`:
  - `send_email(to, subject, body_text, in_reply_to)` POSTs to
    `api.resend.com/emails` with threading headers.
  - `parse_inbound_email(payload)` returns `ParsedMessage(channel="email")`
    with subject + `thread_id` from In-Reply-To/References/Message-ID.
  - `verify_resend_signature(...)` Svix-style HMAC-SHA256 with multi-sig
    header support (key rotation).
  - `EMAIL_SIMULATED=true` (dev default) logs outbound instead of POSTing —
    no Resend account or domain DNS required.
- `POST /api/v1/webhooks/email` — same idempotency contract as the WhatsApp
  webhook (200 + UNIQUE `external_id` catches retries).
- New env vars: `EMAIL_SIMULATED`, `RESEND_API_KEY`, `RESEND_FROM`,
  `RESEND_WEBHOOK_SECRET`.

#### Bilingual agent

- `services/i18n.py` — `detect_language()` (langdetect, deterministic seed) +
  `pick_supported_language()` (clamps to AgentSettings.languages whitelist) +
  `language_instruction()` (steering line for the system prompt).
- Orchestrator detects on the **latest inbound only** (no bias from historical
  AI replies), picks `target_lang`, appends an "IDIOMA: el cliente escribe
  en X. Responde EXCLUSIVAMENTE en X" line to the system prompt.
- Classifier accepts optional `language_hint` so it disambiguates words like
  "rent" (EN) vs "renta" (ES, can mean income). JSON output values still
  English (rent/buy/valuation/other) regardless of input language.

#### Dashboard

- `MessageBubble` renders a channel icon next to the sender label (envelope
  email / message-circle WhatsApp / message-square SMS / phone voice) +
  shows the email subject above the bubble when channel="email".
- `LeadsTable` shows a heuristic glyph (email vs phone) next to the
  identifier so the realtor knows at a glance which channel the lead used.
- API client (`lib/api.ts`) interfaces updated to new field names.

#### Tests

- **55 passing** on live ROG Postgres (+10 new):
  - `test_email_service.py` (8) — signature accept/reject/missing/wrong-secret/
    multi-sig-one-matches + parser minimal/threading/html-fallback/non-received
    skipped/missing-from-skipped + send_email SIMULATED.
  - `test_i18n.py` (9) — detect ES/EN, short-text fallback, pick_supported,
    language_instruction both personas, unknown lang fallback.
  - `test_email_webhook_e2e.py` (1) — end-to-end POST → Lead (email
    identifier), Conversation(channel="email"), 2 Messages with subject +
    threading.
- Existing tests updated to use `external_id` / `delivery_status`.

## [0.2.0] — 2026-05-25

### Phase 2 — Realtor dashboard (UI for the Phase 1 backend)

What was protocol-only after v0.1.0 now has a face. The realtor can open
`http://<host>:3004/leads` and see the leads the AI captured, drill into
any conversation, and click one button to take over from the agent.

#### Frontend (Next.js 14 App Router)

- **`/leads`** — paginated list with status + intent filters (querystring-based,
  Suspense-wrapped so SSR works). Each row shows name, phone, status badge,
  intent badge, zone, budget range, relative time of last message, and a "Humano"
  pill when human_takeover is on.
- **`/leads/[id]`** — detail page with:
  - Lead header (avatar, name, phone, status + intent badges, last activity).
  - Metadata grid (zona, presupuesto, tipo, urgencia, created/updated timestamps).
  - **Takeover toggle** (top-right of header) — one-click PATCH to flip
    `human_takeover`. While ON, the orchestrator skips AI auto-reply (Phase 1
    already enforces this).
  - Conversation thread (chat-style bubbles, inbound left/outbound right,
    per-message LLM provider badge + Meta delivery status + timestamps).
- **`/about`** — public-facing landing kept (the Phase 0 placeholder) for
  sharing the product link. `/` redirects to `/leads`.
- **API client** — typed in `frontend/lib/api.ts` (Lead, Conversation, Message
  interfaces + `leadsApi.list/get/patch` + `conversationsApi.get`). All requests
  go through same-origin `/api/...`, which `next.config.js` rewrites to the
  backend container — works identically from LAN, Tailscale, or future
  Cloudflare tunnel without per-env URLs.
- **Components**: `Nav`, `StatusBadge`, `IntentBadge`, `FilterBar`, `LeadsTable`,
  `MessageBubble`, `LeadDetail`, `TakeoverToggle`. All Tailwind, Eko-violet
  palette, lucide-react icons.

#### Backend

- **`PATCH /api/v1/leads/{id}`** — partial update endpoint. Accepts any subset
  of `name | status | intent | zone | budget_min | budget_max | property_type |
  urgency | human_takeover`. Empty body → 400. Unknown field → 422 (Pydantic
  `extra='forbid'`). Missing lead → 404.

#### docker-compose

- Frontend now reads `INTERNAL_API_URL` at runtime for the rewrite (defaults
  to `http://backend:8000`). Build arg `NEXT_PUBLIC_API_URL` defaulted to `/api`
  since client JS no longer touches an absolute backend URL.

#### Tests

- `test_leads_api.py` (+8): list envelope, get 404, PATCH takeover roundtrip,
  PATCH partial update preserves untouched fields, PATCH empty 400, PATCH
  unknown field 422, PATCH invalid enum 422, PATCH 404. Total **33 passing**.

#### Brand

- Final rename Inmobiliario → **Eko AI Realtors** in `<title>`, landing copy,
  README, CLAUDE.md.

## [0.1.0] — 2026-05-25

### Phase 1 CORE — WhatsApp 24/7 + Kimi/MiniMax fallback + Lead capture

The product is now functional end-to-end at the protocol layer: an inbound
WhatsApp message → upsert Lead → save inbound message → classify intent →
generate AI reply → save outbound message → send. Frontend dashboard is still
Phase 2 (next).

#### Identity & infrastructure

- `CLAUDE.md` at repo root: anti-patterns ("never touch sales platform repos
  or containers"), port map across all 4 stacks on the ROG, brand name
  "Eko AI Realtors" vs repo name `Eko-AI-RealEstate`, LLM decisions
  (Kimi+MiniMax, NOT Anthropic OAuth for customer traffic), phase status.
- `docker-compose.yml` port remap to `5434/6381/8011/3004` (no collisions with
  sales prod, sales main dev, or pricing-v2 preview).
- Container rename `eko-realestate-*` for unambiguous identity.
- `.github/workflows/ci.yml`: ruff + pytest (backend) + tsc + lint (frontend)
  on every PR to main.
- GitHub repo: 10 topics, milestones for Phases 1–5, brand-aligned description.
- Memory file `project_eko_ai_realestate.md` + MEMORY.md pointer for
  cross-session continuity.

#### Database (SQLAlchemy 2 async + Alembic)

- `backend/app/db/base.py` — async engine + sessionmaker + get_db() FastAPI dep
  + `pg_enum()` helper (uses `.value` lowercase for Postgres enum members, not
  Python NAME).
- 5 models in `backend/app/models/`:
  - `Lead` — phone (UNIQUE), name, status enum (7 states), intent enum
    (rent/buy/valuation/other), budget_min/max, zone, property_type, urgency,
    last_message_at, human_takeover, meta (JSON), timestamps.
  - `Conversation` — lead_id FK CASCADE, channel, wa_thread_id, status, summary,
    started_at/last_at.
  - `Message` — conversation_id FK CASCADE, direction (inbound/outbound), sender
    (lead/agent/human), content, **UNIQUE wa_message_id** (webhook idempotency),
    wa_status, llm_provider, llm_model, created_at.
  - `Property` — placeholder for Phase 4 (Idealista/Fotocasa scrapers).
  - `AgentSettings` — singleton (id=1) with Spanish defaults for agent_persona,
    greeting_template, languages, business_hours.
- Baseline migration `20260525_1200_phase1_baseline.py` creates the 5 tables
  + indices + FK cascades + enum types.

#### LLM client (Kimi primary + MiniMax fallback)

- `backend/app/services/llm.py` — single entry `generate_reply()`. Inline
  fallback per request: if Kimi times out / 429 / 5xx, retries against MiniMax
  in the same request before raising `LLMUnavailable`.
- Both providers use the `anthropic` Python SDK with custom `base_url`
  (Anthropic-messages protocol).
- `json_mode=True` appends a "return JSON only" steer for the classifier.
- A/B test script (`backend/scripts/llm_ab_test.py`) ran 5 representative
  Spanish realtor prompts through both providers; results:
  - Kimi: avg 3,371 ms / 5/5 OK / more concise
  - MiniMax: avg 5,626 ms / 5/5 OK / more conversational
  - Decision: keep Kimi primary, MiniMax fallback (both produce natural ES).

#### Intent classifier

- `backend/app/services/classifier.py` — `classify_intent(messages)` returns
  `IntentResult` Pydantic schema (intent + confidence 0-1 + entities).
- Entities extracted: zone, budget_min, budget_max, property_type, urgency.
- Coerces `"1.500€"` strings to `1500.0` floats.
- Three failure modes degrade gracefully to `intent=OTHER + raw_response`:
  LLMUnavailable, JSON not parseable, JSON valid but schema mismatch.

#### WhatsApp webhook + orchestrator

- `backend/app/services/whatsapp.py`:
  - `verify_signature()` — HMAC-SHA256 with `WHATSAPP_APP_SECRET`,
    constant-time compare.
  - `parse_inbound_message()` — flattens Meta's nested
    entry/changes/value/messages tree; non-text types persisted as
    `[imagen]/[audio]/[video]/...` placeholders.
  - `send_text_message()` — POSTs to Meta Graph API; LOGS instead when
    `WHATSAPP_SIMULATED=true` (dev default).
- `backend/app/services/conversation.py` — `handle_inbound_message()`
  orchestrates the full 10-step turn: lead upsert → conv get-or-create →
  idempotency check → save inbound → human_takeover bypass → build history →
  classify intent (apply if confidence ≥ 0.55, never overwrite existing values)
  → load AgentSettings → generate reply → save outbound (PENDING) → send →
  update status (SENT/FAILED).
- `backend/app/api/v1/webhooks/whatsapp.py`:
  - `GET /api/v1/webhooks/whatsapp` — Meta verification handshake.
  - `POST /api/v1/webhooks/whatsapp` — signature verify (skipped in SIMULATED)
    → parse → orchestrator per message; always returns 200 unless body is
    malformed (Meta retries non-200; idempotency handles retries cleanly).
- Startup log warning if `WHATSAPP_SIMULATED=true` AND `APP_ENV=production`.

#### API routes

- `GET /api/v1/leads` — paginated list with `?status=` + `?intent=` filters.
- `GET /api/v1/leads/{id}` — detail.
- `GET /api/v1/conversations/{lead_id}` — most recent conversation + full
  message history ordered chronologically.

#### Tests (23 total, all passing on live ROG Postgres)

- `test_signature.py` (7) — HMAC valid, invalid, missing, wrong-prefix,
  body-tampered, wrong-secret, empty-secret.
- `test_llm_fallback.py` (4) — primary OK no fallback, primary timeout →
  fallback, both fail → LLMUnavailable, primary unconfigured → skip to fallback.
- `test_classifier.py` (7) — clean JSON, confidence clamp, prose-wrapped JSON,
  invalid JSON degrades, invalid enum degrades, LLMUnavailable degrades,
  budget coercion.
- `test_webhook_e2e.py` (4) — GET handshake accept, GET handshake reject,
  inbound text creates lead + reply, duplicate wa_message_id is idempotent
  (only 2 messages persist after 2 POSTs).
- `test_models.py` (2) — Lead/Conversation/Message roundtrip,
  AgentSettings singleton defaults.
- `test_health.py` (1) — health endpoint contract.

#### Scripts & docs

- `backend/scripts/simulate_inbound.py` — CLI to POST a simulated WhatsApp
  payload to the webhook for manual testing.
- `backend/scripts/llm_ab_test.py` — side-by-side LLM A/B with 5 Spanish
  realtor prompts.
- `docs/setup-whatsapp.md` — full production setup walkthrough (Meta App
  creation, secrets, webhook registration, troubleshooting matrix).
- `docs/architecture.md` — trust boundary + stack rationale (Postgres,
  Ollama-as-option, port choices).
- `docs/roadmap.md` — Phase 1 ✅ done, Phase 2-5 status.

## [0.0.1] — 2026-05-25

### Bootstrap

- Repo initialized with project skeleton (FastAPI + Next.js + Postgres + Redis)
- `docker-compose.yml` brings up the full stack locally
- Health endpoint at `GET /api/v1/health`
- Placeholder landing page on the frontend
- README + architecture + roadmap docs
- `.env.example` with the env vars required for Phase 1 (WhatsApp + LLM + DB)
