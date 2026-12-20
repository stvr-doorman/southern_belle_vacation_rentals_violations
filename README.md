# Southern Belle Vacation Rentals: Occupancy Timeline

The Chatham County STVR occupancy timeline map (`MichaelWoodc/stvr-occupancy-timeline`), cut down to Southern Belle Vacation Rentals only.

- **Listings shown:** those Southern Belle hosts, plus listings that quote a Savannah permit naming Southern Belle as rental agent (a checkbox in the right panel turns those off).
- **Violations:** every listing 1 or more guests over a high-confidence limit counts by default. The slider in Filters raises the threshold.
- **Timeline:** the July 18-24, 2026 and December 5-9, 2026 scrapes, with the slider and ▶ button.
- **Came into compliance:** from the December scrape, the map draws each listing that was a violation in July and is within the limit now as a red circle (guests over in July) → green circle (guests over now; - means under). The right panel lists the same pairs; click one to fly to it, or use *Show only these on the map*.
- **Parcels:** only parcels whose Savannah permits name Southern Belle as rental agent.
- **Default view:** the City of Savannah (downtown, where all of Southern Belle's Savannah listings are). Tybee Island is unchecked under Municipalities in Filters; check it to add those listings.
- **Phones and narrow windows:** Filters is a full-width bar at the top, Southern Belle a full-width bar at the bottom, above the timeline. Both start closed; opening one closes the other. The zoom buttons sit above the bottom bar.

| Scrape | Savannah listings | All listings (with Tybee) | High-confidence, 1+ over |
|---|---|---|---|
| Jul 18-24, 2026 | 138 | 316 | 28 |
| Dec 5-9, 2026 | 132 | 319 | 1 |

All the high-confidence violations are in Savannah; Tybee Island has no city permit list with occupancy, so its limits are estimates.

27 listings that were violations in July are within the limit in December.

- **Links:** every setting is kept in the page address, including whether each panel is open (`filters=1/0`, `sb=1/0`), Advanced filters (`adv=1`) and the About the data dialog (`about=1`). Share this page copies that address.

## Run it

Open `index.html` in a browser. No server is needed; it loads MapLibre and OpenStreetMap tiles from the internet.

## Rebuild the data

`data/` is filtered from the full timeline repo:

```
git clone https://github.com/MichaelWoodc/stvr-occupancy-timeline
node build_southern_belle_data.js path/to/stvr-occupancy-timeline
```

The occupancy rules, confidence levels and caveats are the same as in the full map; see that repo's README.

## Listings added back by hand

`sources/returned_listings.json` lists listings a scrape missed that were confirmed live on Airbnb afterwards. The build copies each from the earlier scrape, applies the checked guests, bedrooms and title, and recomputes how far over or under the limit it is; its card says it was added back.

On Dec 20, 2026 every Southern Belle listing in the July scrape but missing from December (26) was opened in Chrome:

- **7 live, added back:** 669669625893180157, 29203663, 50086111 (Savannah); 1046316275927436490, 12606833, 1567458564513203826, 971047320753240046 (Tybee Island). Bedrooms matched July, so the July limits still apply.
- **18 dead:** Airbnb answers 410 Gone ("Oh no, we removed the page you're looking for").
- **1 no longer Southern Belle's:** 1628367912847124615 is hosted by South Key Management; in July its permit (SVR-00309) named Southern Belle as rental agent, in December it doesn't. It is live and still shows as gone from this map.

## Run it

Open `index.html` in a browser. No server is needed; it loads MapLibre and OpenStreetMap tiles from the internet.

## Rebuild the data

`data/` is filtered from the full timeline repo:

```
git clone https://github.com/MichaelWoodc/stvr-occupancy-timeline
node build_southern_belle_data.js path/to/stvr-occupancy-timeline
```

The occupancy rules, confidence levels and caveats are the same as in the full map; see that repo's README.

## Listings added back by hand

`sources/returned_listings.json` lists listings a scrape missed that were confirmed live on Airbnb afterwards. The build copies each from the earlier scrape, applies the checked guests, bedrooms and title, and recomputes how far over or under the limit it is; its card says it was added back. Listing 669669625893180157 (Four-Suite Group Fun, SVR-00786 to SVR-00789) was missing from the December scrape and was live on Dec 20, 2026 at 16+ guests and 8 bedrooms, within its 24-guest limit.
