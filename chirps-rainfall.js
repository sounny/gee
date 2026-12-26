// ============================================================================
// CHIRPS Annual Precipitation Total
// ============================================================================
// Sums one full year of daily CHIRPS precipitation estimates, displays the
// annual total with a blue palette, and prints the mean annual rainfall over
// the area of interest.
//
// Default Area of Interest (AOI): Mekerra Wadi watershed rectangle, Algeria
// (lon -0.9 to 0.9, lat 34.6 to 35.9).
// Replace the rectangle coordinates below to analyze a different watershed.
// ============================================================================

// Define the default area of interest (west, south, east, north in WGS84).
var aoi = ee.Geometry.Rectangle([-0.9, 34.6, 0.9, 35.9]);

// Set a one-year date window (end date is exclusive in filterDate).
var startDate = '2023-01-01';
var endDate = '2024-01-01';

// Load daily CHIRPS precipitation (mm/day) and sum across the full year.
var chirpsDaily = ee.ImageCollection('UCSB-CHG/CHIRPS/DAILY')
  .filterDate(startDate, endDate)
  .select('precipitation');

var annualRainfall = chirpsDaily.sum().clip(aoi);

// Configure a blue color palette for annual total precipitation (mm).
var rainVis = {
  min: 100,
  max: 600,
  palette: ['#f7fbff', '#c6dbef', '#6baed6', '#2171b5', '#08306b']
};

// Center the map on the watershed and display the annual rainfall layer.
Map.centerObject(aoi, 8);
Map.addLayer(annualRainfall, rainVis, 'CHIRPS Annual Rainfall 2023 (mm)');

// Compute mean annual precipitation over the AOI at CHIRPS ~0.05 deg (~5.5 km) scale.
var meanAnnualRainfall = annualRainfall.reduceRegion({
  reducer: ee.Reducer.mean(),
  geometry: aoi,
  scale: 5566,
  maxPixels: 1e9
});

// Print the number of daily images summed and the mean annual total (mm).
print('Daily CHIRPS images summed:', chirpsDaily.size());
print('Mean annual rainfall (mm) over Mekerra Wadi AOI:', meanAnnualRainfall);
