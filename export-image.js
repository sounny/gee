// ============================================================================
// Export an SRTM Elevation Image to Google Drive
// ============================================================================
// Minimal example showing how to clip a 30 m SRTM elevation image to a
// rectangle, preview it on the map, and configure an Export.image.toDrive task.
//
// IMPORTANT: Running this script only queues the export task. The export does
// not actually start until you open the Tasks tab in the Earth Engine Code
// Editor and click "Run" next to the task.
//
// Default Area of Interest (AOI): A small rectangle in the Atlas foothills
// south of Marrakech, Morocco. Replace the coordinates below as needed.
// ============================================================================

// Define a small export rectangle (west, south, east, north in WGS84).
var aoi = ee.Geometry.Rectangle([-8.05, 31.15, -7.85, 31.3]);

// Load the 30 m SRTM elevation image and clip it to the export rectangle.
var dem = ee.Image('USGS/SRTMGL1_003')
  .select('elevation')
  .clip(aoi);

// Preview the clipped elevation image on the map.
Map.centerObject(aoi, 11);
Map.addLayer(
  dem,
  {min: 800, max: 3500, palette: ['#2b83ba', '#abdda4', '#ffffbf', '#fdae61', '#d7191c']},
  'SRTM Elevation (Export Preview)'
);

// Queue the GeoTIFF export to Google Drive at 30 m spatial resolution.
// Remember: this only registers the task; click "Run" in the Tasks tab to start it.
Export.image.toDrive({
  image: dem,
  description: 'srtm_elevation_export',
  folder: 'GEE_Exports',
  fileNamePrefix: 'srtm_elevation_30m',
  region: aoi,
  scale: 30,
  crs: 'EPSG:4326',
  maxPixels: 1e9
});

// Print export details and a reminder to the Console.
print('Queued export of SRTM elevation (30 m) for region:', aoi);
print('Open the Tasks tab and click Run to start exporting to Google Drive.');
