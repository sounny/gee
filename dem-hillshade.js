// ============================================================================
// SRTM Elevation and Hillshade
// ============================================================================
// Loads the 30 m SRTM Digital Elevation Model, computes a terrain hillshade,
// displays both layers on the map, and prints elevation min/max statistics.
//
// Default Area of Interest (AOI): High Atlas Mountains near Marrakech, Morocco.
// Replace the rectangle coordinates below to inspect a different region.
// ============================================================================

// Define the default area of interest (west, south, east, north in WGS84).
var aoi = ee.Geometry.Rectangle([-8.15, 31.0, -7.65, 31.4]);

// Load the SRTM 1 arc-second (~30 m) elevation dataset and clip to the AOI.
var dem = ee.Image('USGS/SRTMGL1_003')
  .select('elevation')
  .clip(aoi);

// Compute hillshade from the DEM (default azimuth 270 deg, elevation 45 deg).
var hillshade = ee.Terrain.hillshade(dem);

// Configure visualization parameters for elevation (meters above sea level).
var demVis = {
  min: 700,
  max: 4200,
  palette: ['#2b83ba', '#abdda4', '#ffffbf', '#fdae61', '#d7191c', '#ffffff']
};

// Configure visualization parameters for grayscale hillshade (0-255).
var hillshadeVis = {
  min: 0,
  max: 255
};

// Center the map on the AOI and add the elevation and hillshade layers.
Map.centerObject(aoi, 10);
Map.addLayer(dem, demVis, 'SRTM Elevation (m)');
Map.addLayer(hillshade, hillshadeVis, 'Hillshade', true, 0.45);

// Compute minimum and maximum elevation within the AOI at native 30 m scale.
var elevationStats = dem.reduceRegion({
  reducer: ee.Reducer.minMax(),
  geometry: aoi,
  scale: 30,
  maxPixels: 1e9
});

// Print the elevation summary to the Console.
print('SRTM Elevation Min/Max (m) over Atlas Mountains AOI:', elevationStats);
