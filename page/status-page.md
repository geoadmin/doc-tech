---
type: 'info'
previewTitle: 'All Systems Operational'
previewContent: 'No ongoing incidents - all services are functioning as expected.'

outline: [2, 3]
---

<!---
Templates:

✅ Normal status: Status info is at the bottom of the start page

type: 'info'
previewTitle: 'All Systems Operational'
previewContent: 'No ongoing incidents - all services are functioning as expected.'

⚠️ Minor incident: Status info as a yellow banner at the top of the start page

type: 'warning'
previewTitle: 'Minor incident'
previewContent: 'We are currently investigating degraded performance in [Service XY]. Some users may experience intermittent issues. Updates will be posted as more information becomes available.'

🚨 Major incident: Status info as a red banner at the top of the start page

type: 'danger'
previewTitle: 'Major incident'
previewContent: 'We are experiencing a significant outage affecting [Service XY]. All hands are on deck to diagnose and resolve the issue. The next update will be posted at XX:XX or as significant progress is made.'
--->

# Status Page

This page provides the latest status updates for all \*.geo.admin.ch web services, including ongoing incidents and a history of past events.

## Current Status

{{
  {
    'info': '✅',
    'warning': '⚠️',
    'danger': '🚨'
  }[$frontmatter.type] || ''
}}
**{{ $frontmatter.previewTitle }}**: {{ $frontmatter.previewContent }}

## Incident History

### [2026-12-29] STAC API and print service disrupted

#### [2026-12-29 17:15] Incident resolved

