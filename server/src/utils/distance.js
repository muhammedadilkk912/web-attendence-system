export default function(shopLat, shopLong, userLat, userLong) {
  console.log("inside the function")

  const R = 6371000; // Earth's mean radius in meters
  const dLat = (userLat - shopLat) * Math.PI / 180;
  const dLng = (userLong - shopLong) * Math.PI / 180;
  const a = Math.sin(dLat / 2) ** 2 +
            Math.cos(shopLat * Math.PI / 180) * Math.cos(userLat * Math.PI / 180) *
            Math.sin(dLng / 2) ** 2;
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
} 


