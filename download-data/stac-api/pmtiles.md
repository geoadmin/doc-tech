# Offline Tiles (PMTiles)

The Web Mercator tiles of the national maps and of SWISSIMAGE are available as [PMTiles](https://docs.protomaps.com/pmtiles/) archives for offline use.
A PMTiles archive is a single file that holds all tiles of a layer together with an index.
You can download the whole archive or only the tiles of a region.

| Collection                      | Asset                                            | Size   |
| ------------------------------- | ------------------------------------------------ | ------ |
| `ch.swisstopo.pixelkarte-farbe` | `ch.swisstopo.pixelkarte-farbe_3857_0.5.pmtiles` | 78 GB  |
| `ch.swisstopo.pixelkarte-grau`  | `ch.swisstopo.pixelkarte-grau_3857_0.5.pmtiles`  | 72 GB  |
| `ch.swisstopo.swissimage`       | `ch.swisstopo.swissimage_3857_0.5.pmtiles`       | 230 GB |

All archives contain JPEG tiles in Web Mercator (EPSG:3857), zoom levels 1 to 18, for Switzerland and its surroundings.
The asset URL follows the usual pattern, for example:

```
https://data.geo.admin.ch/ch.swisstopo.pixelkarte-farbe/pixelkarte-farbe/ch.swisstopo.pixelkarte-farbe_3857_0.5.pmtiles
```

::: warning
The archives are meant for offline use and are a yearly snapshot, replaced with the next delivery.
For maps in online applications, use the [WMTS](/visualize-data/wmts.md) service:
its tiles are cached, kept up to date and served with a much higher capacity.
:::

## Download a region

The [pmtiles command line tool](https://github.com/protomaps/go-pmtiles) extracts a region into a smaller archive.
It downloads only the tiles inside the bounding box (longitude/latitude, WGS 84), for example the city of Bern:

```bash
pmtiles extract \
    https://data.geo.admin.ch/ch.swisstopo.pixelkarte-farbe/pixelkarte-farbe/ch.swisstopo.pixelkarte-farbe_3857_0.5.pmtiles \
    bern.pmtiles --bbox=7.38,46.92,7.48,46.98
```

Use `--maxzoom` to leave out the most detailed zoom levels and get a smaller file.

## Download the whole archive

Download the asset like any other file.
With `curl`, `-C -` resumes an interrupted download:

```bash
curl -C - -O \
    https://data.geo.admin.ch/ch.swisstopo.pixelkarte-farbe/pixelkarte-farbe/ch.swisstopo.pixelkarte-farbe_3857_0.5.pmtiles
```

## Use the archive

`pmtiles show bern.pmtiles` prints the header and metadata of an archive.

To serve the archive locally as XYZ tiles, readable in QGIS and other GIS software, use `pmtiles serve`.
It serves every `.pmtiles` file in the given folder:

```bash
pmtiles serve /path/to/folder --interface=127.0.0.1 --port=8080
```

Then add an XYZ tiles connection in QGIS with this URL, where `bern` is the file name without `.pmtiles`:

```
http://localhost:8080/bern/{z}/{x}/{y}.jpg
```

Other tile servers that read local PMTiles files work as well.

In web applications, [pmtiles.js](https://github.com/protomaps/PMTiles/tree/main/js) reads a local archive that the user selects (`FileSource`), without a server.
