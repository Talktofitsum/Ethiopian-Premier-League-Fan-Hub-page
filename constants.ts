import { Club, Match } from './types';

// Generate consistent placeholder logos for clubs using an image service.
const getLogoUrl = (seed: string) => `https://picsum.photos/seed/${seed.replace(/\s+/g, '-')}/100`;

export const CLUBS: Club[] = [
  { id: 1, name: 'Saint George SC', logo: getLogoUrl('Saint George SC'), city: 'Addis Ababa', stadium: 'Addis Ababa Stadium' },
  { id: 2, name: 'Ethiopian Coffee SC', logo: getLogoUrl('Ethiopian Coffee SC'), city: 'Addis Ababa', stadium: 'Addis Ababa Stadium' },
  { id: 3, name: 'Fasil Kenema SC', logo: getLogoUrl('Fasil Kenema SC'), city: 'Gondar', stadium: 'Fasiledes Stadium' },
  { id: 4, name: 'Bahir Dar Kenema FC', logo: getLogoUrl('Bahir Dar Kenema FC'), city: 'Bahir Dar', stadium: 'Bahir Dar Stadium' },
  { id: 5, name: 'Adama City SC', logo: getLogoUrl('Adama City SC'), city: 'Adama', stadium: 'Adama Stadium' },
  { id: 6, name: 'Sidama Coffee SC', logo: getLogoUrl('Sidama Coffee SC'), city: 'Hawassa', stadium: 'Hawassa Stadium' },
  { id: 7, name: 'Wolaitta Dicha SC', logo: getLogoUrl('Wolaitta Dicha SC'), city: 'Sodo', stadium: 'Sodo Stadium' },
  { id: 8, name: 'Hadiya Hossana FC', logo: getLogoUrl('Hadiya Hossana FC'), city: 'Hosaena', stadium: 'Hosaena Stadium' },
  { id: 9, name: 'Mekelakeya SC', logo: getLogoUrl('Mekelakeya SC'), city: 'Addis Ababa', stadium: 'Addis Ababa Stadium' },
  { id: 10, name: 'Dire Dawa City SC', logo: getLogoUrl('Dire Dawa City SC'), city: 'Dire Dawa', stadium: 'Dire Dawa Stadium' },
  { id: 11, name: 'Awassa City SC', logo: getLogoUrl('Awassa City SC'), city: 'Hawassa', stadium: 'Hawassa Stadium' },
  { id: 12, name: 'Jimma Aba Jifar FC', logo: getLogoUrl('Jimma Aba Jifar FC'), city: 'Jimma', stadium: 'Jimma Stadium' },
];

// Create a map for easy logo lookup to keep match data in sync.
const clubLogos = CLUBS.reduce((acc, club) => {
    acc[club.name] = club.logo;
    return acc;
}, {} as Record<string, string>);


export const MATCHES: Match[] = [
    { id: 1, homeTeam: 'Saint George SC', awayTeam: 'Ethiopian Coffee SC', homeLogo: clubLogos['Saint George SC'], awayLogo: clubLogos['Ethiopian Coffee SC'], date: '2024-09-14', time: '16:00', odds: { home: 1.8, draw: 3.2, away: 4.5 } },
    { id: 2, homeTeam: 'Fasil Kenema SC', awayTeam: 'Bahir Dar Kenema FC', homeLogo: clubLogos['Fasil Kenema SC'], awayLogo: clubLogos['Bahir Dar Kenema FC'], date: '2024-09-15', time: '16:00', odds: { home: 2.1, draw: 3.0, away: 3.8 } },
    { id: 3, homeTeam: 'Adama City SC', awayTeam: 'Sidama Coffee SC', homeLogo: clubLogos['Adama City SC'], awayLogo: clubLogos['Sidama Coffee SC'], date: '2024-09-15', time: '19:00', odds: { home: 2.5, draw: 2.8, away: 3.1 } },
    { id: 4, homeTeam: 'Wolaitta Dicha SC', awayTeam: 'Hadiya Hossana FC', homeLogo: clubLogos['Wolaitta Dicha SC'], awayLogo: clubLogos['Hadiya Hossana FC'], date: '2024-09-16', time: '16:00', odds: { home: 2.2, draw: 3.1, away: 3.5 } },
];