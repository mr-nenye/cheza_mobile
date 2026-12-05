import { Sport } from '../../components/SportIcon';

export type MapSpot = {
  id: string;
  sport: Sport;
  name: string;
  address: string;
  latitude: number;
  longitude: number;
  /** Published event hosted by the signed-in account. */
  mine?: boolean;
};

/** Downtown spots from the Explore frame, placed on their real streets. */
export const mapSpots: MapSpot[] = [
  { id: 'employees-only', sport: 'Basketball', name: 'Employees Only', address: '510 Hudson St, New York, NY 10014', latitude: 40.7336, longitude: -74.006 },
  { id: 'dante', sport: 'Chess', name: 'Dante', address: '79 MacDougal St, New York, NY 10012', latitude: 40.7294, longitude: -74.0024 },
  { id: 'joes-pizza', sport: 'Boxing', name: "Joe's Pizza", address: '7 Carmine St, New York, NY 10014', latitude: 40.7305, longitude: -74.0021 },
  { id: 'pdt', sport: 'Chess', name: 'PDT', address: '113 St Marks Pl, New York, NY 10009', latitude: 40.727, longitude: -73.9838 },
  { id: 'fellow-barber', sport: 'Football', name: 'Fellow Barber', address: '5 Crosby St, New York, NY 10013', latitude: 40.7229, longitude: -73.9978 },
  { id: 'death-co', sport: 'Football', name: 'Death & Co', address: '433 E 6th St, New York, NY 10009', latitude: 40.726, longitude: -73.9845 },
  { id: 'la-colombe', sport: 'Archery', name: 'La Colombe', address: '270 Lafayette St, New York, NY 10012', latitude: 40.7234, longitude: -73.9963 },
  { id: 'supreme', sport: 'Bowling', name: 'Supreme', address: '274 Lafayette St, New York, NY 10012', latitude: 40.7237, longitude: -73.9965 },
  { id: 'mcnally', sport: 'NFL', name: 'McNally Jackson', address: '52 Prince St, New York, NY 10012', latitude: 40.7233, longitude: -73.9956 },
  { id: 'lucien', sport: 'Basketball', name: 'Lucien', address: '14 1st Ave, New York, NY 10003', latitude: 40.7236, longitude: -73.9884 },
  { id: 'gentle-monster', sport: 'Archery', name: 'Gentle Monster', address: '70 Wooster St, New York, NY 10012', latitude: 40.7239, longitude: -74.0003 },
  { id: 'balthazar', sport: 'NFL', name: 'Balthazar', address: '80 Spring St, New York, NY 10012', latitude: 40.7227, longitude: -73.9982 },
  { id: 'russ-daughters', sport: 'Bowling', name: "Russ & Daughters", address: '179 E Houston St, New York, NY 10002', latitude: 40.7226, longitude: -73.9886 },
  { id: 'katz', sport: 'Pool', name: "Katz's Delicatessen", address: '205 E Houston St, New York, NY 10002', latitude: 40.7223, longitude: -73.9874 },
  { id: 'glossier', sport: 'Pool', name: 'Glossier', address: '123 Lafayette St, New York, NY 10013', latitude: 40.7188, longitude: -73.9997 },
  { id: 'ludlow-coffee', sport: 'Basketball', name: 'Ludlow Coffee', address: '176 Ludlow St, New York, NY 10002', latitude: 40.7215, longitude: -73.9876 },
  { id: 'freemans-barber', sport: 'Chess', name: "Freeman's Barber", address: '191 Chrystie St, New York, NY 10002', latitude: 40.7223, longitude: -73.9924 },
  { id: 'cafe-integral', sport: 'Boxing', name: 'Cafe Integral', address: '149 Elizabeth St, New York, NY 10012', latitude: 40.7202, longitude: -73.9905 },
  { id: 'attaboy', sport: 'Boxing', name: 'Attaboy', address: '134 Eldridge St, New York, NY 10002', latitude: 40.7192, longitude: -73.9909 },
  { id: 'dirt-candy', sport: 'Archery', name: 'Dirt Candy', address: '86 Allen St, New York, NY 10002', latitude: 40.7186, longitude: -73.9903 },
];
