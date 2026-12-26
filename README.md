# GEE Sample Scripts

A growing collection of small, runnable Google Earth Engine examples by Moulay Anwar Sounny-Slitine. Each script is self-contained, commented step by step, and written for teaching and reuse directly in the Earth Engine Code Editor.

## Contents

- `dem-hillshade.js` — Loads SRTM elevation (`USGS/SRTMGL1_003`), computes hillshade with `ee.Terrain.hillshade`, displays both over the Atlas Mountains near Marrakech, and prints elevation min/max.
- `landsat-ndvi.js` — Builds a growing-season Landsat 8/9 Collection 2 surface reflectance median composite over the Haouz plain near Marrakech, computes NDVI from `SR_B5` and `SR_B4`, and prints NDVI min/max.
- `sentinel2-composite.js` — Filters harmonized Sentinel-2 surface reflectance (`COPERNICUS/S2_SR_HARMONIZED`), masks clouds and shadows using the `SCL` band, and displays a true-color median composite over Strasbourg, France.
- `chirps-rainfall.js` — Sums one year of daily CHIRPS precipitation (`UCSB-CHG/CHIRPS/DAILY`), maps the annual total with a blue palette, and prints the mean annual rainfall over the Mekerra Wadi watershed in Algeria.
- `worldcover-landcover.js` — Clips ESA WorldCover 2021 (`ESA/WorldCover/v200`) to Strasbourg, displays standard land-cover class colors, and prints the area in km² of each class using a grouped reducer.
- `export-image.js` — Minimal example showing how to clip SRTM elevation to a rectangle and queue a 30 m GeoTIFF export to Google Drive with `Export.image.toDrive`.

## Related

- [GEE Hydro](https://github.com/sounny/geehydro) — Surface hydrology tools for Google Earth Engine.