Impact: From about 11:15 to 16:50, the STAC API (data.geo.admin.ch/api/stac/v1) responded very slowly and many requests failed. Printing on [map.geo.admin.ch](https://map.geo.admin.ch) could also fail. Both services have been working again since about 16:50.

Cause: Certain STAC API search queries suddenly took much longer than usual and piled up, which overloaded the database shared by both services. Why these queries became slow is still being investigated.

Solution: We restarted the database at about 16:47, which stopped the hanging queries. We are working on safeguards such as query time limits to prevent a recurrence.

We apologize for the inconvenience caused and thank you for your understanding.

#### [2026-12-29 17:05] Services returning to normal, monitoring

Since about 16:50, the STAC API and the print service have been working again.
Some STAC API requests may still be slower than usual.

We are monitoring the situation closely and working on a long-term fix.

#### [2026-12-29 16:15] Working on a fix

Since about 11:15, the STAC API (data.geo.admin.ch/api/stac/v1) has been responding very slowly, and many requests fail.
The print service of [map.geo.admin.ch](https://map.geo.admin.ch) is also affected, and printing may fail.

We are working on a fix and apologize for the inconvenience.

### [2026-12-17] Print service unavailable and the STAC API performance degraded

### [2026-12-17 15:30] STAC API performance restored

Impact: From about 11:15, the STAC API (data.geo.admin.ch/api/stac/) responded very slowly. Many requests took 20 seconds or more and some timed out. Data uploads via the STAC API could fail or report conflicting upload states. The cleanup of expired items (e.g. forecast data) was delayed. Since about 14:35, the STAC API has been working normally again.

Cause: A set of database queries stopped completing and kept running in the background. This blocked routine database maintenance and overloaded the database server. Why these queries did not complete is still being investigated.

Solution: The hanging queries were terminated at around 14:30 and the delayed cleanup of expired items was completed at 15:16. We are evaluating safeguards such as query time limits and connection limits to prevent a recurrence.

We apologize for the inconvenience caused and thank you for your understanding.

#### [2026-12-17 13:30] Issues reported and investigating

We have received multiple reports concerning the print service is not responding and the STAC API being slowed down. We are investigating the issue.

### [2026-11-18] Search results of adresses in switzerland are not available

#### [2026-11-18 10:30] Incident resolved

Impact: From about 07:15 on 18.11.2026, the address search on map.geo.admin.ch (and in the search API) found almost no Swiss addresses. The layer "Official Directory of Building Addresses" (ch.swisstopo.amtliches-gebaeudeadressverzeichnis) showed only addresses in Liechtenstein. Search was fixed around 09:00, and the address layer was fully back by about 10:30.

Cause: During the daily automated update of the address data, a processing step lost the Swiss addresses. This happened on the first run after an update of the data-processing software. The source data itself was complete and correct.

Solution: We restored the search index and the address data from the last correct version (16.11.2026) and refreshed the map cache. The automatic update stays paused until the processing step is fixed and an extra check prevents incomplete data from being published.

We apologize for the inconvenience caused and thank you for your understanding.

#### [2026-11-18 07:30] Investigating data and results of the search-service

We are trying to identify the cause of the incident.

### [2026-10-20] Alti service not working

#### [2026-10-20 16:30] Incident resolved

The fix has been rolled out and service-alti ist working normally again.
We apologize for the inconvenience caused and thank you for your understanding.

#### [2026-10-20 13:00] Cause identified, fix being rolled out

Late this morning, we identified the cause of the problem and started rolling out a long-term fix.
It will take a few hours until the fix is fully rolled out across the service, and in the meantime users might still experience some issues.

Thank you for your patience.

#### [2026-10-20 06:00] Investigating failures of the Alti service

Our nightly tests of the Alti service are failing, and the service might not work as expected.
We are investigating the issue.

### [2026-10-16] Degraded performance of the WMS service

#### [2026-10-19 12:35] Incident resolved

We found no other causes of the degraded performance.
The WMS service has been running normally again since about 10:00.

The issue mainly concerned the WMS layer `ch.swisstopo.amtliches-strassenverzeichnis`, but it also affected the performance of other WMS layers.
The tooltips of the layer `ch.swisstopo.amtliches-strassenverzeichnis` on [map.geo.admin.ch](https://map.geo.admin.ch) were also affected.

We apologize for the inconvenience and thank you for your understanding.

#### [2026-10-19 10:45] One cause identified and fixed

We have identified one cause of the degraded performance, which was triggered by an automated data update, and we have fixed it.
The WMS service should gradually return to normal performance.
We will keep monitoring it closely over the next hours to check whether there are other causes.

#### [2026-10-19 08:00] Working on a robust fix

The load on our backend is still higher than usual, and we are working on a robust fix.
In the meantime, users might experience slower responses or occasional errors for some requests.

Thank you for your understanding, and sorry for the inconvenience.

#### [2026-10-16 17:30] Countermeasures in place, WMS service working again

As a countermeasure, we have temporarily scaled up the backend and paused some data processing jobs.
Since then, the WMS service is working again.

#### [2026-10-16 15:40] Some WMS requests fail

Our WMS service is having trouble handling the load for certain requests, and some WMS requests fail.

#### [2026-10-16 07:00] High load on our backend started

Since about 07:00, our backend has been under unusually high load.

### [2026-09-21] Disruption of automatic data updates

#### [2026-09-22 12:45] Disruption resolved

The root cause of the disruption has been identified and resolved.
Automatic update processes are functioning normally again.
The affected layers will be updated at their next regularly scheduled update.

We apologize for the inconvenience and thank you for your understanding.

#### [2026-09-21 15:55] Disruption of automatic data updates noticed

We are currently experiencing an internal disruption affecting certain automatic update processes.
Several layers on \*.geo.admin.ch are affected, including the following layers, which are normally updated daily:

- ch.swisstopo-vd.geometa-\*
- ch.swisstopo.amtliches-gebaeudeadressverzeichnis
- ch.swisstopo.amtliches-strassenverzeichnis
- ch.astra.baulinien-nationalstrassen
- astra_sperrungen_umleitungen
- ch.bafu.klima-co2_ausstoss_gebaeude
- ch.bakom.radio-fernsehsender
- ch.bakom.standorte-mobilfunkanlagen
- ch.bav.kataster-belasteter-standorte-oev
- ch.bazl.kataster-belasteter-standorte-zivilflugplaetze
- ch.bazl.einschraenkungen-drohnen
- ch.bazl.hindernisbegrenzungsflaechen-kataster
- ch.bazl.hindernisbegrenzungsflaechen-perimeter
- ch.bazl.uas-aktivitaetszonen
- ch.bfe.energieberatungsstellen
- ch.bfe.energiestaedte
- ch.bfe.energiestaedte-2000watt-areale
- ch.bfe.erneuerbarheizen
- ch.bfe.erneuerbarheizen-mehrfamilienhaeuser
- ch.meteoschweiz.globalstrahlung-monatlich
- ch.bfe.photovoltaik-grossanlagen
- ch.bfe.thermische-netze
- ch.bfs.gebaeude_wohnungs_register_waermequelle_heizung
- ch.bfs.gebaeude_wohnungs_register
- ch.vbs.bundestankstellen-bebeco
- ch.vbs.kataster-belasteter-standorte-militaer
- ch.swisstopo.swisseo_vhi_v100
- ch.swisstopo.swisseo_vhi_v100_vegetation
- ch.swisstopo.swisseo_s2-sr_v100
- ch.swisstopo.swisseo_s2-sr_v200
- ch.swisstopo.swisseo_ndvi_z_v100
- ch.swisstopo.swisseo_ndvi_diff_v100
- ch.swisstopo.fixpunkte-lfp1
- ch.swisstopo.fixpunkte-hfp1
- Rapidmapping layers

As a result, certain datasets are currently not being updated in the system as usual.

We regret this disruption and will inform you as soon as it has been resolved. Thank you for your understanding.

### [2026-05-08] Issues with WMS and WMTS services again

#### [2026-05-11 12:15] Back to normal

The reasons for the increase of load of our EFS were identified and mitigated.
Mainly this was due to a very high number of metadata operations in the file system.
Those resulted from recent changes and only surfaced under high load.
We adapted server side configurations to mitigate this, which in turn reduced the load on our EFS back to normal.
We could mount the EFS to the WMS service and now everything is back to normal.

#### [2026-05-08 17:30] quasi stable state for the weekend achieved

Main issue was that our EFS (elastic file system) mounted in the WMS and WMTS services was experiencing to high loads.
Among other ("invisible") stabilization measures we unmounted the file system for the WMS service.
This reduced the load significantly so that most mapviewer users would not experience problems over the weekend.
In a few cases - consuming raster layers via the WMS services, e.g. in 3rd party applications - problems are to be expected.
Sorry for the related inconveniences.

#### [2026-05-08 08:40] Again issues with WMS and WMTS on PROD

We are currently having issues with the WMS and WMTS services. Users might experience interruption when viewing maps in the mapviewer or when using the services directly.
We are working on a fix of the issues.

### [2026-05-06] Issues with WMS and WMTS services

#### [2026-05-06 11:30] Issues with WMS and WMTS solved

The WMS and the WMTS are working again as expected.

The incident was caused by a temporary IO overload on our network file system (EFS), triggered by a large internal data transfer while preloading the tile cache.
This caused the map server processes to stall while waiting for IO operations to complete.

The issue was resolved by reducing the load on the file system.

#### [2026-05-06 11:03] Issues with WMS and WMTS noticed

We are currently experiencing issues with our WMS and WMTS services. Maps won't be loaded and the services response slowly or throw errors.
We are working on fixing this problems.

### [2026-01-19] Issue with service-wms

#### [2026-01-19 12:10] Issue with service-wms solved

The recent issue with service-wms is solved. Reason was a specific external layer causing issues with our WMS service.

#### [2026-01-19 11:30] Issues with layers served by WMS, since WMS is down

Our WMS service is experiencing problems on PROD. There are issues observed with layers, that are served via WMS.
We are working on a fix for this issue.

### [2026-01-12] Issue with public transport stop layer

#### [2026-01-12 14:33] Issues with public transport stop layer solved

Due to caching issues, the public transport stop layer was temporarily not working as expected. The issue has been fixed and everything should be back to normal again. If you continue experiencing issues, please empty your browser's cache. We apologize for the inconveniences.

#### [2026-01-12 13:50] Information on recent problems with the public transport stop layer

Currently the public transport stop layer is not behaving as expected.
There are no icons for the public transport stops - or, if there are icons - clicking on it does not trigger the information pop-up window.
We are working on solving this issue.

### [2025-11-12] Issues with search service

#### [2025-11-14] Information on recent problems when changing address data from RBD to the official directory of building addresses

On Wednesday, November 12, 2025, the Search Service was switched from the register of buildings and dwellings (RBD) to the new default data source of the official directory of building addresses.

The temporary change in the feature ID led to unexpected problems for a number of users of the REST API from geo.admin.ch. Our comprehensive problem identification and solution, which has now been completed, has shown that this was due to a technical model issue in the source data (lack of uniqueness of the EGID-EDID combination) and was therefore unavoidable. In the meantime, the problem has been resolved on the data side, so that the feature ID of the search service once again returns the unique combination of EGID and EDID, as was the case before the change from the RBD to the official building address register.

The technical workarounds below, including the option to choose between the RBD and the official building address register, remain applicable:

Among other things, this update made the addresses for the Principality of Liechtenstein searchable. In order to do this, the perimeter of the addresses in Swisssearch had to be enlarged and the data source behind the Origin in Swisssearch was changed accordingly. As a result, the featureIDs no longer come from `ch.bfs.gebaeude_wohnungs_register`, but from `ch.swisstopo.amtliches-gebaeudeadressverzeichnis`.

On the SearchServer endpoint, you can either perform a type=featuresearch or a type=locations search.

- `type=featuresearch` is linked to a layer and requires the Get parameter `features=<layername>` to search the data of the desired layer. There is no fuzzy search here.
- `type=locations`, on the other hand, is independent of layers and performs a Swisssearch on various data sources (including addresses). Fuzzy search is implemented here.
  In this search, the features parameter is ignored; a query is made on the Swisssearch index, and you can optionally select the data source with origins=xyz.

For your information, there are three ways to perform an address search:

1. Swisssearch search with origins=address; if desired, the feature ID can be transferred to the feature endpoint of the specialist layer ch.swisstopo.amtliches-gebaeudeadressverzeichnis
1. FeatureSearch in the layer ch.swisstopo.amtliches-gebaeudeadressverzeichnis; if desired, the feature ID can be transferred to the feature endpoint of the thematic layer ch.swisstopo.amtliches-gebaeudeadressverzeichnis
1. FeatureSearch in the layer ch.bfs.gebaeude_wohnungs_register; if desired, the feature ID can be transferred to the feature endpoint of the specialist layer ch.bfs.gebaeude_wohnungs_register.

Specific documentation for this topic: [Search | \*.geo.admin.ch](https://docs.geo.admin.ch/access-data/search.html#request-details)

### [2025-11-12] Incident with Service Stac

#### [2025-11-12 19:15] Disruption of Service Stac - Resolved

The root cause that led to the outage of STAC API could be identified and resolved. The problem was a
misconfigration of database logging that was done earlier today
that led to a rapid increase in log volume and eventually resulted in full disk of the database cluster. Disk
space has been increased and the logging configuration change rolled back.

STAC API is functioning normal again.

#### [2025-11-12 19:15] Disruption of Service Stac

The STAC API on data.geo.admin.ch is currently unavailable. We're investigating the cause and will give an update later tonight.

### [2025-07-02] Incident with Printing

#### [2025-07-03 10:00] Incident Resolved

An update to map.geo.admin.ch made on July 2, 2025 caused a temporarily disruption to the system's printing service.
This resulted in a problem with the browser cache storing the information.
The issue was resolved on the morning of Thursday, July 3, 2025.

However, all users who used the print service at least once during this time period must clear their cache.
We have prepared simple instructions for each browser to help you do this:

FIREFOX

- Go to the Firefox menu (three horizontal lines), select "Settings" and then "Privacy & Security."
- Under "Cookies and website data," click "Clear data."
- Select "Temporarily cached files and folders" and "cookies and site data" and then click "Clear."

GOOGLE CHROME

- Click on the three dots (menu) in the upper right corner
- Select "More tools" and then "Clear browser data"
- In the new window, select the time period "All time" and activate "Cached images and files"
- Click on "Clear data"

EDGE

- Click on the three dots (menu) in the upper right corner and select "Settings."
- Go to the "Privacy, search, and services" section and click on "Clear browser data" and then
  on "Choose what to clear."
- Select time range: Select the time range for which you want to clear the cache (e.g., "Last hour," "Last 24 hours," "All time").
- Select items. Make sure the "Cached images and files" checkbox is selected
- Delete: Click the "Clear now" button to clear the cache

SAFARI

- In Safari, go to "Settings" > "Advanced" and enable "Show Develop menu in menu bar."
- Click on ‘Develop’ in the menu and then on "Empty Cache."

#### [2025-07-02 16:00] Incident Detected

The printing functionality of map.geo.admin.ch is currently unavailable.
We are analysing the problem and keep you updated on this page.

### [2025-04-30] Incident with WMS/WMTS

#### [2025-05-06] Root Cause Analysis

On the 30th of April and 1st of May, the WMS service and WMTS service provided by geo.admin.ch were restricted or unavailable, which also affected the print function in the map viewer.

Our specialists were able to identify the cause after just over a day.
A routine update of a computing cluster that we carried out in the cloud, even though all routine tests had been successful, led to unexpected problems accessing certain file systems due to the rollout of new system libraries.
This primarily resulted in a large number of our WMS layers becoming unavailable.
The problem was resolved by our specialists by rolling out new system components on the afternoon of 1 May.

We apologise for any inconvenience caused.

Thank you for your understanding and patience.

#### [2025-05-01, 16:00] Incident Resolved

The disruption has been resolved.

All services on \*geo.admin.ch are now available as usual.

We thank you for your understanding and patience.

#### [2025-05-01, 12:00] Update

No change since the update at 9:25 a.m.
We are continuing to work intensively to resolve the problem.

The next update will be provided today at around 4 p.m. or as soon as the disruption has been resolved.

We apologise for any inconvenience caused and thank you in advance for your patience.

#### [2025-05-01, 09:25] Update

The extent of the disruption has been reduced in the meantime.
Certain WMS layers and the printing service are still affected.
No other services provided by \*geo.admin.ch are affected. We are continuing to work intensively to resolve the problem.

The next update will be provided today at around 12 noon or as soon as the disruption has been resolved.

We apologise for any inconvenience caused and thank you in advance for your patience.

#### [2025-04-30, 16:00] Update

The disruption to the WMS, WMTS and print services is still ongoing.
No other services provided by \*geo.admin.ch are affected.
We are working intensively to resolve the problem.

The next update will be provided tomorrow, 1 May, at 9 a.m. or as soon as the disruption has been resolved.

We apologise for any inconvenience caused and thank you in advance for your patience.

#### [2025-04-30, 12:00] Update

The disruption to WMS and WMTS services is still ongoing.
We are continuing to work hard to resolve the issue.

The next update will be provided today at around 4 p.m. or as soon as the disruption has been resolved.

We apologise for any inconvenience caused and thank you in advance for your patience.

#### [2025-04-30, 10:00] Incident Detected

We are currently experiencing some problems with our WMS and WMTS services, which we are analysing and will resolve as quickly as possible.
The duration of the disruption is still unknown.
We will keep you updated on this page.

The next update will be provided today at around 12 noon or as soon as the disruption has been resolved.

We apologise for any inconvenience caused and thank you in advance for your patience.
