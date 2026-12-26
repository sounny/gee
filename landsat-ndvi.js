// ============================================================================
// Landsat 8/9 Growing-Season NDVI Composite
// ============================================================================
// Builds a cloud-masked median composite from Landsat 8 and 9 Collection 2
// Level-2 surface reflectance imagery for a growing season, computes NDVI
// using SR_B5 (NIR) and SR_B4 (Red), maps the result, and prints NDVI min/max.
//
// Default Area of Interest (AOI): The Haouz agricultural plain near Marrakech.
// Replace the rectangle coordinates below to analyze a different area.
// ============================================================================

// Define the default area of interest (west, south, east, north in WGS84).
var aoi = ee.Geometry.Rectangle([-8.35, 31.45, -7.85, 31.8]);

// Set the growing-season date range (end date is exclusive in filterDate).
var startDate = '2023-03-01';
var endDate = '2023-07-01';

// Mask clouds and cloud shadows using QA_PIXEL bits, then apply Collection 2
// surface reflectance scale factor (0.0000275) and offset (-0.2).
function prepLandsatSr(image) {
  var qa = image.select('QA_PIXEL');
  // Bit 1: dilated cloud, Bit 2: cirrus, Bit 3: cloud, Bit 4: cloud shadow.
  var dilatedCloudBit = 1 << 1;
  var cirrusBit = 1 << 2;
  var cloudBit = 1 << 3;
  var cloudShadowBit = 1 << 4;

  var clearMask = qa.bitwiseAnd(dilatedCloudBit).eq(0)
    .and(qa.bitwiseAnd(cirrusBit).eq(0))
    .and(qa.bitwiseAnd(cloudBit).eq(0))
    .and(qa.bitwiseAnd(cloudShadowBit).eq(0));

  var opticalBands = image.select('SR_B.')
    .multiply(0.0000275)
    .add(-0.2);

  return opticalBands.updateMask(clearMask);
}

// Load and merge Landsat 8 and Landsat 9 Collection 2 Level-2 collections.
var landsat8 = ee.ImageCollection('LANDSAT/LC08/C02/T1_L2');
var landsat9 = ee.ImageCollection('LANDSAT/LC09/C02/T1_L2');

var collection = landsat8.merge(landsat9)
  .filterBounds(aoi)
  .filterDate(startDate, endDate)
  .map(prepLandsatSr);

// Create a median composite over the growing season and clip to the AOI.
var composite = collection.median().clip(aoi);

// Compute NDVI: (NIR - Red) / (NIR + Red) using SR_B5 and SR_B4.
var ndvi = composite.normalizedDifference(['SR_B5', 'SR_B4']).rename('NDVI');

// Configure a vegetation color palette for NDVI visualization.
var ndviVis = {
  min: -0.1,
  max: 0.8,
  palette: ['#8c510a', '#d8b365', '#f6e8c3', '#c7eae5', '#5ab4ac', '#1b7837', '#00441b']
};

// Center the map on the AOI and display the NDVI layer.
Map.centerObject(aoi, 10);
Map.addLayer(ndvi, ndviVis, 'Landsat 8/9 Growing-Season NDVI');

// Compute NDVI minimum and maximum values across the AOI at 30 m scale.
var ndviStats = ndvi.reduceRegion({
  reducer: ee.Reducer.minMax(),
  geometry: aoi,
  scale: 30,
  maxPixels: 1e9
});

// Print the image count and NDVI statistics to the Console.
print('Landsat 8/9 scenes used:', collection.size());
print('NDVI Min/Max over Haouz Plain AOI:', ndviStats);
