import boundaries from '@/public/maps/delivery-boundaries.json';

export function districtMap(districtName: keyof typeof boundaries, aspect: number) {
  const points = boundaries[districtName].flat();
  const longitudes = points.map(([longitude]) => longitude);
  const latitudes = points.map(([, latitude]) => latitude);
  const west = Math.min(...longitudes);
  const east = Math.max(...longitudes);
  const south = Math.min(...latitudes);
  const north = Math.max(...latitudes);
  const midLatitude = (south + north) / 2;
  const geographicRatio = aspect / Math.cos(midLatitude * Math.PI / 180);
  const height = Math.max((north - south) * 1.31, (east - west) * 1.27 / geographicRatio);
  const width = height * geographicRatio;

  const point = (latitude: number, longitude: number) => ({
    x: (longitude - (west + east - width) / 2) / width * 100,
    y: ((south + north + height) / 2 - latitude) / height * 100,
  });

  const districts = Object.entries(boundaries).map(([name, rings]) => ({
    name,
    path: rings.map((ring) => ring.map(([longitude, latitude], index) => {
      const { x, y } = point(latitude, longitude);
      return (index === 0 ? 'M' : 'L') + x.toFixed(2) + ' ' + y.toFixed(2);
    }).join('') + 'Z').join(''),
  }));

  return { point, districts };
}
