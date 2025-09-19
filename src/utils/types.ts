
export type Tab = {
  name: string,
  link: string
}


//Fetch State for all redux 
export type DataState<T> = {
  loading: boolean,
  data: T,
  error: string | null
}


// Home.js types

export type LeagueHeader = {
  name: string,
  badge: string,
  country: string,
}

export type LeagueResult = {
  idEvent: string,
  homeTeam: string,
  awayTeam: string,
  homeBadge: string,
  homeScore: string,
  awayBadge: string,
  awayScore: string
}

export type Club = {
  logo: string;    
  name: string;    
  id: string;   
  stadium: string; 
  color: string;    
};


export type Standing = {
  place: string,
  team: string,
  id: string,
  logo: string,
  form: string,
  gamesPlayed: number,
  won: number,
  lost: number,
  tie: number,
  scored: number,
  conceded: number,
  goalDifference: number,
  points: number
}

export type Stat = {
  id: string,
  player: string
  rank: string
  team: {name: string, logo: string}
  stat: {name: string, total: number}
}




//Team.js types 

export type Team = {
  idTeam: string,
  name: string;
  logo: string,
  country: string;
  stadium: string;
  formed: string,
  color: string;
  website: string;
  socials: {
    facebook: string;
    instagram: string;
    twitter: string;
  };
  description: string;
};


//Home & Away Team
export type MatchupTeam = {
  name: string,
  logo: string,
  id: string
}

//Details - Date, GameID, Competition
//Used for Played and Upcoming Games
export type TeamFixture = {
  id: string
  league: string
  date: string
  homeTeam: MatchupTeam 
  awayTeam: MatchupTeam
}

//Finalized Home & Away Team w/ scores & determine winner 
//Used for Played Games ONLY
export type TeamResult = TeamFixture & {
  //...TeamFixture,
  homeTeam: MatchupTeam & {score: string}, //name, logo, score
  awayTeam: MatchupTeam & {score: string}, //name, logo, score
  winner: 'home' | 'away' | null
}


export type StyleIndexes = {
  index: number,
  length: number
}

export type RosterCard = {
  id: string,
  name: string,
  number: string
  position: string,
  image: string,
  team: string
}





//Player.js types 

export type PlayerInfo = {
  image: string, 
  name: string,
  number: string,
  team: string,
  nation: string,
  position: string
  height: string, 
  birthday: string,
  foot: string,
  instagram: string,
  facebook: string,
  description: ''
}


export type FormerClub = {
  joined: string,
  departed: string,
  idTeam: string,
  team: string,
  teamLogo: string,
  moveType: string
}


export type PlayerHonour = {
    id?: string,
    competition: string,
    amount: number
}

//Game types
export type GameStat = {
  statType: string 
  homeStat: number,
  awayStat: number
}


export type GameLineup = {
   isHome: boolean,
   isSubsitute: boolean,
   position: string,
   id: string,
   name: string,
   team: string,
   image: string,
   number: string
   positionType: string
}



export type GameEvent = {
      id: string,
      type: string 
      action: string 
      isHome: string 
      player: string 
      minute: string 
      idTeam: string
      team: string
}



export type League = {
  id: string,
  name: string,
  image: string
}


