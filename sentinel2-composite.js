// ============================================================================
// Sentinel-2 Cloud-Masked True-Color Composite
// ============================================================================
// Filters harmonized Sentinel-2 Level-2A surface reflectance imagery by date
// and scene cloud cover, masks clouds and shadows using the Scene
// Classification Layer (SCL), and displays a true-color median composite.
//
// Default Area of Interest (AOI): Strasbourg, France.
// Replace the rectangle coordinates below to inspect a different area.
// ============================================================================

// Define the default area of interest (west, south, east, north in WGS84).
var aoi = ee.Geometry.Rectangle([7.65, 48.5, 7.85, 48.65]);

// Set the date range and maximum scene-level cloud cover percentage.
var startDate = '2023-06-01';
var endDate = '2023-10-01';
var maxCloudPercent = 20;

// Mask clouds and shadows using the Sentinel-2 SCL band and scale reflectance.
function maskS2WithScl(image) {
  var scl = image.select('SCL');
  // Keep vegetation (4), bare soil / not vegetated (5), and water (6).
  // This drops cloud shadow (3), medium/high cloud (8, 9), cirrus (10),
  // dark area pixels (2), snow/ice (11), and defective/unclassified pixels.
  var validMask = scl.eq(4)
    .or(scl.eq(5))
    .or(scl.eq(6));

  // Scale surface reflectance bands from 0-10000 to 0-1 reflectance units.
  return image.select('B.*')
    .divide(10000)
    .updateMask(validMask);
}

// Load Sentinel-2 SR Harmonized imagery and apply spatial, temporal, and cloud filters.
var s2Collection = ee.ImageCollection('COPERNICUS/S2_SR_HARMONIZED')
  .filterBounds(aoi)
  .filterDate(startDate, endDate)
  .filter(ee.Filter.lt('CLOUDY_PIXEL_PERCENTAGE', maxCloudPercent))
  .map(maskS2WithScl);

// Reduce the masked collection to a median composite and clip to the AOI.
var composite = s2Collection.median().clip(aoi);

// Configure true-color visualization using Red (B4), Green (B3), and Blue (B2).
var trueColorVis = {
  bands: ['B4', 'B3', 'B2'],
  min: 0.0,
  max: 0.3
};

// Center the map on Strasbourg and add the true-color composite layer.
Map.centerObject(aoi, 11);
Map.addLayer(composite, trueColorVis, 'Sentinel-2 True Color Composite');

// Print the number of filtered scenes included in the composite.
print('Sentinel-2 scenes used:', s2Collection.size());
