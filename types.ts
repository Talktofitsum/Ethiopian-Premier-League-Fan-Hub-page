
export interface Club {
  id: number;
  name: string;
  logo: string;
  city: string;
  stadium: string;
}

export interface User {
  id: string;
  fullName: string;
  phone: string;
  photoUrl: string;
  clubId: number;
}

export interface Match {
  id: number;
  homeTeam: string;
  awayTeam: string;
  homeLogo: string;
  awayLogo: string;
  date: string;
  time: string;
  odds: {
    home: number;
    draw: number;
    away: number;
  };
}

export interface GroundingChunk {
  web: {
    uri: string;
    title: string;
  }
}
