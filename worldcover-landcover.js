// ============================================================================
// ESA WorldCover 2021 Land Cover and Class Area Summary
// ============================================================================
// Clips the 10 m ESA WorldCover 2021 land-cover map to an area of interest,
// displays it using the product's standard class colors, and computes the area
// in square kilometers of each land-cover class using a grouped reducer.
//
// Default Area of Interest (AOI): Strasbourg, France.
// Replace the rectangle coordinates below to analyze a different region.
// ============================================================================

// Define the default area of interest (west, south, east, north in WGS84).
var aoi = ee.Geometry.Rectangle([7.65, 48.5, 7.85, 48.65]);

// Load the ESA WorldCover v200 (2021) land-cover image and clip to the AOI.
var worldcover = ee.ImageCollection('ESA/WorldCover/v200')
  .first()
  .select('Map')
  .clip(aoi);

// Standard ESA WorldCover class codes and human-readable names.
var classNames = ee.Dictionary({
  '10': 'Tree cover',
  '20': 'Shrubland',
  '30': 'Grassland',
  '40': 'Cropland',
  '50': 'Built-up',
  '60': 'Bare / sparse vegetation',
  '70': 'Snow and ice',
  '80': 'Permanent water bodies',
  '90': 'Herbaceous wetland',
  '95': 'Mangroves',
  '100': 'Moss and lichen'
});

// Center the map on Strasbourg and display WorldCover using its embedded
// standard class-color palette on the 'Map' band.
Map.centerObject(aoi, 11);
Map.addLayer(worldcover, {bands: ['Map']}, 'ESA WorldCover 2021');

// Build a two-band image: band 0 is pixel area in km2, band 1 is class code.
var areaImage = ee.Image.pixelArea()
  .divide(1e6)
  .rename('area_km2')
  .addBands(worldcover);

// Sum pixel areas grouped by land-cover class (band index 1) at 10 m scale.
var groupedAreas = areaImage.reduceRegion({
  reducer: ee.Reducer.sum().group({
    groupField: 1,
    groupName: 'class_code'
  }),
  geometry: aoi,
  scale: 10,
  maxPixels: 1e9
});

// Attach human-readable class names to each grouped area entry.
var areaSummary = ee.List(groupedAreas.get('groups')).map(function (entry) {
  var dict = ee.Dictionary(entry);
  var codeKey = ee.Number(dict.get('class_code')).format('%d');
  return ee.Dictionary({
    class_code: dict.get('class_code'),
    class_name: classNames.get(codeKey, 'Unknown'),
    area_km2: dict.get('sum')
  });
});

// Print the class-by-class area breakdown (km2) to the Console.
print('ESA WorldCover 2021 area by class (km2) over Strasbourg AOI:', areaSummary);
