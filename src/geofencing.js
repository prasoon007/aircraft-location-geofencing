const turf = require('@turf/turf')

const restrictedZone = turf.polygon([[
  [77.20, 28.60],
  [77.25, 28.60],
  [77.25, 28.65],
  [77.20, 28.65],
  [77.20, 28.60]
]])

function checkGeofence(lat, lon) {

  const point = turf.point([lon, lat])

  return turf.booleanPointInPolygon(point, restrictedZone)
}

module.exports = { checkGeofence }