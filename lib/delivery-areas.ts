export type DeliveryPlace = {
  name: string;
  latitude: number;
  longitude: number;
  extent?: number;
  overview?: boolean;
  labelSide?: 'above' | 'below' | 'left' | 'right';
};

type DeliveryDistrict = 'Tiruvallur' | 'Chennai';

export const deliveryDistricts: { name: DeliveryDistrict; directory: string; places: DeliveryPlace[] }[] = [
  {
    name: 'Tiruvallur',
    directory: 'https://tiruvallur.nic.in/revenue-administration/',
    places: [
      { name: 'Tiruvallur district', latitude: 13.243, longitude: 79.857, extent: .55, overview: true },
      { name: 'Tiruvallur', latitude: 13.144, longitude: 79.909 },
      { name: 'Avadi', latitude: 13.115, longitude: 80.102 },
      { name: 'Gummidipoondi', latitude: 13.408, longitude: 80.109 },
      { name: 'Pallipet', latitude: 13.337, longitude: 79.44 },
      { name: 'Ponneri', latitude: 13.334, longitude: 80.194 },
      { name: 'Poonamallee', latitude: 13.048, longitude: 80.097 },
      { name: 'R.K. Pet', latitude: 13.166, longitude: 79.433 },
      { name: 'Tiruttani', latitude: 13.175, longitude: 79.612 },
      { name: 'Uthukottai', latitude: 13.337, longitude: 79.895 },
    ],
  },
  {
    name: 'Chennai',
    directory: 'https://chennai.nic.in/about-district/administrative-setup/revenue-administration/',
    places: [
      { name: 'Chennai district', latitude: 13.035, longitude: 80.239, extent: .23, overview: true },
      { name: 'Thiruvottiyur', latitude: 13.16, longitude: 80.301 },
      { name: 'Madhavaram', latitude: 13.148, longitude: 80.231 },
      { name: 'Ambattur', latitude: 13.114, longitude: 80.154, labelSide: 'left' },
      { name: 'Perambur', latitude: 13.116, longitude: 80.232, labelSide: 'right' },
      { name: 'Egmore', latitude: 13.078, longitude: 80.259, labelSide: 'left' },
      { name: 'Mylapore', latitude: 13.034, longitude: 80.271, labelSide: 'right' },
      { name: 'Guindy', latitude: 13.008, longitude: 80.221, labelSide: 'left' },
      { name: 'Velachery', latitude: 12.981, longitude: 80.219, labelSide: 'below' },
      { name: 'Sholinganallur', latitude: 12.902, longitude: 80.228 },
    ],
  },
];

export function deliveryMapLinks(place: DeliveryPlace) {
  const { latitude, longitude, extent = .045 } = place;
  const bounds = [longitude - extent, latitude - extent * .65, longitude + extent, latitude + extent * .65];
  const marker = place.overview ? '' : '&marker=' + latitude + ',' + longitude;
  return {
    embed: 'https://www.openstreetmap.org/export/embed.html?bbox=' + bounds.map((value) => value.toFixed(4)).join('%2C') + '&layer=mapnik' + marker,
    full: 'https://www.openstreetmap.org/' + (place.overview ? '' : '?mlat=' + latitude + '&mlon=' + longitude) + '#map=' + (place.overview ? 10 : 13) + '/' + latitude + '/' + longitude,
  };
}
