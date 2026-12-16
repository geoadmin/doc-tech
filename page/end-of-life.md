---
previewTitle: 'Announcements with data release 2026-12-16'
previewContent: 'Detail information and updates about upcoming changes'
---

# End-of-Life

Announcements of changes in our systems and in our provided data sets, latest first.

## [2026-12-16] Announcements with data release 2026-12-16

- the layers _ch.swisstopo.swisseo_s2-sr_v100_, _ch.swisstopo.swisseo_vhi_v100_ and _ch.swisstopo.swisseo_vhi_v100_vegetation_ will be removed from chsdi and stac services with the release of February 10th 2027 and replaced by the following second generation layers from the swisseo-series: _ch.swisstopo.swisseo_s2-sr_v200_, _ch.swisstopo.swisseo_vhi_v200_ and _ch.swisstopo.swisseo_vhi_v200_vegetation_, which are now available on chsdi services.
- the layer _ch.swisstopo.rapidmapping_ will be removed from service wms and data.geo.admin.ch with the release of February 10th 2027. It will be fully replaced by the stac data collection _ch.swisstopo.spezialbefliegungen_. For further information please consult [rapidmapping.admin.ch](https://www.swisstopo.admin.ch/en/service-rapid-mapping).
- the .gdb.zip (file-geodatabase) and .shp.zip (shapefile) assets of the collections _ch.astra.mountainbikeland_, _ch.astra.skatingland_, _ch.astra.veloland_ and _ch.astra.wanderland_ have been removed from service stac as previously announced. Please use the new .gpkg (ogc geopackage) assets instead.
- as previously announced the JSON download of _ch.bfe.ladestellen-elektromobilitaet_ available via opendata.swiss and directly via data.geo.admin.ch has been removed and replaced by the API endpoints available here at [Recharge-my-car.ch API](https://www.bfe.admin.ch/en/recharge-my-car-api). For further information please contact [ich-tanke-strom@bfe.admin.ch](mailto:ich-tanke-strom@bfe.admin.ch).
- the layer _ch.bafu.alpweiden-herdenschutzhunde_ has been replaced by a new layer _ch.bafu.alpweiden-mit_herdenschutzhunden_ with this release. It's currently still available with it's data status frozen from spring 2026, but will be removed from chsdi services (especially also WMTS) with the release of February 10th 2027. The new layer _ch.bafu.alpweiden-mit_herdenschutzhunden_ is continuously updated automatically and therefore available via mapviewer, WMS, API and STAC, but not via WMTS.
- as previously announced the layer _ch.swisstopo.geologie-geocover_ will be removed with a later release. It's being substituted by 6 new layers representing swisstopo's product [swissGEOCOVER2D](https://www.swisstopo.admin.ch/en/geological-model-2d-geocover). These new layers are now available (see releasenotes).
- as previously announced the layer _ch.swisstopo.geologie-spezialkarten_schweiz_vector.metadata_ will be removed from chsdi services with a release in 2027.
- the following attributes of the layer _ch.bafu.typisierung-fliessgewaesser_ will be removed from chsdi services with the release of February 10th 2027: ibchqregim, ibch_corr, quali_d and quali_f.
- the data collections _ch.swisstopo.landeskarte-farbe_winter_10_, _ch.swisstopo.landeskarte-farbe_winter_100_, _ch.swisstopo.landeskarte-farbe_winter_1000_, _ch.swisstopo.landeskarte-farbe_winter_200_, _ch.swisstopo.landeskarte-farbe_winter_25_, _ch.swisstopo.landeskarte-farbe_winter_50_ and _ch.swisstopo.landeskarte-farbe_winter_500_ will be removed from service stac during 2027. They will be replaced by new swiss map raster collections such as the initially available _ch.swisstopo.swiss-map-raster25_ as part of a step by step reorganization of the swiss map raster product series of swisstopo.
- the monthly global radiation data from meteoswiss available as file download [here](https://data.geo.admin.ch/ch.meteoschweiz.globalstrahlung-monatlich/) will be removed with the release of February 10th 2027. Please use the corresponding data from the ogd collection [ch.meteoschweiz.ogd-satellite-derived-grid](https://data.geo.admin.ch/browser/index.html#/collections/ch.meteoschweiz.ogd-satellite-derived-grid)

## [2026-12-16] Breaking change: identify returns the most recent year of time-enabled layers by default

With the release of February 10th 2027, the default behaviour of the [identify endpoint](/access-data/identify-features.md) changes for time-enabled layers, i.e. layers with data for several years, such as _ch.swisstopo.swissboundaries3d-gemeinde-flaeche.fill_ or _ch.astra.unfaelle-personenschaeden_alle_.

- **Today:** a request without the `timeInstant` parameter returns the features of all years.
- **From February 10th 2027:** a request without the `timeInstant` parameter returns only the features of the most recent year of each time-enabled layer (e.g. the municipal boundaries of the most recent year instead of all years since 1850).

For example, identifying the municipal boundaries at a point in Puidoux:

```bash
curl "https://api3.geo.admin.ch/rest/services/ech/MapServer/identify?geometryType=esriGeometryPoint&geometry=2548945.5,1147956&sr=2056&tolerance=0&layers=all:ch.swisstopo.swissboundaries3d-gemeinde-flaeche.fill&returnGeometry=false"
```

- **Today:** 177 features, one for each year from 1850 to 2026.
- **From February 10th 2027:** 1 feature, the municipal boundary of the most recent year (2026).

To keep receiving the features of all years, add `timeInstant=all` to your requests. The value `all` is already accepted today and returns the same result as leaving `timeInstant` out, so you can adapt your requests now, ahead of the change. Requests with a year, e.g. `timeInstant=2020`, are not affected.

```bash
curl "https://api3.geo.admin.ch/rest/services/ech/MapServer/identify?geometryType=esriGeometryPoint&geometry=2548945.5,1147956&sr=2056&tolerance=0&layers=all:ch.swisstopo.swissboundaries3d-gemeinde-flaeche.fill&returnGeometry=false&timeInstant=all"
```

Note that `timeInstant=all` can return large responses, especially with geometries (e.g. one municipal boundary polygon for every year since 1850 at a single point). Prefer the new default or a specific year where possible, and only use `all` if you need the whole time series.

Additionally, each feature of a time-enabled layer will contain a `timeInstant` field with the applied filter: the year (e.g. `"timeInstant": 2026`) or `"all"`.

Requests to layers that are not time-enabled are not affected.

## [2026-11-25] Announcement concerning download of ch.bfe.ladestellen-elektromobilitaet

- The current JSON download available via opendata.swiss and directly via data.geo.admin.ch will be removed by or shortly after the chsdi release of December 16th 2026 and replaced by the API endpoints available here at [Recharge-my-car.ch API](https://www.bfe.admin.ch/en/recharge-my-car-api). For further information please contact [ich-tanke-strom@bfe.admin.ch](mailto:ich-tanke-strom@bfe.admin.ch)

## [2026-11-19] Announcement regarding GeoCover

- as previously announced the layer _ch.swisstopo.geologie-geocover_ will be removed from chsdi services with the release of December 16th 2026. It's substituted by the following 6 layers of swisstopo's product [swissGEOCOVER2D](https://www.swisstopo.admin.ch/en/geological-model-2d-geocover), which are already available:
  - _ch.swisstopo.geologie-swissgeocover2d_bedrock_
  - _ch.swisstopo.geologie-swissgeocover2d_lines_
  - _ch.swisstopo.geologie-swissgeocover2d_points_
  - _ch.swisstopo.geologie-swissgeocover2d_surfaces_
  - _ch.swisstopo.geologie-swissgeocover2d_tecto_lines_
  - _ch.swisstopo.geologie-swissgeocover2d_unconsolidated_

## [2026-10-28] Announcements with data release 2026-10-28

- the layers _ch.swisstopo.swisseo_s2-sr_v100_, _ch.swisstopo.swisseo_vhi_v100_ and _ch.swisstopo.swisseo_vhi_v100_vegetation_ will be removed from chsdi and stac services by the end of 2026 and replaced by the following second generation layers from the swisseo-series: _ch.swisstopo.swisseo_s2-sr_v200_, _ch.swisstopo.swisseo_vhi_v200_ and _ch.swisstopo.swisseo_vhi_v200_vegetation_
- the layer _ch.swisstopo.rapidmapping_ will be removed from service wms and data.geo.admin.ch with the release of February 10th 2027. It will be fully replaced by the stac data collection _ch.swisstopo.spezialbefliegungen_. For further information please consult [rapidmapping.admin.ch](https://www.swisstopo.admin.ch/en/service-rapid-mapping)
- the .gdb.zip (file-geodatabase) and .shp.zip (shapefile) assets of the collections _ch.astra.mountainbikeland_, _ch.astra.skatingland_, _ch.astra.veloland_ and _ch.astra.wanderland_ will be removed soon from service stac. Please use the new .gpkg (ogc geopackage) assets instead
- the following layers have been removed from chsdi services as previously announced:
  - _ch.bfe.energiestaedte-2000watt-areale_
  - _ch.swisstopo.geologie-felslabore_
  - _ch.swisstopo.geologie-geoevents_anfrage_
  - _ch.swisstopo.geologie-geoevents_demnaechst_
  - _ch.swisstopo.geologie-geologische_3dmodelle_
  - _ch.swisstopo.geologie-geomol-temperaturverteilung_500_
  - _ch.swisstopo.geologie-geomol-temperaturverteilung_1000_
  - _ch.swisstopo.geologie-geomol-temperaturverteilung_1500_
  - _ch.swisstopo.geologie-geomol-temperaturverteilung_2000_
  - _ch.swisstopo.geologie-geomol-temperaturverteilung_3000_
  - _ch.swisstopo.geologie-geomol-temperaturverteilung_4000_
  - _ch.swisstopo.geologie-geomol-temperatur_top_muschelkalk_
  - _ch.swisstopo.geologie-geomol-temperatur_top_omalm_
  - _ch.swisstopo.geologie-geomol-temperatur_top_omm_
- the following data collections have been removed from service stac as previously announced:
  - _ch.bfs.betriebszaehlungen-arbeitsstaetten_
  - _ch.bfs.betriebszaehlungen-beschaeftigte_vollzeitaequivalente_
  - _ch.bfs.volkszaehlung-gebaeudestatistik_gebaeude_
  - _ch.bfs.volkszaehlung-gebaeudestatistik_wohnungen_
  - _ch.bfs.volkszaehlung-bevoelkerungsstatistik_einwohner_
- the layer _ch.bafu.alpweiden-herdenschutzhunde_ has been replaced by a new layer _ch.bafu.alpweiden-mit_herdenschutzhunden_ with this release. It's currently still available with it's data status frozen from spring 2026, but will be removed from chsdi services (especially also WMTS) with a later release. The new layer _ch.bafu.alpweiden-mit_herdenschutzhunden_ is continuously updated automatically and therefore available via mapviewer, WMS, API and STAC, but not via WMTS.
- as previously announced the layer _ch.swisstopo.geologie-geocover_ will be removed with a later release. It's being substituted by 6 new layers representing swisstopo's product [swissGEOCOVER2D](https://www.swisstopo.admin.ch/en/geological-model-2d-geocover). These new layers are now available (see releasenotes).
- as previously announced the layer _ch.swisstopo.geologie-spezialkarten_schweiz_vector.metadata_ will be removed from chsdi services with the release of December 16th 2026

## [2026-09-15] Announcement regarding BFS collections

- The data collections _ch.bfs.volkszaehlung-gebaeudestatistik_gebaeude_ and _ch.bfs.volkszaehlung-gebaeudestatistik_wohnungen_ have been reorganized and replaced by a new data collection _ch.bfs.statistik-gebaeude_wohnungen_. They will therefore soon be removed from service STAC while the corresponding layers in mapviewer, WM(T)S and API stay in place.

## [2026-08-26] Announcements with data release 2026-08-26

- the new layer _ch.bfe.energiestaedte-nachhaltige_areale_ has now been published with this release. As previously announced the layer _ch.bfe.energiestaedte-2000watt-areale_ will be removed from chsdi services with the release of October 28th.
- the layer _ch.bafu.alpweiden-herdenschutzhunde_ has been replaced by a new layer _ch.bafu.alpweiden-mit_herdenschutzhunden_ with this release. It's currently still available with it's data status frozen from spring 2026, but will be removed from chsdi services (especially also WMTS) with a later release. The new layer _ch.bafu.alpweiden-mit_herdenschutzhunden_ is continuously updated automatically and therefore available via mapviewer, WMS, API and STAC, but not via WMTS.
- as previously announced the layer _ch.swisstopo.geologie-geocover_ will be removed with a later release. It's being substituted by 6 new layers representing swisstopo's product [swissGEOCOVER2D](https://www.swisstopo.admin.ch/en/geological-model-2d-geocover). These new layers are now available (see releasenotes).
- The data collections _ch.bfs.betriebszaehlungen-arbeitsstaetten_, _ch.bfs.betriebszaehlungen-beschaeftigte_vollzeitaequivalente_ and _ch.bfs.volkszaehlung-bevoelkerungsstatistik_einwohner_ have been replaced by 2 new data collections _ch.bfs.betriebszaehlungen_ and _ch.bfs.statistik-bevoelkerung_haushalte_. They will therefore soon be removed from service STAC while the corresponding layers in mapviewer, WM(T)S and API stay in place.
- after some symbology changes on the 8 _ch.bazl.laermbelastungskataster-zivilflugplaetze*_ layers the corresponding WMS layer group had to be removed due to technical reasons.

## [2026-07-27] Planned removal of layer ch.bfe.energiestaedte-2000watt-areale

The layer _ch.bfe.energiestaedte-2000watt-areale_ will be removed from chsdi services with the release of October 28th. The layer will be replaced by a new layer, _ch.bfe.energiestaedte-nachhaltige_areale_, which will presumably be published with the release of August 26th.

## [2026-07-23] Changes on collection ch.blw.landwirtschaftliche-zonengrenzen

- the collection _ch.blw.landwirtschaftliche-zonengrenzen_ now offers a new [Geopackage](https://data.geo.admin.ch/browser/index.html#/collections/ch.blw.landwirtschaftliche-zonengrenzen/items/landwirtschaftliche-zonengrenzen?.language=en&.asset=asset-landwirtschaftliche-zonengrenzen_2056-gpkg) asset, besides the [INTERLIS](https://data.geo.admin.ch/browser/index.html#/collections/ch.blw.landwirtschaftliche-zonengrenzen/items/landwirtschaftliche-zonengrenzen?.language=en&.asset=asset-landwirtschaftliche-zonengrenzen_2056-xtf-zip) transfer format
- the other existing assets on this collection ([File Geodatabase](https://data.geo.admin.ch/browser/index.html#/collections/ch.blw.landwirtschaftliche-zonengrenzen/items/landwirtschaftliche-zonengrenzen?.language=en&.asset=asset-landwirtschaftliche-zonengrenzen_2056-gdb-zip) and [Shapefile](https://data.geo.admin.ch/browser/index.html#/collections/ch.blw.landwirtschaftliche-zonengrenzen/items/landwirtschaftliche-zonengrenzen?.language=en&.asset=asset-landwirtschaftliche-zonengrenzen_2056-shp-zip)) are deprecated and will be removed soon

## [2026-07-01] Reorganization of some MeteoSwiss collections, decommissions Swiss Geological Survey

- MeteoSwiss has reorganized the data downloads for climate normals and hail hazard data. With that the following previous data collections are outdated and will therefore be decommissioned soon, while the corresponding maps on mapviewer and the portrayal services remain published:

| Previous data collection (deprecated!)                              | New data collection                      |                                                                                                                                                                                    New data assets/formats                                                                                                                                                                                     |
| :------------------------------------------------------------------ | :--------------------------------------- | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------: |
| _ch.meteoschweiz.hagelgefaehrdung-korngroesse_100_jahre_            | ch.meteoschweiz.ogd-radar-derived-grid   | [NetCDF](https://data.geo.admin.ch/ch.meteoschweiz.ogd-radar-derived-grid/archive-ch/ogd-radar-derived-grid-archive.returnperiod100yleha1_ch01r.swiss.lv95_20020101000000_20020101000000.nc) / [COG TIFF](https://data.geo.admin.ch/ch.meteoschweiz.ogd-radar-derived-grid/archive-ch/ogd-radar-derived-grid-archive.returnperiod100yleha1_ch01r.swiss.lv95_20020101000000_20020101000000.tif) |
| _ch.meteoschweiz.hagelgefaehrdung-korngroesse_10_jahre_             | ch.meteoschweiz.ogd-radar-derived-grid   | [NetCDF](https://data.geo.admin.ch/ch.meteoschweiz.ogd-radar-derived-grid/archive-ch/ogd-radar-derived-grid-archive.returnperiod010yleha1_ch01r.swiss.lv95_20020101000000_20020101000000.nc) / [COG TIFF](https://data.geo.admin.ch/ch.meteoschweiz.ogd-radar-derived-grid/archive-ch/ogd-radar-derived-grid-archive.returnperiod010yleha1_ch01r.swiss.lv95_20020101000000_20020101000000.tif) |
| _ch.meteoschweiz.hagelgefaehrdung-korngroesse_20_jahre_             | ch.meteoschweiz.ogd-radar-derived-grid   | [NetCDF](https://data.geo.admin.ch/ch.meteoschweiz.ogd-radar-derived-grid/archive-ch/ogd-radar-derived-grid-archive.returnperiod020yleha1_ch01r.swiss.lv95_20020101000000_20020101000000.nc) / [COG TIFF](https://data.geo.admin.ch/ch.meteoschweiz.ogd-radar-derived-grid/archive-ch/ogd-radar-derived-grid-archive.returnperiod020yleha1_ch01r.swiss.lv95_20020101000000_20020101000000.tif) |
| _ch.meteoschweiz.hagelgefaehrdung-korngroesse_50_jahre_             | ch.meteoschweiz.ogd-radar-derived-grid   | [NetCDF](https://data.geo.admin.ch/ch.meteoschweiz.ogd-radar-derived-grid/archive-ch/ogd-radar-derived-grid-archive.returnperiod050yleha1_ch01r.swiss.lv95_20020101000000_20020101000000.nc) / [COG TIFF](https://data.geo.admin.ch/ch.meteoschweiz.ogd-radar-derived-grid/archive-ch/ogd-radar-derived-grid-archive.returnperiod050yleha1_ch01r.swiss.lv95_20020101000000_20020101000000.tif) |
| _ch.meteoschweiz.klimanormwerte-niederschlag_1961_1990_             | ch.meteoschweiz.ogd-climate-normals-grid |                        [NetCDF](https://data.geo.admin.ch/ch.meteoschweiz.ogd-climate-normals-grid/ch/ogd-climate-normals-grid.rnormy6190_ch01r.swiss.lv95_19610101000000_19610101000000.nc) / [COG TIFF](https://data.geo.admin.ch/ch.meteoschweiz.ogd-climate-normals-grid/ch/ogd-climate-normals-grid.rnormy6190_ch01r.swiss.lv95_19610101000000_19610101000000.tif)                        |
| _ch.meteoschweiz.klimanormwerte-niederschlag_aktuelle_periode_      | ch.meteoschweiz.ogd-climate-normals-grid |                        [NetCDF](https://data.geo.admin.ch/ch.meteoschweiz.ogd-climate-normals-grid/ch/ogd-climate-normals-grid.rnormy9120_ch01r.swiss.lv95_19910101000000_19910101000000.nc) / [COG TIFF](https://data.geo.admin.ch/ch.meteoschweiz.ogd-climate-normals-grid/ch/ogd-climate-normals-grid.rnormy9120_ch01r.swiss.lv95_19910101000000_19910101000000.tif)                        |
| _ch.meteoschweiz.klimanormwerte-sonnenscheindauer_1961_1990_        | ch.meteoschweiz.ogd-climate-normals-grid |                        [NetCDF](https://data.geo.admin.ch/ch.meteoschweiz.ogd-climate-normals-grid/ch/ogd-climate-normals-grid.snormy6190_ch01r.swiss.lv95_19610101000000_19610101000000.nc) / [COG TIFF](https://data.geo.admin.ch/ch.meteoschweiz.ogd-climate-normals-grid/ch/ogd-climate-normals-grid.snormy6190_ch01r.swiss.lv95_19610101000000_19610101000000.tif)                        |
| _ch.meteoschweiz.klimanormwerte-sonnenscheindauer_aktuelle_periode_ | ch.meteoschweiz.ogd-climate-normals-grid |                        [NetCDF](https://data.geo.admin.ch/ch.meteoschweiz.ogd-climate-normals-grid/ch/ogd-climate-normals-grid.snormy9120_ch01r.swiss.lv95_19910101000000_19910101000000.nc) / [COG TIFF](https://data.geo.admin.ch/ch.meteoschweiz.ogd-climate-normals-grid/ch/ogd-climate-normals-grid.snormy9120_ch01r.swiss.lv95_19910101000000_19910101000000.tif)                        |
| _ch.meteoschweiz.klimanormwerte-temperatur_1961_1990_               | ch.meteoschweiz.ogd-climate-normals-grid |                        [NetCDF](https://data.geo.admin.ch/ch.meteoschweiz.ogd-climate-normals-grid/ch/ogd-climate-normals-grid.tnormy6190_ch01r.swiss.lv95_19610101000000_19610101000000.nc) / [COG TIFF](https://data.geo.admin.ch/ch.meteoschweiz.ogd-climate-normals-grid/ch/ogd-climate-normals-grid.tnormy6190_ch01r.swiss.lv95_19610101000000_19610101000000.tif)                        |
| _ch.meteoschweiz.klimanormwerte-temperatur_aktuelle_periode_        | ch.meteoschweiz.ogd-climate-normals-grid |                        [NetCDF](https://data.geo.admin.ch/ch.meteoschweiz.ogd-climate-normals-grid/ch/ogd-climate-normals-grid.tnormy9120_ch01r.swiss.lv95_19910101000000_19910101000000.nc) / [COG TIFF](https://data.geo.admin.ch/ch.meteoschweiz.ogd-climate-normals-grid/ch/ogd-climate-normals-grid.tnormy9120_ch01r.swiss.lv95_19910101000000_19910101000000.tif)                        |

- The layer _ch.swisstopo.geologie-geocover_ will be decommissioned later in 2026 (substituted by a new product consisting of 6 new layers)
- The following layers from Swiss Geological Survey will be removed from all FSDI services with the release of October 7th 2026:
  - _ch.swisstopo.geologie-felslabore_
  - _ch.swisstopo.geologie-geoevents_anfrage_
  - _ch.swisstopo.geologie-geoevents_demnaechst_
  - _ch.swisstopo.geologie-geologische_3dmodelle_
  - _ch.swisstopo.geologie-geomol-temperaturverteilung_500_
  - _ch.swisstopo.geologie-geomol-temperaturverteilung_1000_
  - _ch.swisstopo.geologie-geomol-temperaturverteilung_1500_
  - _ch.swisstopo.geologie-geomol-temperaturverteilung_2000_
  - _ch.swisstopo.geologie-geomol-temperaturverteilung_3000_
  - _ch.swisstopo.geologie-geomol-temperaturverteilung_4000_
  - _ch.swisstopo.geologie-geomol-temperatur_top_muschelkalk_
  - _ch.swisstopo.geologie-geomol-temperatur_top_omalm_
  - _ch.swisstopo.geologie-geomol-temperatur_top_omm_
- The following layer from Swiss Geological Survey will be removed from all FSDI services with the release of December 16th 2026:
  - _ch.swisstopo.geologie-spezialkarten_schweiz_vector.metadata_

## [2026-04-10] Changes on available data formats in ch.bfs.generalisierte-grenzen_agglomerationen_g1

The data collection _ch.bfs.generalisierte-grenzen_agglomerationen_g1_ offers various assets/geodata formats for download: The assets for CSV (.csv.zip), File Geodatabase (.gdb.zip) and Google KMZ (.kmz.zip) will be deprecated soon and replaced by 2 new assets for OGC Geopackage (.gpkg) and geoJSON (.geojson), while the Shapefile assets (.shp.zip) will remain available

## [2026-02-26] Migration of STAC collections ch.blw.ursprungsbezeichnungen\* and change on ch.bafu.gewaesserschutz-nawa with release of March 18th 2026

- New collection _ch.blw.ursprungsbezeichnungen_. This collection replaces the following five existing collections:
  - _ch.blw.ursprungsbezeichnungen-fleisch_
  - _ch.blw.ursprungsbezeichnungen-kaese_
  - _ch.blw.ursprungsbezeichnungen-konditoreiwaren_
  - _ch.blw.ursprungsbezeichnungen-pflanzen_
  - _ch.blw.ursprungsbezeichnungen-spirituosen_
- Changes on items in _ch.bafu.gewaesserschutz-nawa_. The existing item _gewaesserschutz-nawa_ will be replaced by the following two new items due to contentual changes and differing temporal extents:
  - _gewaesserschutz-nawa_biologie_
  - _gewaesserschutz-nawa_chemie_

## [2026-02-04] Removal of layer ch.bakom.mobilnetz-2g

The layer ch.bakom.mobilnetz-2g has been removed from chsdi services as previously announced.

## [2026-01-13] Removal of assets ch.bazl.luftfahrthindernis

The assets _luftfahrthindernis_4326.csv.zip_, _luftfahrthindernis_simplified_4326.csv.zip_ and _luftfahrthindernis_simplified_4326.kmz_ of the data collection ch.bazl.luftfahrthindernis have been removed from service STAC as previously announced and coordinated with FOCA as data provider.
The asset _luftfahrthindernis_4326.aixm_ has been replaced by a new zipped asset _luftfahrthindernis_4326.aixm.zip_ with the same step, while the asset _luftfahrthindernis_4326.kmz_ persists

## [2025-12-17] Removal of layer ch.bfe.komo-projekte, announcement of removal ch.bakom.mobilnetz-2g

The layer _ch.bfe.komo-projekte_ has been removed from chsdi services as previously announced.
The layer ch.bakom.mobilnetz-2g will be removed from chsdi services with the release of February 4th 2026.

## [2025-11-12] Planned removal of layer ch.bfe.komo-projekte

The layer _ch.bfe.komo-projekte_ will be removed from chsdi services with the release of December 17th.

## [2025-11-12] Removal of some BAFU layers, Siegfried layers and ch.swisstopo.schneeschuhwandern

The layers _ch.bafu.flora-verbreitungskarten_, _ch.bafu.gefahren-basiskarte_, _ch.bafu.karst-ausdehnung_grundwasservorkommen_, _ch.bafu.karst-einzugsgebiete_, _ch.bafu.karst-einzugsgebietseinheiten_, _ch.bafu.karst-quellen_schwinden_, _ch.bafu.karst-unterirdische_fliesswege_, _ch.swisstopo.hiks-siegfried-ta25.metadata_, _ch.swisstopo.hiks-siegfried-ta50.metadata_ and _ch.swisstopo.schneeschuhwandern_ have been removed from chsdi services as previously announced.

## [2025-11-12] Removal of layer ch.bazl.intrinsisches-bodenrisiko_sora

The layer _ch.bazl.intrinsisches-bodenrisiko_sora_ has been removed from chsdi services, since it is replaced by the 2 new layers _ch.bazl.intrinsisches-bodenrisiko_sora_100_ and _ch.bazl_._intrinsisches-bodenrisiko_sora_200_ from now on.

## [2025-11-12] Removal of Atom Feed / Open Search Download Service

The INSPIRE ATOM/OS download service has been removed from the chsdi services as previously announced.
The INSPIRE datasets ([ch.swisstopo.swissboundaries3d.inspire](https://data.geo.admin.ch/browser/index.html#/collections/ch.swisstopo.swissboundaries3d.inspire) and [ch.swisstopo.swissnames3d.inspire](https://data.geo.admin.ch/browser/index.html#/collections/ch.swisstopo.swissnames3d.inspire)) stay available for download via the STAC API.

## [2025-10-08] Planned removal of Atom Feed / Open Search Download Service

The [INSPIRE Atom Feed / Open Search download service](https://api3.geo.admin.ch/services/sdiservices.html#atom-feed-open-search-download-service) at [https://atom.geo.admin.ch/inspire/service.xml](https://atom.geo.admin.ch/inspire/service.xml) will be removed with the data release of November 12th 2025.
The INSPIRE datasets ([ch.swisstopo.swissboundaries3d.inspire](https://data.geo.admin.ch/browser/index.html#/collections/ch.swisstopo.swissboundaries3d.inspire) and [ch.swisstopo.swissnames3d.inspire](https://data.geo.admin.ch/browser/index.html#/collections/ch.swisstopo.swissnames3d.inspire)) are now available for download via the STAC API.

## [2024-09-25] Planned removal of vector tile styles

As already announced [in the release notes of May 2024](/releases/20240515), the old vector tiles styles are no longer going to be maintained from mid-January 2025.
They will be definitively decommissioned in autumn 2026.
This includes the styles with worldwide coverage

- `ch.swisstopo.leichte-basiskarte.vt`
- `ch.swisstopo.leichte-basiskarte-imagery.vt`
- `ch.swisstopo.leichte-basiskarte_world.vt`
- `ch.swisstopo.leichte-basiskarte-imagery_world.vt`

and the referenced vector tileset

- `ch.swisstopo.leichte-basiskarte.vt`

If you use one of these resources in your application, we ask that you replace it with the corresponding new variant.
The following table shows the mapping from the old to the new resource:

| Old (no longer available from January 2025)      | New                                  | Type           |
| ------------------------------------------------ | ------------------------------------ | -------------- |
| ch.swisstopo.leichte-basiskarte.vt               | ch.swisstopo.lightbasemap.vt         | Style          |
| ch.swisstopo.leichte-basiskarte-imagery.vt       | ch.swisstopo.imagerybasemap.vt       | Style          |
| ch.swisstopo.leichte-basiskarte_world.vt         | ch.swisstopo.lightbasemap_world.vt   | Style          |
| ch.swisstopo.leichte-basiskarte-imagery_world.vt | ch.swisstopo.imagerybasemap_world.vt | Style          |
| ch.swisstopo.leichte-basiskarte.vt               | ch.swisstopo.base.vt                 | Vector Tileset |

For further information, see also see [Vector Tiles Service](https://www.geo.admin.ch/en/vector-tiles-service-available-services-and-data).
