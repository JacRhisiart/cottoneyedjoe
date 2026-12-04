// =====================================================================
// Cotton Eyed Joe - player dataset
// =====================================================================
//
// Each entry is one footballer and one "featured" spell at a club:
//   fromClub = the club they made their senior, PERMANENT move to the
//              featuredClub from ("Where did you come from?")
//   toClub   = the club they joined when the featured spell ended
//              ("Where did you go?")
//
// Adding a player = appending one object to this array. Nothing else to do.
//
// PHOTO RULE (photoNeutral):
//   Photos must give no clues: never a shot in the featuredClub's kit or
//   crest - prefer national-team or portrait shots. All photos are
//   freely-licensed Wikimedia Commons files served via Special:FilePath.
//   photoNeutral: true  = the image was checked and does NOT show the
//                         featured club's kit/crest; the game displays it.
//   photoNeutral: false = not yet audited (or no photo); the game shows a
//                         neutral initials placeholder instead. Flip to
//                         true only after eyeballing the image.
//
// SOURCING / VERIFICATION STATUS (2026-06):
//   Chains were compiled from well-documented transfer history and
//   cross-checked against Wikipedia-derived sources; the trickiest cases
//   (loan tangles, comebacks, very recent moves) were individually
//   re-verified online. Loan nuances are flagged in "note" fields - the
//   game treats the common permanent-transfer reading as correct.
//   See tools/ for the Wikidata SPARQL pipeline used to extend this file.
//
// altSpellings: accepted alternative answers, matched case- and
// accent-insensitively in addition to the canonical club name.
// =====================================================================

const PLAYERS = [
  {
    id: "thierry-henry",
    name: "Thierry Henry",
    category: "Premier League Legends",
    featuredClub: "Arsenal",
    fromClub: "Juventus",
    toClub: "Barcelona",
    photoUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Thierry_Henry_Euro_2008.JPG?width=600",
    photoNeutral: true,
    altSpellings: { fromClub: ["Juve","Juventus FC"], toClub: ["FC Barcelona","Barca","Barça"] },
  },
  {
    id: "eric-cantona",
    name: "Eric Cantona",
    category: "Premier League Legends",
    featuredClub: "Leeds United",
    fromClub: "Nîmes",
    toClub: "Manchester United",
    photoUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Cantona_(20660481956).jpg?width=600",
    photoNeutral: true,
    altSpellings: { fromClub: ["Nimes","Nîmes Olympique","Nimes Olympique"], toClub: ["Man United","Man Utd","Manchester Utd","MUFC"] },
  },
  {
    id: "cristiano-ronaldo",
    name: "Cristiano Ronaldo",
    category: "Premier League Legends",
    featuredClub: "Manchester United",
    fromClub: "Sporting CP",
    toClub: "Real Madrid",
    photoUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Cristiano_Ronaldo_2018_(4x5_cropped).jpg?width=600",
    photoNeutral: true,
    altSpellings: { fromClub: ["Sporting Lisbon","Sporting","Sporting Clube de Portugal"], toClub: ["Real Madrid CF"] },
  },
  {
    id: "ruud-van-nistelrooy",
    name: "Ruud van Nistelrooy",
    category: "Premier League Legends",
    featuredClub: "Manchester United",
    fromClub: "PSV Eindhoven",
    toClub: "Real Madrid",
    photoUrl: null,
    photoNeutral: true,
    wiki: "Ruud van Nistelrooy", // photo resolved at runtime from Wikipedia
    altSpellings: { fromClub: ["PSV"], toClub: ["Real Madrid CF"] },
  },
  {
    id: "didier-drogba",
    name: "Didier Drogba",
    category: "Premier League Legends",
    featuredClub: "Chelsea",
    fromClub: "Marseille",
    toClub: "Shanghai Shenhua",
    photoUrl: null,
    photoNeutral: true,
    wiki: "Didier Drogba", // photo resolved at runtime from Wikipedia
    altSpellings: { fromClub: ["Olympique de Marseille","Olympique Marseille","OM"], toClub: ["Shanghai"] },
  },
  {
    id: "fernando-torres",
    name: "Fernando Torres",
    category: "Premier League Legends",
    featuredClub: "Liverpool",
    fromClub: "Atlético Madrid",
    toClub: "Chelsea",
    photoUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Adil_Rami_and_Fernando_Torres_Spain-France_Euro_2012.jpg?width=600",
    photoNeutral: true,
    altSpellings: { fromClub: ["Atletico Madrid","Atletico","Atleti","Atlético de Madrid"], toClub: ["Chelsea FC"] },
  },
  {
    id: "luis-suarez",
    name: "Luis Suárez",
    category: "Premier League Legends",
    featuredClub: "Liverpool",
    fromClub: "Ajax",
    toClub: "Barcelona",
    photoUrl: null,
    photoNeutral: true,
    wiki: "Luis Suárez", // photo resolved at runtime from Wikipedia
    altSpellings: { fromClub: ["AFC Ajax","Ajax Amsterdam"], toClub: ["FC Barcelona","Barca","Barça"] },
  },
  {
    id: "gareth-bale",
    name: "Gareth Bale",
    category: "Premier League Legends",
    featuredClub: "Tottenham Hotspur",
    fromClub: "Southampton",
    toClub: "Real Madrid",
    photoUrl: null,
    photoNeutral: true,
    wiki: "Gareth Bale", // photo resolved at runtime from Wikipedia
    altSpellings: { fromClub: ["Southampton FC","Saints"], toClub: ["Real Madrid CF"] },
  },
  {
    id: "robin-van-persie",
    name: "Robin van Persie",
    category: "Premier League Legends",
    featuredClub: "Arsenal",
    fromClub: "Feyenoord",
    toClub: "Manchester United",
    photoUrl: null,
    photoNeutral: true,
    wiki: "Robin van Persie", // photo resolved at runtime from Wikipedia
    altSpellings: { fromClub: ["Feyenoord Rotterdam"], toClub: ["Man United","Man Utd","Manchester Utd","MUFC"] },
  },
  {
    id: "patrick-vieira",
    name: "Patrick Vieira",
    category: "Premier League Legends",
    featuredClub: "Arsenal",
    fromClub: "AC Milan",
    toClub: "Juventus",
    photoUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Patrick_Vieira_NYCFC_(cropped).JPG?width=600",
    photoNeutral: true,
    altSpellings: { fromClub: ["Milan"], toClub: ["Juve","Juventus FC"] },
  },
  {
    id: "carlos-tevez",
    name: "Carlos Tevez",
    category: "Premier League Legends",
    featuredClub: "Manchester United",
    fromClub: "West Ham United",
    toClub: "Manchester City",
    photoUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Carlos_Tevez_with_Argentina_at_the_Boleyn_Ground_in_November_2014.jpg?width=600",
    photoNeutral: true,
    altSpellings: { fromClub: ["West Ham"], toClub: ["Man City","MCFC"] },
  },
  {
    id: "alan-shearer",
    name: "Alan Shearer",
    category: "Premier League Legends",
    featuredClub: "Blackburn Rovers",
    fromClub: "Southampton",
    toClub: "Newcastle United",
    photoUrl: null,
    photoNeutral: true,
    wiki: "Alan Shearer", // photo resolved at runtime from Wikipedia
    altSpellings: { fromClub: ["Southampton FC","Saints"], toClub: ["Newcastle","NUFC"] },
  },
  {
    id: "roy-keane",
    name: "Roy Keane",
    category: "Premier League Legends",
    featuredClub: "Manchester United",
    fromClub: "Nottingham Forest",
    toClub: "Celtic",
    photoUrl: null,
    photoNeutral: true,
    wiki: "Roy Keane", // photo resolved at runtime from Wikipedia
    altSpellings: { fromClub: ["Forest"], toClub: ["Celtic FC","Glasgow Celtic"] },
  },
  {
    id: "gianfranco-zola",
    name: "Gianfranco Zola",
    category: "Premier League Legends",
    featuredClub: "Chelsea",
    fromClub: "Parma",
    toClub: "Cagliari",
    photoUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Zola_at_Lazio.JPG?width=600",
    photoNeutral: true,
    altSpellings: { fromClub: ["Parma Calcio","AC Parma"], toClub: ["Cagliari Calcio"] },
  },
  {
    id: "peter-schmeichel",
    name: "Peter Schmeichel",
    category: "Premier League Legends",
    featuredClub: "Manchester United",
    fromClub: "Brøndby",
    toClub: "Sporting CP",
    photoUrl: null,
    photoNeutral: true,
    wiki: "Peter Schmeichel", // photo resolved at runtime from Wikipedia
    altSpellings: { fromClub: ["Brondby","Brøndby IF","Brondby IF"], toClub: ["Sporting Lisbon","Sporting","Sporting Clube de Portugal"] },
  },
  {
    id: "jurgen-klinsmann",
    name: "Jürgen Klinsmann",
    category: "Premier League Legends",
    featuredClub: "Tottenham Hotspur",
    fromClub: "Monaco",
    toClub: "Bayern Munich",
    photoUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Trainer_Klinsmann.JPG?width=600",
    photoNeutral: true,
    altSpellings: { fromClub: ["AS Monaco"], toClub: ["Bayern","FC Bayern","Bayern München","Bayern Munchen","FC Bayern Munich"] },
  },
  {
    id: "wayne-rooney",
    name: "Wayne Rooney",
    category: "Premier League Legends",
    featuredClub: "Manchester United",
    fromClub: "Everton",
    toClub: "Everton",
    photoUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Wayne_Rooney_(Broken_Foot).JPG?width=600",
    photoNeutral: true,
    altSpellings: { fromClub: ["Everton FC"], toClub: ["Everton FC"] },
  },
  {
    id: "luis-figo",
    name: "Luís Figo",
    category: "La Liga",
    featuredClub: "Real Madrid",
    fromClub: "Barcelona",
    toClub: "Inter Milan",
    photoUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Luis_Figo-2009.jpg?width=600",
    photoNeutral: true,
    altSpellings: { fromClub: ["FC Barcelona","Barca","Barça"], toClub: ["Inter","Internazionale","FC Internazionale"] },
  },
  {
    id: "ronaldinho",
    name: "Ronaldinho",
    category: "La Liga",
    featuredClub: "Barcelona",
    fromClub: "Paris Saint-Germain",
    toClub: "AC Milan",
    photoUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Ronaldinho_by_Vicario.JPG?width=600",
    photoNeutral: true,
    altSpellings: { fromClub: ["PSG","Paris SG","Paris Saint Germain","Paris St-Germain","Paris St Germain"], toClub: ["Milan"] },
  },
  {
    id: "david-villa",
    name: "David Villa",
    category: "La Liga",
    featuredClub: "Barcelona",
    fromClub: "Valencia",
    toClub: "Atlético Madrid",
    photoUrl: null,
    photoNeutral: true,
    wiki: "David Villa", // photo resolved at runtime from Wikipedia
    altSpellings: { fromClub: ["Valencia CF"], toClub: ["Atletico Madrid","Atletico","Atleti","Atlético de Madrid"] },
  },
  {
    id: "xabi-alonso",
    name: "Xabi Alonso",
    category: "La Liga",
    featuredClub: "Real Madrid",
    fromClub: "Liverpool",
    toClub: "Bayern Munich",
    photoUrl: null,
    photoNeutral: true,
    wiki: "Xabi Alonso", // photo resolved at runtime from Wikipedia
    altSpellings: { fromClub: ["Liverpool FC"], toClub: ["Bayern","FC Bayern","Bayern München","Bayern Munchen","FC Bayern Munich"] },
  },
  {
    id: "neymar",
    name: "Neymar",
    category: "La Liga",
    featuredClub: "Barcelona",
    fromClub: "Santos",
    toClub: "Paris Saint-Germain",
    photoUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Neymar_Junior_the_Future_of_Brazil.jpg?width=600",
    photoNeutral: true,
    altSpellings: { fromClub: ["Santos FC"], toClub: ["PSG","Paris SG","Paris Saint Germain","Paris St-Germain","Paris St Germain"] },
  },
  {
    id: "gonzalo-higuain",
    name: "Gonzalo Higuaín",
    category: "La Liga",
    featuredClub: "Real Madrid",
    fromClub: "River Plate",
    toClub: "Napoli",
    photoUrl: null,
    photoNeutral: true,
    wiki: "Gonzalo Higuaín", // photo resolved at runtime from Wikipedia
    altSpellings: { fromClub: ["CA River Plate"], toClub: ["SSC Napoli"] },
  },
  {
    id: "angel-di-maria",
    name: "Ángel Di María",
    category: "La Liga",
    featuredClub: "Real Madrid",
    fromClub: "Benfica",
    toClub: "Manchester United",
    photoUrl: null,
    photoNeutral: true,
    wiki: "Ángel Di María", // photo resolved at runtime from Wikipedia
    altSpellings: { fromClub: ["SL Benfica"], toClub: ["Man United","Man Utd","Manchester Utd","MUFC"] },
  },
  {
    id: "mesut-ozil",
    name: "Mesut Özil",
    category: "La Liga",
    featuredClub: "Real Madrid",
    fromClub: "Werder Bremen",
    toClub: "Arsenal",
    photoUrl: null,
    photoNeutral: true,
    wiki: "Mesut Özil", // photo resolved at runtime from Wikipedia
    altSpellings: { fromClub: ["Bremen","SV Werder Bremen"], toClub: ["Arsenal FC","The Gunners"] },
  },
  {
    id: "antoine-griezmann",
    name: "Antoine Griezmann",
    category: "La Liga",
    featuredClub: "Atlético Madrid",
    fromClub: "Real Sociedad",
    toClub: "Barcelona",
    photoUrl: null,
    photoNeutral: true,
    wiki: "Antoine Griezmann", // photo resolved at runtime from Wikipedia
    altSpellings: { fromClub: ["La Real","Sociedad"], toClub: ["FC Barcelona","Barca","Barça"] },
  },
  {
    id: "diego-forlan",
    name: "Diego Forlán",
    category: "La Liga",
    featuredClub: "Atlético Madrid",
    fromClub: "Villarreal",
    toClub: "Inter Milan",
    photoUrl: null,
    photoNeutral: true,
    wiki: "Diego Forlán", // photo resolved at runtime from Wikipedia
    altSpellings: { fromClub: ["Villarreal CF","Villareal"], toClub: ["Inter","Internazionale","FC Internazionale"] },
  },
  {
    id: "sergio-ramos",
    name: "Sergio Ramos",
    category: "La Liga",
    featuredClub: "Real Madrid",
    fromClub: "Sevilla",
    toClub: "Paris Saint-Germain",
    photoUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Sergio_Ramos_Euro_2012_vs_France_01.jpg?width=600",
    photoNeutral: true,
    altSpellings: { fromClub: ["Sevilla FC","Seville"], toClub: ["PSG","Paris SG","Paris Saint Germain","Paris St-Germain","Paris St Germain"] },
  },
  {
    id: "dani-alves",
    name: "Dani Alves",
    category: "La Liga",
    featuredClub: "Barcelona",
    fromClub: "Sevilla",
    toClub: "Juventus",
    photoUrl: null,
    photoNeutral: true,
    wiki: "Dani Alves", // photo resolved at runtime from Wikipedia
    altSpellings: { fromClub: ["Sevilla FC","Seville"], toClub: ["Juve","Juventus FC"] },
  },
  {
    id: "ivan-rakitic",
    name: "Ivan Rakitić",
    category: "La Liga",
    featuredClub: "Barcelona",
    fromClub: "Sevilla",
    toClub: "Sevilla",
    photoUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Ivan_Rakiti%C4%87_and_Dejan_Lovren_during_a_Croatia_training_session%2C_in_June_2018.jpg?width=600",
    photoNeutral: true,
    altSpellings: { fromClub: ["Sevilla FC","Seville"], toClub: ["Sevilla FC","Seville"] },
  },
  {
    id: "samuel-etoo",
    name: "Samuel Eto'o",
    category: "La Liga",
    featuredClub: "Barcelona",
    fromClub: "Mallorca",
    toClub: "Inter Milan",
    photoUrl: null,
    photoNeutral: true,
    wiki: "Samuel Eto'o", // photo resolved at runtime from Wikipedia
    altSpellings: { fromClub: ["RCD Mallorca","Real Mallorca"], toClub: ["Inter","Internazionale","FC Internazionale"] },
  },
  {
    id: "rivaldo",
    name: "Rivaldo",
    category: "La Liga",
    featuredClub: "Barcelona",
    fromClub: "Deportivo La Coruña",
    toClub: "AC Milan",
    photoUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Rivaldo.jpg?width=600",
    photoNeutral: true,
    altSpellings: { fromClub: ["Deportivo","Depor","Deportivo de La Coruna"], toClub: ["Milan"] },
  },
  {
    id: "karim-benzema",
    name: "Karim Benzema",
    category: "La Liga",
    featuredClub: "Real Madrid",
    fromClub: "Lyon",
    toClub: "Al-Ittihad",
    photoUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Karim_Benzema_Euro_2012.jpg?width=600",
    photoNeutral: true,
    altSpellings: { fromClub: ["Olympique Lyonnais","OL"], toClub: ["Al Ittihad","Ittihad"] },
  },
  {
    id: "luka-modric",
    name: "Luka Modrić",
    category: "La Liga",
    featuredClub: "Real Madrid",
    fromClub: "Tottenham Hotspur",
    toClub: "AC Milan",
    photoUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Luka_Modric_2018.png?width=600",
    photoNeutral: true,
    altSpellings: { fromClub: ["Tottenham","Spurs"], toClub: ["Milan"] },
  },
  {
    id: "david-beckham",
    name: "David Beckham",
    category: "La Liga",
    featuredClub: "Real Madrid",
    fromClub: "Manchester United",
    toClub: "LA Galaxy",
    photoUrl: null,
    photoNeutral: true,
    wiki: "David Beckham", // photo resolved at runtime from Wikipedia
    altSpellings: { fromClub: ["Man United","Man Utd","Manchester Utd","MUFC"], toClub: ["Los Angeles Galaxy","Galaxy"] },
  },
  {
    id: "kaka",
    name: "Kaká",
    category: "Serie A",
    featuredClub: "AC Milan",
    fromClub: "São Paulo",
    toClub: "Real Madrid",
    photoUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Ricardo_Izecson_dos_Santos_Leite_(Kak%C3%A1)_01.jpg?width=600",
    photoNeutral: true,
    altSpellings: { fromClub: ["Sao Paulo","São Paulo FC","Sao Paulo FC"], toClub: ["Real Madrid CF"] },
  },
  {
    id: "andriy-shevchenko",
    name: "Andriy Shevchenko",
    category: "Serie A",
    featuredClub: "AC Milan",
    fromClub: "Dynamo Kyiv",
    toClub: "Chelsea",
    photoUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Andriy_Shevchenko_Ukraine-Sweden_Euro_2012.JPG?width=600",
    photoNeutral: true,
    altSpellings: { fromClub: ["Dynamo Kiev","Dinamo Kiev","Dinamo Kyiv"], toClub: ["Chelsea FC"] },
  },
  {
    id: "gabriel-batistuta",
    name: "Gabriel Batistuta",
    category: "Serie A",
    featuredClub: "Fiorentina",
    fromClub: "Boca Juniors",
    toClub: "Roma",
    photoUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Gabriel_Batistuta_en_interview_avec_Florent_Torchut.jpg?width=600",
    photoNeutral: true,
    altSpellings: { fromClub: ["Boca","CA Boca Juniors"], toClub: ["AS Roma"] },
  },
  {
    id: "hernan-crespo",
    name: "Hernán Crespo",
    category: "Serie A",
    featuredClub: "Parma",
    fromClub: "River Plate",
    toClub: "Lazio",
    photoUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Chelsea_Legends_1_Inter_Forever_4_(42278922042).jpg?width=600",
    photoNeutral: true,
    altSpellings: { fromClub: ["CA River Plate"], toClub: ["SS Lazio"] },
  },
  {
    id: "christian-vieri",
    name: "Christian Vieri",
    category: "Serie A",
    featuredClub: "Inter Milan",
    fromClub: "Lazio",
    toClub: "AC Milan",
    photoUrl: null,
    photoNeutral: true,
    wiki: "Christian Vieri", // photo resolved at runtime from Wikipedia
    altSpellings: { fromClub: ["SS Lazio"], toClub: ["Milan"] },
  },
  {
    id: "pavel-nedved",
    name: "Pavel Nedvěd",
    category: "Serie A",
    featuredClub: "Lazio",
    fromClub: "Sparta Prague",
    toClub: "Juventus",
    photoUrl: null,
    photoNeutral: true,
    wiki: "Pavel Nedvěd", // photo resolved at runtime from Wikipedia
    altSpellings: { fromClub: ["AC Sparta Prague","Sparta Praha"], toClub: ["Juve","Juventus FC"] },
  },
  {
    id: "zlatan-ibrahimovic",
    name: "Zlatan Ibrahimović",
    category: "Serie A",
    featuredClub: "Inter Milan",
    fromClub: "Juventus",
    toClub: "Barcelona",
    photoUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Zlatan_Ibrahimovi%C4%87_Euro_2012_vs_France_01.jpg?width=600",
    photoNeutral: true,
    altSpellings: { fromClub: ["Juve","Juventus FC"], toClub: ["FC Barcelona","Barca","Barça"] },
  },
  {
    id: "lilian-thuram",
    name: "Lilian Thuram",
    category: "Serie A",
    featuredClub: "Parma",
    fromClub: "Monaco",
    toClub: "Juventus",
    photoUrl: null,
    photoNeutral: true,
    wiki: "Lilian Thuram", // photo resolved at runtime from Wikipedia
    altSpellings: { fromClub: ["AS Monaco"], toClub: ["Juve","Juventus FC"] },
  },
  {
    id: "alessandro-nesta",
    name: "Alessandro Nesta",
    category: "Serie A",
    featuredClub: "AC Milan",
    fromClub: "Lazio",
    toClub: "Montreal Impact",
    photoUrl: null,
    photoNeutral: true,
    wiki: "Alessandro Nesta", // photo resolved at runtime from Wikipedia
    altSpellings: { fromClub: ["SS Lazio"], toClub: ["Montreal","CF Montreal","CF Montréal"] },
  },
  {
    id: "andrea-pirlo",
    name: "Andrea Pirlo",
    category: "Serie A",
    featuredClub: "AC Milan",
    fromClub: "Inter Milan",
    toClub: "Juventus",
    photoUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Andrea_Pirlo_NYCFC.JPG?width=600",
    photoNeutral: true,
    altSpellings: { fromClub: ["Inter","Internazionale","FC Internazionale"], toClub: ["Juve","Juventus FC"] },
  },
  {
    id: "gianluigi-buffon",
    name: "Gianluigi Buffon",
    category: "Serie A",
    featuredClub: "Juventus",
    fromClub: "Parma",
    toClub: "Paris Saint-Germain",
    photoUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Gianluigi_Buffon_Euro_2012_vs_England_03.JPG?width=600",
    photoNeutral: true,
    altSpellings: { fromClub: ["Parma Calcio","AC Parma"], toClub: ["PSG","Paris SG","Paris Saint Germain","Paris St-Germain","Paris St Germain"] },
  },
  {
    id: "paul-pogba",
    name: "Paul Pogba",
    category: "Serie A",
    featuredClub: "Juventus",
    fromClub: "Manchester United",
    toClub: "Manchester United",
    photoUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Paul_Pogba_World_Cup_Trophy.jpg?width=600",
    photoNeutral: true,
    altSpellings: { fromClub: ["Man United","Man Utd","Manchester Utd","MUFC"], toClub: ["Man United","Man Utd","Manchester Utd","MUFC"] },
  },
  {
    id: "edinson-cavani",
    name: "Edinson Cavani",
    category: "Serie A",
    featuredClub: "Napoli",
    fromClub: "Palermo",
    toClub: "Paris Saint-Germain",
    photoUrl: null,
    photoNeutral: true,
    wiki: "Edinson Cavani", // photo resolved at runtime from Wikipedia
    altSpellings: { fromClub: ["US Palermo"], toClub: ["PSG","Paris SG","Paris Saint Germain","Paris St-Germain","Paris St Germain"] },
  },
  {
    id: "roberto-baggio",
    name: "Roberto Baggio",
    category: "Serie A",
    featuredClub: "Juventus",
    fromClub: "Fiorentina",
    toClub: "AC Milan",
    photoUrl: null,
    photoNeutral: true,
    wiki: "Roberto Baggio", // photo resolved at runtime from Wikipedia
    altSpellings: { fromClub: ["ACF Fiorentina"], toClub: ["Milan"] },
  },
  {
    id: "mauro-icardi",
    name: "Mauro Icardi",
    category: "Serie A",
    featuredClub: "Inter Milan",
    fromClub: "Sampdoria",
    toClub: "Paris Saint-Germain",
    photoUrl: null,
    photoNeutral: true,
    wiki: "Mauro Icardi", // photo resolved at runtime from Wikipedia
    altSpellings: { fromClub: ["UC Sampdoria"], toClub: ["PSG","Paris SG","Paris Saint Germain","Paris St-Germain","Paris St Germain"] },
  },
  {
    id: "dennis-bergkamp",
    name: "Dennis Bergkamp",
    category: "Serie A",
    featuredClub: "Inter Milan",
    fromClub: "Ajax",
    toClub: "Arsenal",
    photoUrl: null,
    photoNeutral: true,
    wiki: "Dennis Bergkamp", // photo resolved at runtime from Wikipedia
    altSpellings: { fromClub: ["AFC Ajax","Ajax Amsterdam"], toClub: ["Arsenal FC","The Gunners"] },
  },
  {
    id: "juan-sebastian-veron",
    name: "Juan Sebastián Verón",
    category: "Serie A",
    featuredClub: "Lazio",
    fromClub: "Parma",
    toClub: "Manchester United",
    photoUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Juan-Sebasti%C3%A1n-Ver%C3%B3n-EstudiantesLP-2013.JPG?width=600",
    photoNeutral: true,
    altSpellings: { fromClub: ["Parma Calcio","AC Parma"], toClub: ["Man United","Man Utd","Manchester Utd","MUFC"] },
  },
  {
    id: "robert-lewandowski",
    name: "Robert Lewandowski",
    category: "Bundesliga",
    featuredClub: "Borussia Dortmund",
    fromClub: "Lech Poznań",
    toClub: "Bayern Munich",
    photoUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Robert_Lewandowski_2018.jpg?width=600",
    photoNeutral: true,
    altSpellings: { fromClub: ["Lech Poznan"], toClub: ["Bayern","FC Bayern","Bayern München","Bayern Munchen","FC Bayern Munich"] },
  },
  {
    id: "mats-hummels",
    name: "Mats Hummels",
    category: "Bundesliga",
    featuredClub: "Borussia Dortmund",
    fromClub: "Bayern Munich",
    toClub: "Bayern Munich",
    photoUrl: null,
    photoNeutral: true,
    wiki: "Mats Hummels", // photo resolved at runtime from Wikipedia
    altSpellings: { fromClub: ["Bayern","FC Bayern","Bayern München","Bayern Munchen","FC Bayern Munich"], toClub: ["Bayern","FC Bayern","Bayern München","Bayern Munchen","FC Bayern Munich"] },
  },
  {
    id: "ousmane-dembele",
    name: "Ousmane Dembélé",
    category: "Bundesliga",
    featuredClub: "Borussia Dortmund",
    fromClub: "Rennes",
    toClub: "Barcelona",
    photoUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Ousmane_Demb%C3%A9l%C3%A9_World_Cup_Trophy.jpg?width=600",
    photoNeutral: true,
    altSpellings: { fromClub: ["Stade Rennais"], toClub: ["FC Barcelona","Barca","Barça"] },
  },
  {
    id: "pierre-emerick-aubameyang",
    name: "Pierre-Emerick Aubameyang",
    category: "Bundesliga",
    featuredClub: "Borussia Dortmund",
    fromClub: "Saint-Étienne",
    toClub: "Arsenal",
    photoUrl: null,
    photoNeutral: true,
    wiki: "Pierre-Emerick Aubameyang", // photo resolved at runtime from Wikipedia
    altSpellings: { fromClub: ["Saint-Etienne","St Etienne","AS Saint-Étienne","ASSE"], toClub: ["Arsenal FC","The Gunners"] },
  },
  {
    id: "jadon-sancho",
    name: "Jadon Sancho",
    category: "Bundesliga",
    featuredClub: "Borussia Dortmund",
    fromClub: "Manchester City",
    toClub: "Manchester United",
    photoUrl: null,
    photoNeutral: true,
    wiki: "Jadon Sancho", // photo resolved at runtime from Wikipedia
    altSpellings: { fromClub: ["Man City","MCFC"], toClub: ["Man United","Man Utd","Manchester Utd","MUFC"] },
  },
  {
    id: "arjen-robben",
    name: "Arjen Robben",
    category: "Bundesliga",
    featuredClub: "Bayern Munich",
    fromClub: "Real Madrid",
    toClub: "Groningen",
    photoUrl: null,
    photoNeutral: true,
    wiki: "Arjen Robben", // photo resolved at runtime from Wikipedia
    altSpellings: { fromClub: ["Real Madrid CF"], toClub: ["FC Groningen"] },
  },
  {
    id: "franck-ribery",
    name: "Franck Ribéry",
    category: "Bundesliga",
    featuredClub: "Bayern Munich",
    fromClub: "Marseille",
    toClub: "Fiorentina",
    photoUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Franck_Rib%C3%A9ry_20120611.jpg?width=600",
    photoNeutral: true,
    altSpellings: { fromClub: ["Olympique de Marseille","Olympique Marseille","OM"], toClub: ["ACF Fiorentina"] },
  },
  {
    id: "michael-ballack",
    name: "Michael Ballack",
    category: "Bundesliga",
    featuredClub: "Bayern Munich",
    fromClub: "Bayer Leverkusen",
    toClub: "Chelsea",
    photoUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Michael_Ballack_(Confed-Cup_2005).JPG?width=600",
    photoNeutral: true,
    altSpellings: { fromClub: ["Leverkusen","Bayer 04 Leverkusen"], toClub: ["Chelsea FC"] },
  },
  {
    id: "lothar-matthaus",
    name: "Lothar Matthäus",
    category: "Bundesliga",
    featuredClub: "Bayern Munich",
    fromClub: "Borussia Mönchengladbach",
    toClub: "Inter Milan",
    photoUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/6423_Lothar_Matth%C3%A4us.JPG?width=600",
    photoNeutral: true,
    altSpellings: { fromClub: ["Gladbach","Borussia Monchengladbach","Mönchengladbach","Monchengladbach"], toClub: ["Inter","Internazionale","FC Internazionale"] },
  },
  {
    id: "kevin-de-bruyne",
    name: "Kevin De Bruyne",
    category: "Bundesliga",
    featuredClub: "Wolfsburg",
    fromClub: "Chelsea",
    toClub: "Manchester City",
    photoUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Kevin_De_Bruyne_201807091.jpg?width=600",
    photoNeutral: true,
    altSpellings: { fromClub: ["Chelsea FC"], toClub: ["Man City","MCFC"] },
  },
  {
    id: "naby-keita",
    name: "Naby Keïta",
    category: "Bundesliga",
    featuredClub: "RB Leipzig",
    fromClub: "Red Bull Salzburg",
    toClub: "Liverpool",
    photoUrl: null,
    photoNeutral: true,
    wiki: "Naby Keïta", // photo resolved at runtime from Wikipedia
    altSpellings: { fromClub: ["RB Salzburg","Salzburg","FC Salzburg"], toClub: ["Liverpool FC"] },
  },
  {
    id: "timo-werner",
    name: "Timo Werner",
    category: "Bundesliga",
    featuredClub: "RB Leipzig",
    fromClub: "VfB Stuttgart",
    toClub: "Chelsea",
    photoUrl: null,
    photoNeutral: true,
    wiki: "Timo Werner", // photo resolved at runtime from Wikipedia
    altSpellings: { fromClub: ["Stuttgart"], toClub: ["Chelsea FC"] },
  },
  {
    id: "granit-xhaka",
    name: "Granit Xhaka",
    category: "Bundesliga",
    featuredClub: "Borussia Mönchengladbach",
    fromClub: "Basel",
    toClub: "Arsenal",
    photoUrl: null,
    photoNeutral: true,
    wiki: "Granit Xhaka", // photo resolved at runtime from Wikipedia
    altSpellings: { fromClub: ["FC Basel"], toClub: ["Arsenal FC","The Gunners"] },
  },
  {
    id: "edin-dzeko",
    name: "Edin Džeko",
    category: "Bundesliga",
    featuredClub: "Wolfsburg",
    fromClub: "Teplice",
    toClub: "Manchester City",
    photoUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Edin_Dzeko_at_Interview_(2020).png?width=600",
    photoNeutral: true,
    altSpellings: { fromClub: ["FK Teplice"], toClub: ["Man City","MCFC"] },
  },
  {
    id: "roberto-firmino",
    name: "Roberto Firmino",
    category: "Bundesliga",
    featuredClub: "Hoffenheim",
    fromClub: "Figueirense",
    toClub: "Liverpool",
    photoUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Roberto_Firmino_no_Al-Ahli_(cropped).png?width=600",
    photoNeutral: true,
    altSpellings: { fromClub: ["Figueirense FC"], toClub: ["Liverpool FC"] },
  },
  {
    id: "son-heung-min",
    name: "Son Heung-min",
    category: "Bundesliga",
    featuredClub: "Bayer Leverkusen",
    fromClub: "Hamburger SV",
    toClub: "Tottenham Hotspur",
    photoUrl: null,
    photoNeutral: true,
    wiki: "Son Heung-min", // photo resolved at runtime from Wikipedia
    altSpellings: { fromClub: ["Hamburg","HSV"], toClub: ["Tottenham","Spurs"] },
  },
  {
    id: "arturo-vidal",
    name: "Arturo Vidal",
    category: "Bundesliga",
    featuredClub: "Bayern Munich",
    fromClub: "Juventus",
    toClub: "Barcelona",
    photoUrl: null,
    photoNeutral: true,
    wiki: "Arturo Vidal", // photo resolved at runtime from Wikipedia
    altSpellings: { fromClub: ["Juve","Juventus FC"], toClub: ["FC Barcelona","Barca","Barça"] },
  },
  {
    id: "diego-maradona",
    name: "Diego Maradona",
    category: "World Cup Icons",
    featuredClub: "Napoli",
    fromClub: "Barcelona",
    toClub: "Sevilla",
    photoUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Diego_Maradona_Argentina_1986_cup_Azteca_Stadium.jpg?width=600",
    photoNeutral: true,
    altSpellings: { fromClub: ["FC Barcelona","Barca","Barça"], toClub: ["Sevilla FC","Seville"] },
  },
  {
    id: "zinedine-zidane",
    name: "Zinedine Zidane",
    category: "World Cup Icons",
    featuredClub: "Juventus",
    fromClub: "Bordeaux",
    toClub: "Real Madrid",
    photoUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Zinedine_zidane_wcf_2006-edit.jpg?width=600",
    photoNeutral: true,
    altSpellings: { fromClub: ["Girondins de Bordeaux","Girondins"], toClub: ["Real Madrid CF"] },
  },
  {
    id: "ronaldo-nazario",
    name: "Ronaldo",
    category: "World Cup Icons",
    featuredClub: "Inter Milan",
    fromClub: "Barcelona",
    toClub: "Real Madrid",
    photoUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Ronaldo_(brazil).JPG?width=600",
    photoNeutral: true,
    altSpellings: { fromClub: ["FC Barcelona","Barca","Barça"], toClub: ["Real Madrid CF"] },
  },
  {
    id: "romario",
    name: "Romário",
    category: "World Cup Icons",
    featuredClub: "Barcelona",
    fromClub: "PSV Eindhoven",
    toClub: "Flamengo",
    photoUrl: null,
    photoNeutral: true,
    wiki: "Romário", // photo resolved at runtime from Wikipedia
    altSpellings: { fromClub: ["PSV"], toClub: ["CR Flamengo"] },
  },
  {
    id: "fabio-cannavaro",
    name: "Fabio Cannavaro",
    category: "World Cup Icons",
    featuredClub: "Juventus",
    fromClub: "Inter Milan",
    toClub: "Real Madrid",
    photoUrl: null,
    photoNeutral: true,
    wiki: "Fabio Cannavaro", // photo resolved at runtime from Wikipedia
    altSpellings: { fromClub: ["Inter","Internazionale","FC Internazionale"], toClub: ["Real Madrid CF"] },
  },
  {
    id: "johan-cruyff",
    name: "Johan Cruyff",
    category: "World Cup Icons",
    featuredClub: "Barcelona",
    fromClub: "Ajax",
    toClub: "Los Angeles Aztecs",
    photoUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Johan_Cruijff_with_Chantal_1973.jpg?width=600",
    photoNeutral: true,
    altSpellings: { fromClub: ["AFC Ajax","Ajax Amsterdam"], toClub: ["LA Aztecs"] },
  },
  {
    id: "michel-platini",
    name: "Michel Platini",
    category: "World Cup Icons",
    featuredClub: "Saint-Étienne",
    fromClub: "Nancy",
    toClub: "Juventus",
    photoUrl: null,
    photoNeutral: true,
    wiki: "Michel Platini", // photo resolved at runtime from Wikipedia
    altSpellings: { fromClub: ["AS Nancy","AS Nancy-Lorraine"], toClub: ["Juve","Juventus FC"] },
  },
  {
    id: "franz-beckenbauer",
    name: "Franz Beckenbauer",
    category: "World Cup Icons",
    featuredClub: "New York Cosmos",
    fromClub: "Bayern Munich",
    toClub: "Hamburger SV",
    photoUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Franz_Beckenbauer.JPG?width=600",
    photoNeutral: true,
    altSpellings: { fromClub: ["Bayern","FC Bayern","Bayern München","Bayern Munchen","FC Bayern Munich"], toClub: ["Hamburg","HSV"] },
  },
  {
    id: "zico",
    name: "Zico",
    category: "World Cup Icons",
    featuredClub: "Udinese",
    fromClub: "Flamengo",
    toClub: "Flamengo",
    photoUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Zico.JPG?width=600",
    photoNeutral: true,
    altSpellings: { fromClub: ["CR Flamengo"], toClub: ["CR Flamengo"] },
  },
  {
    id: "socrates",
    name: "Sócrates",
    category: "World Cup Icons",
    featuredClub: "Fiorentina",
    fromClub: "Corinthians",
    toClub: "Flamengo",
    photoUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Socrates_(futebolista)_participando_do_movimento_pol%C3%ADtico_Diretas_J%C3%A1.jpg?width=600",
    photoNeutral: true,
    altSpellings: { fromClub: ["SC Corinthians","Corinthians Paulista"], toClub: ["CR Flamengo"] },
  },
  {
    id: "hristo-stoichkov",
    name: "Hristo Stoichkov",
    category: "World Cup Icons",
    featuredClub: "Barcelona",
    fromClub: "CSKA Sofia",
    toClub: "Parma",
    photoUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Stoichkov_in_2011.JPG?width=600",
    photoNeutral: true,
    altSpellings: { fromClub: ["CSKA"], toClub: ["Parma Calcio","AC Parma"] },
  },
  {
    id: "gary-lineker",
    name: "Gary Lineker",
    category: "World Cup Icons",
    featuredClub: "Barcelona",
    fromClub: "Everton",
    toClub: "Tottenham Hotspur",
    photoUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Gary_Lineker_(cropped).jpg?width=600",
    photoNeutral: true,
    altSpellings: { fromClub: ["Everton FC"], toClub: ["Tottenham","Spurs"] },
  },
  {
    id: "miroslav-klose",
    name: "Miroslav Klose",
    category: "World Cup Icons",
    featuredClub: "Bayern Munich",
    fromClub: "Werder Bremen",
    toClub: "Lazio",
    photoUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/FIFA_WC-qualification_2014_-_Austria_vs._Germany_2012-09-11_-_Miroslav_Klose_01.JPG?width=600",
    photoNeutral: true,
    altSpellings: { fromClub: ["Bremen","SV Werder Bremen"], toClub: ["SS Lazio"] },
  },
  {
    id: "mario-gotze",
    name: "Mario Götze",
    category: "World Cup Icons",
    featuredClub: "Bayern Munich",
    fromClub: "Borussia Dortmund",
    toClub: "Borussia Dortmund",
    photoUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/FIFA_WC-qualification_2014_-_Austria_vs._Germany_2012-09-11_-_Mario_G%C3%B6tze_01.JPG?width=600",
    photoNeutral: true,
    altSpellings: { fromClub: ["Dortmund","BVB"], toClub: ["Dortmund","BVB"] },
  },
  {
    id: "james-rodriguez",
    name: "James Rodríguez",
    category: "World Cup Icons",
    featuredClub: "Monaco",
    fromClub: "Porto",
    toClub: "Real Madrid",
    photoUrl: null,
    photoNeutral: true,
    wiki: "James Rodríguez", // photo resolved at runtime from Wikipedia
    altSpellings: { fromClub: ["FC Porto"], toClub: ["Real Madrid CF"] },
  },
  {
    id: "kylian-mbappe",
    name: "Kylian Mbappé",
    category: "World Cup Icons",
    featuredClub: "Paris Saint-Germain",
    fromClub: "Monaco",
    toClub: "Real Madrid",
    photoUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Kylian_Mbapp%C3%A9_France.jpg?width=600",
    photoNeutral: true,
    altSpellings: { fromClub: ["AS Monaco"], toClub: ["Real Madrid CF"] },
  },
  {
    id: "jude-bellingham",
    name: "Jude Bellingham",
    category: "Modern Stars",
    featuredClub: "Borussia Dortmund",
    fromClub: "Birmingham City",
    toClub: "Real Madrid",
    photoUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Jude_Bellingham_2022-11-21_1.jpg?width=600",
    photoNeutral: true,
    altSpellings: { fromClub: ["Birmingham"], toClub: ["Real Madrid CF"] },
  },
  {
    id: "erling-haaland",
    name: "Erling Haaland",
    category: "Modern Stars",
    featuredClub: "Borussia Dortmund",
    fromClub: "Red Bull Salzburg",
    toClub: "Manchester City",
    photoUrl: null,
    photoNeutral: true,
    wiki: "Erling Haaland", // photo resolved at runtime from Wikipedia
    altSpellings: { fromClub: ["RB Salzburg","Salzburg","FC Salzburg"], toClub: ["Man City","MCFC"] },
  },
  {
    id: "victor-osimhen",
    name: "Victor Osimhen",
    category: "Modern Stars",
    featuredClub: "Lille",
    fromClub: "Charleroi",
    toClub: "Napoli",
    photoUrl: null,
    photoNeutral: true,
    wiki: "Victor Osimhen", // photo resolved at runtime from Wikipedia
    altSpellings: { fromClub: ["Sporting Charleroi","Royal Charleroi"], toClub: ["SSC Napoli"] },
  },
  {
    id: "darwin-nunez",
    name: "Darwin Núñez",
    category: "Modern Stars",
    featuredClub: "Benfica",
    fromClub: "Almería",
    toClub: "Liverpool",
    photoUrl: null,
    photoNeutral: true,
    wiki: "Darwin Núñez", // photo resolved at runtime from Wikipedia
    altSpellings: { fromClub: ["Almeria","UD Almeria"], toClub: ["Liverpool FC"] },
  },
  {
    id: "alexis-mac-allister",
    name: "Alexis Mac Allister",
    category: "Modern Stars",
    featuredClub: "Brighton & Hove Albion",
    fromClub: "Argentinos Juniors",
    toClub: "Liverpool",
    photoUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Alexis_Mac_Allister_WC_2022.jpg?width=600",
    photoNeutral: true,
    altSpellings: { fromClub: ["Argentinos"], toClub: ["Liverpool FC"] },
  },
  {
    id: "moises-caicedo",
    name: "Moisés Caicedo",
    category: "Modern Stars",
    featuredClub: "Brighton & Hove Albion",
    fromClub: "Independiente del Valle",
    toClub: "Chelsea",
    photoUrl: null,
    photoNeutral: true,
    wiki: "Moisés Caicedo", // photo resolved at runtime from Wikipedia
    altSpellings: { fromClub: ["IDV"], toClub: ["Chelsea FC"] },
  },
  {
    id: "josko-gvardiol",
    name: "Joško Gvardiol",
    category: "Modern Stars",
    featuredClub: "RB Leipzig",
    fromClub: "Dinamo Zagreb",
    toClub: "Manchester City",
    photoUrl: null,
    photoNeutral: true,
    wiki: "Joško Gvardiol", // photo resolved at runtime from Wikipedia
    altSpellings: { fromClub: ["GNK Dinamo Zagreb","Dynamo Zagreb"], toClub: ["Man City","MCFC"] },
  },
  {
    id: "aurelien-tchouameni",
    name: "Aurélien Tchouaméni",
    category: "Modern Stars",
    featuredClub: "Monaco",
    fromClub: "Bordeaux",
    toClub: "Real Madrid",
    photoUrl: null,
    photoNeutral: true,
    wiki: "Aurélien Tchouaméni", // photo resolved at runtime from Wikipedia
    altSpellings: { fromClub: ["Girondins de Bordeaux","Girondins"], toClub: ["Real Madrid CF"] },
  },
  {
    id: "alexander-isak",
    name: "Alexander Isak",
    category: "Modern Stars",
    featuredClub: "Real Sociedad",
    fromClub: "Borussia Dortmund",
    toClub: "Newcastle United",
    photoUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/UEFA_EURO_qualifiers_Sweden_vs_Spain_20191015_Alexander_Isak_3.jpg?width=600",
    photoNeutral: true,
    altSpellings: { fromClub: ["Dortmund","BVB"], toClub: ["Newcastle","NUFC"] },
  },
  {
    id: "bruno-fernandes",
    name: "Bruno Fernandes",
    category: "Modern Stars",
    featuredClub: "Sporting CP",
    fromClub: "Sampdoria",
    toClub: "Manchester United",
    photoUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Bruno_Fernandes_Portugal%2C_2018.jpg?width=600",
    photoNeutral: true,
    altSpellings: { fromClub: ["UC Sampdoria"], toClub: ["Man United","Man Utd","Manchester Utd","MUFC"] },
  },
  {
    id: "casemiro",
    name: "Casemiro",
    category: "Modern Stars",
    featuredClub: "Real Madrid",
    fromClub: "São Paulo",
    toClub: "Manchester United",
    photoUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Casemiro.jpg?width=600",
    photoNeutral: true,
    altSpellings: { fromClub: ["Sao Paulo","São Paulo FC","Sao Paulo FC"], toClub: ["Man United","Man Utd","Manchester Utd","MUFC"] },
  },
  {
    id: "rodri",
    name: "Rodri",
    category: "Modern Stars",
    featuredClub: "Atlético Madrid",
    fromClub: "Villarreal",
    toClub: "Manchester City",
    photoUrl: null,
    photoNeutral: true,
    wiki: "Rodri", // photo resolved at runtime from Wikipedia
    altSpellings: { fromClub: ["Villarreal CF","Villareal"], toClub: ["Man City","MCFC"] },
  },
  {
    id: "mohamed-salah",
    name: "Mohamed Salah",
    category: "Modern Stars",
    featuredClub: "Roma",
    fromClub: "Chelsea",
    toClub: "Liverpool",
    photoUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Mohamed_Salah_Ghaly.jpg?width=600",
    photoNeutral: true,
    altSpellings: { fromClub: ["Chelsea FC"], toClub: ["Liverpool FC"] },
  },
  {
    id: "dominik-szoboszlai",
    name: "Dominik Szoboszlai",
    category: "Modern Stars",
    featuredClub: "RB Leipzig",
    fromClub: "Red Bull Salzburg",
    toClub: "Liverpool",
    photoUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Szoboszlaiirl.jpg?width=600",
    photoNeutral: true,
    altSpellings: { fromClub: ["RB Salzburg","Salzburg","FC Salzburg"], toClub: ["Liverpool FC"] },
  },
  {
    id: "khvicha-kvaratskhelia",
    name: "Khvicha Kvaratskhelia",
    category: "Modern Stars",
    featuredClub: "Napoli",
    fromClub: "Dinamo Batumi",
    toClub: "Paris Saint-Germain",
    photoUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Khvicha_Kvaratskhelia_2019.jpg?width=600",
    photoNeutral: true,
    altSpellings: { fromClub: ["Dynamo Batumi"], toClub: ["PSG","Paris SG","Paris Saint Germain","Paris St-Germain","Paris St Germain"] },
  },
  {
    id: "julian-alvarez",
    name: "Julián Álvarez",
    category: "Modern Stars",
    featuredClub: "Manchester City",
    fromClub: "River Plate",
    toClub: "Atlético Madrid",
    photoUrl: null,
    photoNeutral: true,
    wiki: "Julián Álvarez", // photo resolved at runtime from Wikipedia
    altSpellings: { fromClub: ["CA River Plate"], toClub: ["Atletico Madrid","Atletico","Atleti","Atlético de Madrid"] },
  },
  {
    id: "achraf-hakimi",
    name: "Achraf Hakimi",
    category: "Modern Stars",
    featuredClub: "Inter Milan",
    fromClub: "Real Madrid",
    toClub: "Paris Saint-Germain",
    photoUrl: "https://commons.wikimedia.org/wiki/Special:FilePath/Iran-Morocco_by_soccer.ru_14_(Achraf_Hakimi).jpg?width=600",
    photoNeutral: true,
    altSpellings: { fromClub: ["Real Madrid CF"], toClub: ["PSG","Paris SG","Paris Saint Germain","Paris St-Germain","Paris St Germain"] },
  },
  {
    id: "leon-goretzka",
    name: "Leon Goretzka",
    category: "Modern Stars",
    featuredClub: "Schalke 04",
    fromClub: "VfL Bochum",
    toClub: "FC Bayern Munich",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Leon Goretzka", // photo resolved at runtime from Wikipedia
    daily: "2026-06-15", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-06-15 from Wikidata (unverified)
  },
  {
    id: "daniel-van-buyten",
    name: "Daniel Van Buyten",
    category: "Modern Stars",
    featuredClub: "Olympique de Marseille",
    fromClub: "Standard Liège",
    toClub: "Manchester City F.C.",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Daniel Van Buyten", // photo resolved at runtime from Wikipedia
    daily: "2026-06-15", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-06-15 from Wikidata (unverified)
  },
  {
    id: "leroy-sane",
    name: "Leroy Sané",
    category: "Modern Stars",
    featuredClub: "FC Bayern Munich",
    fromClub: "Manchester City F.C.",
    toClub: "Galatasaray S.K.",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Leroy Sané", // photo resolved at runtime from Wikipedia
    daily: "2026-06-15", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-06-15 from Wikidata (unverified)
  },
  {
    id: "alisson-becker",
    name: "Alisson Becker",
    category: "Modern Stars",
    featuredClub: "AS Roma",
    fromClub: "S.C. Internacional",
    toClub: "Liverpool F.C.",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Alisson Becker", // photo resolved at runtime from Wikipedia
    daily: "2026-06-15", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-06-15 from Wikidata (unverified)
  },
  {
    id: "atsushi-yanagisawa",
    name: "Atsushi Yanagisawa",
    category: "Modern Stars",
    featuredClub: "A.C.R. Messina",
    fromClub: "U.C. Sampdoria",
    toClub: "Kashima Antlers",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Atsushi Yanagisawa", // photo resolved at runtime from Wikipedia
    daily: "2026-06-15", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-06-15 from Wikidata (unverified)
  },
  {
    id: "emile-heskey",
    name: "Emile Heskey",
    category: "Premier League Legends",
    featuredClub: "Liverpool F.C.",
    fromClub: "Leicester City F.C.",
    toClub: "Birmingham City F.C.",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Emile Heskey", // photo resolved at runtime from Wikipedia
    daily: "2026-06-15", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-06-15 from Wikidata (unverified)
  },
  {
    id: "kazuma-watanabe",
    name: "Kazuma Watanabe",
    category: "Modern Stars",
    featuredClub: "Vissel Kobe",
    fromClub: "FC Tokyo",
    toClub: "Gamba Osaka",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Kazuma Watanabe", // photo resolved at runtime from Wikipedia
    daily: "2026-06-15", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-06-15 from Wikidata (unverified)
  },
  {
    id: "darijo-srna",
    name: "Darijo Srna",
    category: "Premier League Legends",
    featuredClub: "FC Shakhtar Donetsk",
    fromClub: "HNK Hajduk Split",
    toClub: "Cagliari Calcio",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Darijo Srna", // photo resolved at runtime from Wikipedia
    daily: "2026-06-15", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-06-15 from Wikidata (unverified)
  },
  {
    id: "hideaki-kitajima",
    name: "Hideaki Kitajima",
    category: "Modern Stars",
    featuredClub: "Kashiwa Reysol",
    fromClub: "Shimizu S-Pulse",
    toClub: "Roasso Kumamoto",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Hideaki Kitajima", // photo resolved at runtime from Wikipedia
    daily: "2026-06-15", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-06-15 from Wikidata (unverified)
  },
  {
    id: "javier-mascherano",
    name: "Javier Mascherano",
    category: "La Liga",
    featuredClub: "Fc Barcelona",
    fromClub: "Liverpool F.C.",
    toClub: "Hebei F.C.",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Javier Mascherano", // photo resolved at runtime from Wikipedia
    daily: "2026-06-15", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-06-15 from Wikidata (unverified)
  },
  {
    id: "blaise-matuidi",
    name: "Blaise Matuidi",
    category: "Modern Stars",
    featuredClub: "Paris Saint-Germain FC",
    fromClub: "AS Saint-Étienne",
    toClub: "Juventus FC",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Blaise Matuidi", // photo resolved at runtime from Wikipedia
    daily: "2026-06-16", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-06-16 from Wikidata (unverified)
  },
  {
    id: "gennaro-gattuso",
    name: "Gennaro Gattuso",
    category: "Modern Stars",
    featuredClub: "AC Milan",
    fromClub: "U.S. Salernitana 1919",
    toClub: "FC Sion",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Gennaro Gattuso", // photo resolved at runtime from Wikipedia
    daily: "2026-06-16", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-06-16 from Wikidata (unverified)
  },
  {
    id: "karl-heinz-rummenigge",
    name: "Karl-Heinz Rummenigge",
    category: "Modern Stars",
    featuredClub: "Inter Milan",
    fromClub: "FC Bayern Munich",
    toClub: "Servette FC",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Karl-Heinz Rummenigge", // photo resolved at runtime from Wikipedia
    daily: "2026-06-16", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-06-16 from Wikidata (unverified)
  },
  {
    id: "ashley-young",
    name: "Ashley Young",
    category: "Premier League Legends",
    featuredClub: "Manchester United F.C.",
    fromClub: "Aston Villa F.C.",
    toClub: "Inter Milan",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Ashley Young", // photo resolved at runtime from Wikipedia
    daily: "2026-06-16", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-06-16 from Wikidata (unverified)
  },
  {
    id: "didi",
    name: "Didi",
    category: "Modern Stars",
    featuredClub: "Fluminense F.C.",
    fromClub: "Madureira Esporte Clube",
    toClub: "Botafogo F.R.",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Didi", // photo resolved at runtime from Wikipedia
    daily: "2026-06-16", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-06-16 from Wikidata (unverified)
  },
  {
    id: "gheorghe-hagi",
    name: "Gheorghe Hagi",
    category: "Modern Stars",
    featuredClub: "FC Sportul Studențesc București",
    fromClub: "SSC Farul Constanța",
    toClub: "FCSB",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Gheorghe Hagi", // photo resolved at runtime from Wikipedia
    daily: "2026-06-16", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-06-16 from Wikidata (unverified)
  },
  {
    id: "lukas-podolski",
    name: "Lukas Podolski",
    category: "Modern Stars",
    featuredClub: "FC Bayern Munich",
    fromClub: "1. FC Köln",
    toClub: "1. FC Köln",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Lukas Podolski", // photo resolved at runtime from Wikipedia
    daily: "2026-06-16", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-06-16 from Wikidata (unverified)
  },
  {
    id: "kim-yong-sik",
    name: "Kim Yong-sik",
    category: "Modern Stars",
    featuredClub: "Pyongyang FC",
    fromClub: "Gyeongseong FC",
    toClub: "Gyeongseong FC",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Kim Yong-sik", // photo resolved at runtime from Wikipedia
    daily: "2026-06-16", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-06-16 from Wikidata (unverified)
  },
  {
    id: "daigo-nishi",
    name: "Daigo Nishi",
    category: "Modern Stars",
    featuredClub: "Kashima Antlers",
    fromClub: "Albirex Niigata",
    toClub: "Vissel Kobe",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Daigo Nishi", // photo resolved at runtime from Wikipedia
    daily: "2026-06-16", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-06-16 from Wikidata (unverified)
  },
  {
    id: "denis-law",
    name: "Denis Law",
    category: "Premier League Legends",
    featuredClub: "Manchester United F.C.",
    fromClub: "Torino FC",
    toClub: "Manchester City F.C.",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Denis Law", // photo resolved at runtime from Wikipedia
    daily: "2026-06-16", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-06-16 from Wikidata (unverified)
  },
  {
    id: "alexia-putellas",
    name: "Alexia Putellas",
    category: "Modern Stars",
    featuredClub: "Levante UD Women",
    fromClub: "RCD Espanyol Femenino",
    toClub: "FC Barcelona Femení",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Alexia Putellas", // photo resolved at runtime from Wikipedia
    daily: "2026-06-17", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-06-17 from Wikidata (unverified)
  },
  {
    id: "alex-oxlade-chamberlain",
    name: "Alex Oxlade-Chamberlain",
    category: "Premier League Legends",
    featuredClub: "Arsenal F.C.",
    fromClub: "Southampton F.C.",
    toClub: "Liverpool F.C.",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Alex Oxlade-Chamberlain", // photo resolved at runtime from Wikipedia
    daily: "2026-06-17", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-06-17 from Wikidata (unverified)
  },
  {
    id: "dino-zoff",
    name: "Dino Zoff",
    category: "Modern Stars",
    featuredClub: "SSC Napoli",
    fromClub: "Mantova 1911",
    toClub: "Juventus FC",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Dino Zoff", // photo resolved at runtime from Wikipedia
    daily: "2026-06-17", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-06-17 from Wikidata (unverified)
  },
  {
    id: "johan-neeskens",
    name: "Johan Neeskens",
    category: "La Liga",
    featuredClub: "Fc Barcelona",
    fromClub: "AFC Ajax",
    toClub: "New York Cosmos",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Johan Neeskens", // photo resolved at runtime from Wikipedia
    daily: "2026-06-17", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-06-17 from Wikidata (unverified)
  },
  {
    id: "atsuto-uchida",
    name: "Atsuto Uchida",
    category: "Modern Stars",
    featuredClub: "Schalke 04",
    fromClub: "Kashima Antlers",
    toClub: "1. FC Union Berlin",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Atsuto Uchida", // photo resolved at runtime from Wikipedia
    daily: "2026-06-17", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-06-17 from Wikidata (unverified)
  },
  {
    id: "marcelo-bielsa",
    name: "Marcelo Bielsa",
    category: "La Liga",
    featuredClub: "Club Sport Emelec",
    fromClub: "Newell's Old Boys",
    toClub: "Argentino de Rosario",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Marcelo Bielsa", // photo resolved at runtime from Wikipedia
    daily: "2026-06-17", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-06-17 from Wikidata (unverified)
  },
  {
    id: "lucas-biglia",
    name: "Lucas Biglia",
    category: "Modern Stars",
    featuredClub: "R.S.C. Anderlecht",
    fromClub: "Club Atlético Independiente",
    toClub: "SS Lazio",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Lucas Biglia", // photo resolved at runtime from Wikipedia
    daily: "2026-06-17", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-06-17 from Wikidata (unverified)
  },
  {
    id: "gojko-kacar",
    name: "Gojko Kačar",
    category: "Modern Stars",
    featuredClub: "Hamburger SV",
    fromClub: "Hertha BSC",
    toClub: "Cerezo Osaka",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Gojko Kačar", // photo resolved at runtime from Wikipedia
    daily: "2026-06-17", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-06-17 from Wikidata (unverified)
  },
  {
    id: "kai-havertz",
    name: "Kai Havertz",
    category: "Premier League Legends",
    featuredClub: "Chelsea F.C.",
    fromClub: "Bayer 04 Leverkusen",
    toClub: "Arsenal F.C.",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Kai Havertz", // photo resolved at runtime from Wikipedia
    daily: "2026-06-17", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-06-17 from Wikidata (unverified)
  },
  {
    id: "giuseppe-meazza",
    name: "Giuseppe Meazza",
    category: "Modern Stars",
    featuredClub: "AC Milan",
    fromClub: "Inter Milan",
    toClub: "Juventus FC",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Giuseppe Meazza", // photo resolved at runtime from Wikipedia
    daily: "2026-06-17", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-06-17 from Wikidata (unverified)
  },
  {
    id: "hiroki-yamada",
    name: "Hiroki Yamada",
    category: "Modern Stars",
    featuredClub: "Karlsruher SC",
    fromClub: "Júbilo Iwata",
    toClub: "Júbilo Iwata",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Hiroki Yamada", // photo resolved at runtime from Wikipedia
    daily: "2026-06-19", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-06-19 from Wikidata (unverified)
  },
  {
    id: "daisuke-oku",
    name: "Daisuke Oku",
    category: "Modern Stars",
    featuredClub: "Yokohama F. Marinos",
    fromClub: "Júbilo Iwata",
    toClub: "Yokohama FC",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Daisuke Oku", // photo resolved at runtime from Wikipedia
    daily: "2026-06-19", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-06-19 from Wikidata (unverified)
  },
  {
    id: "david-luiz",
    name: "David Luiz",
    category: "Modern Stars",
    featuredClub: "S.L. Benfica",
    fromClub: "E.C. Vitória",
    toClub: "Chelsea F.C.",
    photoUrl: null,
    photoNeutral: false,
    wiki: "David Luiz", // photo resolved at runtime from Wikipedia
    daily: "2026-06-19", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-06-19 from Wikidata (unverified)
  },
  {
    id: "david-seaman",
    name: "David Seaman",
    category: "Premier League Legends",
    featuredClub: "Arsenal F.C.",
    fromClub: "Queens Park Rangers F.C.",
    toClub: "Manchester City F.C.",
    photoUrl: null,
    photoNeutral: false,
    wiki: "David Seaman", // photo resolved at runtime from Wikipedia
    daily: "2026-06-19", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-06-19 from Wikidata (unverified)
  },
  {
    id: "fabian-schar",
    name: "Fabian Schär",
    category: "Modern Stars",
    featuredClub: "FC Basel",
    fromClub: "FC Wil 1900",
    toClub: "TSG 1899 Hoffenheim",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Fabian Schär", // photo resolved at runtime from Wikipedia
    daily: "2026-06-19", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-06-19 from Wikidata (unverified)
  },
  {
    id: "claudio-bravo",
    name: "Claudio Bravo",
    category: "La Liga",
    featuredClub: "Real Sociedad",
    fromClub: "Club Social y Deportivo Colo Colo",
    toClub: "Fc Barcelona",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Claudio Bravo", // photo resolved at runtime from Wikipedia
    daily: "2026-06-19", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-06-19 from Wikidata (unverified)
  },
  {
    id: "arthur-antunes-coimbra",
    name: "Arthur Antunes Coimbra",
    category: "Modern Stars",
    featuredClub: "Clube de Regatas do Flamengo",
    fromClub: "Udinese Calcio",
    toClub: "Kashima Antlers",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Arthur Antunes Coimbra", // photo resolved at runtime from Wikipedia
    daily: "2026-06-19", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-06-19 from Wikidata (unverified)
  },
  {
    id: "jose-mourinho",
    name: "José Mourinho",
    category: "Modern Stars",
    featuredClub: "G.D. Sesimbra",
    fromClub: "C.F. Os Belenenses",
    toClub: "Comércio e Indústria",
    photoUrl: null,
    photoNeutral: false,
    wiki: "José Mourinho", // photo resolved at runtime from Wikipedia
    daily: "2026-06-19", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-06-19 from Wikidata (unverified)
  },
  {
    id: "claude-makelele",
    name: "Claude Makelélé",
    category: "Modern Stars",
    featuredClub: "FC Nantes",
    fromClub: "Stade Brestois 29",
    toClub: "Olympique de Marseille",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Claude Makelélé", // photo resolved at runtime from Wikipedia
    daily: "2026-06-19", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-06-19 from Wikidata (unverified)
  },
  {
    id: "guido-buchwald",
    name: "Guido Buchwald",
    category: "Modern Stars",
    featuredClub: "VfB Stuttgart",
    fromClub: "Stuttgarter Kickers",
    toClub: "Urawa Red Diamonds",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Guido Buchwald", // photo resolved at runtime from Wikipedia
    daily: "2026-06-19", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-06-19 from Wikidata (unverified)
  },
  {
    id: "jamie-vardy",
    name: "Jamie Vardy",
    category: "Modern Stars",
    featuredClub: "Leicester City F.C.",
    fromClub: "Fleetwood Town F.C.",
    toClub: "US Cremonese",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Jamie Vardy", // photo resolved at runtime from Wikipedia
    daily: "2026-06-20", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-06-20 from Wikidata (unverified)
  },
  {
    id: "marco-reus",
    name: "Marco Reus",
    category: "Modern Stars",
    featuredClub: "Borussia Dortmund",
    fromClub: "Borussia Mönchengladbach",
    toClub: "LA Galaxy",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Marco Reus", // photo resolved at runtime from Wikipedia
    daily: "2026-06-20", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-06-20 from Wikidata (unverified)
  },
  {
    id: "hakan-sukur",
    name: "Hakan Şükür",
    category: "Modern Stars",
    featuredClub: "Galatasaray S.K.",
    fromClub: "Torino FC",
    toClub: "Inter Milan",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Hakan Şükür", // photo resolved at runtime from Wikipedia
    daily: "2026-06-20", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-06-20 from Wikidata (unverified)
  },
  {
    id: "jeremy-toulalan",
    name: "Jérémy Toulalan",
    category: "Modern Stars",
    featuredClub: "Olympique Lyonnais",
    fromClub: "FC Nantes",
    toClub: "Málaga CF",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Jérémy Toulalan", // photo resolved at runtime from Wikipedia
    daily: "2026-06-20", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-06-20 from Wikidata (unverified)
  },
  {
    id: "bernd-leno",
    name: "Bernd Leno",
    category: "Premier League Legends",
    featuredClub: "Arsenal F.C.",
    fromClub: "Bayer 04 Leverkusen",
    toClub: "Fulham F.C.",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Bernd Leno", // photo resolved at runtime from Wikipedia
    daily: "2026-06-20", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-06-20 from Wikidata (unverified)
  },
  {
    id: "careca",
    name: "Careca",
    category: "Modern Stars",
    featuredClub: "SSC Napoli",
    fromClub: "São Paulo FC",
    toClub: "Kashiwa Reysol",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Careca", // photo resolved at runtime from Wikipedia
    daily: "2026-06-20", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-06-20 from Wikidata (unverified)
  },
  {
    id: "hideo-hashimoto",
    name: "Hideo Hashimoto",
    category: "Modern Stars",
    featuredClub: "Vissel Kobe",
    fromClub: "Gamba Osaka",
    toClub: "Cerezo Osaka",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Hideo Hashimoto", // photo resolved at runtime from Wikipedia
    daily: "2026-06-20", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-06-20 from Wikidata (unverified)
  },
  {
    id: "bacary-sagna",
    name: "Bacary Sagna",
    category: "Premier League Legends",
    featuredClub: "Arsenal F.C.",
    fromClub: "AJ Auxerre",
    toClub: "Manchester City F.C.",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Bacary Sagna", // photo resolved at runtime from Wikipedia
    daily: "2026-06-20", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-06-20 from Wikidata (unverified)
  },
  {
    id: "jasper-cillessen",
    name: "Jasper Cillessen",
    category: "Modern Stars",
    featuredClub: "AFC Ajax",
    fromClub: "N.E.C.",
    toClub: "Fc Barcelona",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Jasper Cillessen", // photo resolved at runtime from Wikipedia
    daily: "2026-06-20", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-06-20 from Wikidata (unverified)
  },
  {
    id: "alfredo-di-stefano",
    name: "Alfredo Di Stéfano",
    category: "La Liga",
    featuredClub: "Real Madrid Club de Fútbol",
    fromClub: "Millonarios",
    toClub: "RCD Espanyol de Barcelona",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Alfredo Di Stéfano", // photo resolved at runtime from Wikipedia
    daily: "2026-06-20", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-06-20 from Wikidata (unverified)
  },
  {
    id: "jens-lehmann",
    name: "Jens Lehmann",
    category: "Premier League Legends",
    featuredClub: "Arsenal F.C.",
    fromClub: "Borussia Dortmund",
    toClub: "VfB Stuttgart",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Jens Lehmann", // photo resolved at runtime from Wikipedia
    daily: "2026-06-22", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-06-22 from Wikidata (unverified)
  },
  {
    id: "konstantin-zyryanov",
    name: "Konstantin Zyryanov",
    category: "Premier League Legends",
    featuredClub: "FC Zenit Saint Petersburg",
    fromClub: "FC Torpedo Moscow",
    toClub: "FC Zenit-2",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Konstantin Zyryanov", // photo resolved at runtime from Wikipedia
    daily: "2026-06-22", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-06-22 from Wikidata (unverified)
  },
  {
    id: "aaron-lennon",
    name: "Aaron Lennon",
    category: "Premier League Legends",
    featuredClub: "Tottenham Hotspur F.C.",
    fromClub: "Leeds United F.C.",
    toClub: "Everton F.C.",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Aaron Lennon", // photo resolved at runtime from Wikipedia
    daily: "2026-06-22", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-06-22 from Wikidata (unverified)
  },
  {
    id: "joao-moutinh0",
    name: "João Moutinh0",
    category: "Modern Stars",
    featuredClub: "Sporting CP",
    fromClub: "Sporting CP B",
    toClub: "FC Porto",
    photoUrl: null,
    photoNeutral: false,
    wiki: "João Moutinh0", // photo resolved at runtime from Wikipedia
    daily: "2026-06-22", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-06-22 from Wikidata (unverified)
  },
  {
    id: "hakan-calhanoglu",
    name: "Hakan Çalhanoğlu",
    category: "Modern Stars",
    featuredClub: "AC Milan",
    fromClub: "Bayer 04 Leverkusen",
    toClub: "Inter Milan",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Hakan Çalhanoğlu", // photo resolved at runtime from Wikipedia
    daily: "2026-06-22", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-06-22 from Wikidata (unverified)
  },
  {
    id: "maarten-stekelenburg",
    name: "Maarten Stekelenburg",
    category: "Premier League Legends",
    featuredClub: "Everton F.C.",
    fromClub: "Southampton F.C.",
    toClub: "AFC Ajax",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Maarten Stekelenburg", // photo resolved at runtime from Wikipedia
    daily: "2026-06-22", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-06-22 from Wikidata (unverified)
  },
  {
    id: "fernandinho",
    name: "Fernandinho",
    category: "Premier League Legends",
    featuredClub: "Manchester City F.C.",
    fromClub: "FC Shakhtar Donetsk",
    toClub: "Club Athletico Paranaense",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Fernandinho", // photo resolved at runtime from Wikipedia
    daily: "2026-06-22", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-06-22 from Wikidata (unverified)
  },
  {
    id: "gary-medel",
    name: "Gary Medel",
    category: "Modern Stars",
    featuredClub: "Bologna F.C. 1909",
    fromClub: "Beşiktaş J.K. (Football)",
    toClub: "CR Vasco da Gama",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Gary Medel", // photo resolved at runtime from Wikipedia
    daily: "2026-06-22", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-06-22 from Wikidata (unverified)
  },
  {
    id: "go-oiwa",
    name: "Go Oiwa",
    category: "Modern Stars",
    featuredClub: "Júbilo Iwata",
    fromClub: "Nagoya Grampus",
    toClub: "Kashima Antlers",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Go Oiwa", // photo resolved at runtime from Wikipedia
    daily: "2026-06-22", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-06-22 from Wikidata (unverified)
  },
  {
    id: "esteban-cambiasso",
    name: "Esteban Cambiasso",
    category: "Modern Stars",
    featuredClub: "Inter Milan",
    fromClub: "Real Madrid Club de Fútbol",
    toClub: "Leicester City F.C.",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Esteban Cambiasso", // photo resolved at runtime from Wikipedia
    daily: "2026-06-22", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-06-22 from Wikidata (unverified)
  },
  {
    id: "diego-simeone",
    name: "Diego Simeone",
    category: "Modern Stars",
    featuredClub: "SS Lazio",
    fromClub: "Inter Milan",
    toClub: "Atlético Madrid",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Diego Simeone", // photo resolved at runtime from Wikipedia
    daily: "2026-06-24", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-06-24 from Wikidata (unverified)
  },
  {
    id: "eric-abidal",
    name: "Eric Abidal",
    category: "La Liga",
    featuredClub: "Fc Barcelona",
    fromClub: "Olympique Lyonnais",
    toClub: "AS Monaco FC",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Eric Abidal", // photo resolved at runtime from Wikipedia
    daily: "2026-06-24", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-06-24 from Wikidata (unverified)
  },
  {
    id: "jorge-valdano",
    name: "Jorge Valdano",
    category: "Modern Stars",
    featuredClub: "Real Zaragoza",
    fromClub: "Deportivo Alavés",
    toClub: "Real Madrid Club de Fútbol",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Jorge Valdano", // photo resolved at runtime from Wikipedia
    daily: "2026-06-24", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-06-24 from Wikidata (unverified)
  },
  {
    id: "jorginho",
    name: "Jorginho",
    category: "Modern Stars",
    featuredClub: "Clube de Regatas do Flamengo",
    fromClub: "America Football Club",
    toClub: "Bayer 04 Leverkusen",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Jorginho", // photo resolved at runtime from Wikipedia
    daily: "2026-06-24", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-06-24 from Wikidata (unverified)
  },
  {
    id: "hiroki-sakai",
    name: "Hiroki Sakai",
    category: "Modern Stars",
    featuredClub: "Olympique de Marseille",
    fromClub: "Hannover 96",
    toClub: "Urawa Red Diamonds",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Hiroki Sakai", // photo resolved at runtime from Wikipedia
    daily: "2026-06-24", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-06-24 from Wikidata (unverified)
  },
  {
    id: "dragan-stojkovic",
    name: "Dragan Stojković",
    category: "Modern Stars",
    featuredClub: "FK Crvena zvezda",
    fromClub: "FK Radnički Niš",
    toClub: "Olympique de Marseille",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Dragan Stojković", // photo resolved at runtime from Wikipedia
    daily: "2026-06-24", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-06-24 from Wikidata (unverified)
  },
  {
    id: "lucas-moura",
    name: "Lucas Moura",
    category: "Modern Stars",
    featuredClub: "Paris Saint-Germain FC",
    fromClub: "São Paulo FC",
    toClub: "Tottenham Hotspur F.C.",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Lucas Moura", // photo resolved at runtime from Wikipedia
    daily: "2026-06-24", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-06-24 from Wikidata (unverified)
  },
  {
    id: "gianluca-zambrotta",
    name: "Gianluca Zambrotta",
    category: "Modern Stars",
    featuredClub: "Juventus FC",
    fromClub: "SSC Bari",
    toClub: "Fc Barcelona",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Gianluca Zambrotta", // photo resolved at runtime from Wikipedia
    daily: "2026-06-24", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-06-24 from Wikidata (unverified)
  },
  {
    id: "hugo-lloris",
    name: "Hugo Lloris",
    category: "Premier League Legends",
    featuredClub: "Tottenham Hotspur F.C.",
    fromClub: "Olympique Lyonnais",
    toClub: "Los Angeles FC",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Hugo Lloris", // photo resolved at runtime from Wikipedia
    daily: "2026-06-24", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-06-24 from Wikidata (unverified)
  },
  {
    id: "fabio-capello",
    name: "Fabio Capello",
    category: "Modern Stars",
    featuredClub: "Juventus FC",
    fromClub: "AS Roma",
    toClub: "AC Milan",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Fabio Capello", // photo resolved at runtime from Wikipedia
    daily: "2026-06-24", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-06-24 from Wikidata (unverified)
  },
  {
    id: "just-fontaine",
    name: "Just Fontaine",
    category: "Modern Stars",
    featuredClub: "OGC Nice",
    fromClub: "US Marocaine Casablanca",
    toClub: "Stade de Reims",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Just Fontaine", // photo resolved at runtime from Wikipedia
    daily: "2026-06-26", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-06-26 from Wikidata (unverified)
  },
  {
    id: "frank-de-boer",
    name: "Frank de Boer",
    category: "La Liga",
    featuredClub: "Fc Barcelona",
    fromClub: "AFC Ajax",
    toClub: "Galatasaray S.K.",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Frank de Boer", // photo resolved at runtime from Wikipedia
    daily: "2026-06-26", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-06-26 from Wikidata (unverified)
  },
  {
    id: "dani-olmo",
    name: "Dani Olmo",
    category: "La Liga",
    featuredClub: "Fc Barcelona",
    fromClub: "RCD Espanyol de Barcelona",
    toClub: "GNK Dinamo Zagreb",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Dani Olmo", // photo resolved at runtime from Wikipedia
    daily: "2026-06-26", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-06-26 from Wikidata (unverified)
  },
  {
    id: "george-weah",
    name: "George Weah",
    category: "Modern Stars",
    featuredClub: "AC Milan",
    fromClub: "Paris Saint-Germain FC",
    toClub: "Chelsea F.C.",
    photoUrl: null,
    photoNeutral: false,
    wiki: "George Weah", // photo resolved at runtime from Wikipedia
    daily: "2026-06-26", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-06-26 from Wikidata (unverified)
  },
  {
    id: "daisuke-ichikawa",
    name: "Daisuke Ichikawa",
    category: "Modern Stars",
    featuredClub: "Fujieda MYFC",
    fromClub: "Mito HollyHock",
    toClub: "FC Imabari",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Daisuke Ichikawa", // photo resolved at runtime from Wikipedia
    daily: "2026-06-26", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-06-26 from Wikidata (unverified)
  },
  {
    id: "hotaru-yamaguchi",
    name: "Hotaru Yamaguchi",
    category: "Modern Stars",
    featuredClub: "Vissel Kobe",
    fromClub: "Cerezo Osaka",
    toClub: "V-Varen Nagasaki",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Hotaru Yamaguchi", // photo resolved at runtime from Wikipedia
    daily: "2026-06-26", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-06-26 from Wikidata (unverified)
  },
  {
    id: "koji-yamase",
    name: "Koji Yamase",
    category: "Modern Stars",
    featuredClub: "Yokohama F. Marinos",
    fromClub: "Urawa Red Diamonds",
    toClub: "Kawasaki Frontale",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Koji Yamase", // photo resolved at runtime from Wikipedia
    daily: "2026-06-26", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-06-26 from Wikidata (unverified)
  },
  {
    id: "cesar-luis-menotti",
    name: "César Luis Menotti",
    category: "Modern Stars",
    featuredClub: "New York Generals",
    fromClub: "Club Atlético Rosario Central",
    toClub: "Santos F.C.",
    photoUrl: null,
    photoNeutral: false,
    wiki: "César Luis Menotti", // photo resolved at runtime from Wikipedia
    daily: "2026-06-26", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-06-26 from Wikidata (unverified)
  },
  {
    id: "carlo-ancelotti",
    name: "Carlo Ancelotti",
    category: "Modern Stars",
    featuredClub: "AS Roma",
    fromClub: "Parma Calcio 1913",
    toClub: "AC Milan",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Carlo Ancelotti", // photo resolved at runtime from Wikipedia
    daily: "2026-06-26", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-06-26 from Wikidata (unverified)
  },
  {
    id: "eusebio",
    name: "Eusébio",
    category: "Modern Stars",
    featuredClub: "S.L. Benfica",
    fromClub: "C.D. Maxaquene",
    toClub: "Club de Fútbol Monterrey",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Eusébio", // photo resolved at runtime from Wikipedia
    daily: "2026-06-26", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-06-26 from Wikidata (unverified)
  },
  {
    id: "ali-daei",
    name: "Ali Daei",
    category: "Modern Stars",
    featuredClub: "Hertha BSC",
    fromClub: "FC Bayern Munich",
    toClub: "Al Shabab Al Arabi Club",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Ali Daei", // photo resolved at runtime from Wikipedia
    daily: "2026-06-28", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-06-28 from Wikidata (unverified)
  },
  {
    id: "daniel-agger",
    name: "Daniel Agger",
    category: "Premier League Legends",
    featuredClub: "Liverpool F.C.",
    fromClub: "Brøndby IF",
    toClub: "Brøndby IF",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Daniel Agger", // photo resolved at runtime from Wikipedia
    daily: "2026-06-28", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-06-28 from Wikidata (unverified)
  },
  {
    id: "marek-hamsik",
    name: "Marek Hamšík",
    category: "Modern Stars",
    featuredClub: "SSC Napoli",
    fromClub: "Brescia Calcio",
    toClub: "Dalian Professional F.C.",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Marek Hamšík", // photo resolved at runtime from Wikipedia
    daily: "2026-06-28", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-06-28 from Wikidata (unverified)
  },
  {
    id: "andy-robertson",
    name: "Andy Robertson",
    category: "Premier League Legends",
    featuredClub: "Hull City A.F.C.",
    fromClub: "Dundee United F.C.",
    toClub: "Liverpool F.C.",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Andy Robertson", // photo resolved at runtime from Wikipedia
    daily: "2026-06-28", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-06-28 from Wikidata (unverified)
  },
  {
    id: "hisato-sato",
    name: "Hisato Sato",
    category: "Modern Stars",
    featuredClub: "Sanfrecce Hiroshima",
    fromClub: "Vegalta Sendai",
    toClub: "Nagoya Grampus",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Hisato Sato", // photo resolved at runtime from Wikipedia
    daily: "2026-06-28", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-06-28 from Wikidata (unverified)
  },
  {
    id: "dejan-stankovic",
    name: "Dejan Stanković",
    category: "Modern Stars",
    featuredClub: "SS Lazio",
    fromClub: "FK Crvena zvezda",
    toClub: "Inter Milan",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Dejan Stanković", // photo resolved at runtime from Wikipedia
    daily: "2026-06-28", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-06-28 from Wikidata (unverified)
  },
  {
    id: "marcel-desailly",
    name: "Marcel Desailly",
    category: "Premier League Legends",
    featuredClub: "Chelsea F.C.",
    fromClub: "AC Milan",
    toClub: "Al-Gharafa SC",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Marcel Desailly", // photo resolved at runtime from Wikipedia
    daily: "2026-06-28", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-06-28 from Wikidata (unverified)
  },
  {
    id: "axel-witsel",
    name: "Axel Witsel",
    category: "Premier League Legends",
    featuredClub: "FC Zenit Saint Petersburg",
    fromClub: "S.L. Benfica",
    toClub: "Tianjin Tianhai F.C.",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Axel Witsel", // photo resolved at runtime from Wikipedia
    daily: "2026-06-28", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-06-28 from Wikidata (unverified)
  },
  {
    id: "hiroshi-kiyotake",
    name: "Hiroshi Kiyotake",
    category: "Modern Stars",
    featuredClub: "Cerezo Osaka",
    fromClub: "Sevilla FC",
    toClub: "Sagan Tosu",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Hiroshi Kiyotake", // photo resolved at runtime from Wikipedia
    daily: "2026-06-28", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-06-28 from Wikidata (unverified)
  },
  {
    id: "avraam-papadopoulos",
    name: "Avraam Papadopoulos",
    category: "Modern Stars",
    featuredClub: "Olympiacos F.C.",
    fromClub: "Aris Thessaloniki F.C.",
    toClub: "Trabzonspor",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Avraam Papadopoulos", // photo resolved at runtime from Wikipedia
    daily: "2026-06-28", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-06-28 from Wikidata (unverified)
  },
  {
    id: "jean-pierre-papin",
    name: "Jean-Pierre Papin",
    category: "Modern Stars",
    featuredClub: "Olympique de Marseille",
    fromClub: "Club Brugge K.V.",
    toClub: "AC Milan",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Jean-Pierre Papin", // photo resolved at runtime from Wikipedia
    daily: "2026-06-29", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-06-29 from Wikidata (unverified)
  },
  {
    id: "dani-carvajal",
    name: "Dani Carvajal",
    category: "Modern Stars",
    featuredClub: "Bayer 04 Leverkusen",
    fromClub: "Real Madrid Castilla",
    toClub: "Real Madrid Club de Fútbol",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Dani Carvajal", // photo resolved at runtime from Wikipedia
    daily: "2026-06-29", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-06-29 from Wikidata (unverified)
  },
  {
    id: "daiki-iwamasa",
    name: "Daiki Iwamasa",
    category: "Modern Stars",
    featuredClub: "Fagiano Okayama",
    fromClub: "Police Tebrau F.C.",
    toClub: "Tokyo United FC",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Daiki Iwamasa", // photo resolved at runtime from Wikipedia
    daily: "2026-06-29", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-06-29 from Wikidata (unverified)
  },
  {
    id: "gianluigi-donnarumma",
    name: "Gianluigi Donnarumma",
    category: "Modern Stars",
    featuredClub: "Paris Saint-Germain FC",
    fromClub: "AC Milan",
    toClub: "Manchester City F.C.",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Gianluigi Donnarumma", // photo resolved at runtime from Wikipedia
    daily: "2026-06-29", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-06-29 from Wikidata (unverified)
  },
  {
    id: "daisuke-suzuki",
    name: "Daisuke Suzuki",
    category: "Modern Stars",
    featuredClub: "Gimnàstic de Tarragona",
    fromClub: "Kashiwa Reysol",
    toClub: "Kashiwa Reysol",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Daisuke Suzuki", // photo resolved at runtime from Wikipedia
    daily: "2026-06-29", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-06-29 from Wikidata (unverified)
  },
  {
    id: "javier-pastore",
    name: "Javier Pastore",
    category: "Modern Stars",
    featuredClub: "Paris Saint-Germain FC",
    fromClub: "Palermo F.C.",
    toClub: "AS Roma",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Javier Pastore", // photo resolved at runtime from Wikipedia
    daily: "2026-06-29", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-06-29 from Wikidata (unverified)
  },
  {
    id: "lucas-digne",
    name: "Lucas Digne",
    category: "Premier League Legends",
    featuredClub: "Everton F.C.",
    fromClub: "FC Barcelona",
    toClub: "Aston Villa F.C.",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Lucas Digne", // photo resolved at runtime from Wikipedia
    daily: "2026-06-29", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-06-29 from Wikidata (unverified)
  },
  {
    id: "david-de-gea",
    name: "David de Gea",
    category: "Premier League Legends",
    featuredClub: "Manchester United F.C.",
    fromClub: "Atlético Madrid",
    toClub: "ACF Fiorentina",
    photoUrl: null,
    photoNeutral: false,
    wiki: "David de Gea", // photo resolved at runtime from Wikipedia
    daily: "2026-06-29", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-06-29 from Wikidata (unverified)
  },
  {
    id: "bastian-schweinsteiger",
    name: "Bastian Schweinsteiger",
    category: "Premier League Legends",
    featuredClub: "Manchester United F.C.",
    fromClub: "FC Bayern Munich",
    toClub: "Chicago Fire FC",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Bastian Schweinsteiger", // photo resolved at runtime from Wikipedia
    daily: "2026-06-29", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-06-29 from Wikidata (unverified)
  },
  {
    id: "marcus-rashford",
    name: "Marcus Rashford",
    category: "Premier League Legends",
    featuredClub: "Aston Villa F.C.",
    fromClub: "Manchester United F.C.",
    toClub: "FC Barcelona",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Marcus Rashford", // photo resolved at runtime from Wikipedia
    daily: "2026-06-29", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-06-29 from Wikidata (unverified)
  },
  {
    id: "gianluca-vialli",
    name: "Gianluca Vialli",
    category: "Modern Stars",
    featuredClub: "U.C. Sampdoria",
    fromClub: "US Cremonese",
    toClub: "Juventus FC",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Gianluca Vialli", // photo resolved at runtime from Wikipedia
    daily: "2026-06-30", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-06-30 from Wikidata (unverified)
  },
  {
    id: "danijel-subasic",
    name: "Danijel Subašić",
    category: "Modern Stars",
    featuredClub: "AS Monaco FC",
    fromClub: "HNK Hajduk Split",
    toClub: "HNK Hajduk Split",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Danijel Subašić", // photo resolved at runtime from Wikipedia
    daily: "2026-06-30", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-06-30 from Wikidata (unverified)
  },
  {
    id: "keiji-tamada",
    name: "Keiji Tamada",
    category: "Modern Stars",
    featuredClub: "Nagoya Grampus",
    fromClub: "Kashiwa Reysol",
    toClub: "Cerezo Osaka",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Keiji Tamada", // photo resolved at runtime from Wikipedia
    daily: "2026-06-30", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-06-30 from Wikidata (unverified)
  },
  {
    id: "garrincha",
    name: "Garrincha",
    category: "Modern Stars",
    featuredClub: "Clube de Regatas do Flamengo",
    fromClub: "CR Vasco da Gama",
    toClub: "Olaria Atlético Clube",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Garrincha", // photo resolved at runtime from Wikipedia
    daily: "2026-06-30", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-06-30 from Wikidata (unverified)
  },
  {
    id: "koki-mizuno",
    name: "Koki Mizuno",
    category: "Modern Stars",
    featuredClub: "Celtic F.C.",
    fromClub: "JEF United Chiba",
    toClub: "Kashiwa Reysol",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Koki Mizuno", // photo resolved at runtime from Wikipedia
    daily: "2026-06-30", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-06-30 from Wikidata (unverified)
  },
  {
    id: "marcus-tulio-tanaka",
    name: "Marcus Tulio Tanaka",
    category: "Modern Stars",
    featuredClub: "Urawa Red Diamonds",
    fromClub: "Mito HollyHock",
    toClub: "Nagoya Grampus",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Marcus Tulio Tanaka", // photo resolved at runtime from Wikipedia
    daily: "2026-06-30", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-06-30 from Wikidata (unverified)
  },
  {
    id: "jungo-fujimoto",
    name: "Jungo Fujimoto",
    category: "Modern Stars",
    featuredClub: "Nagoya Grampus",
    fromClub: "Shimizu S-Pulse",
    toClub: "Yokohama F. Marinos",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Jungo Fujimoto", // photo resolved at runtime from Wikipedia
    daily: "2026-06-30", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-06-30 from Wikidata (unverified)
  },
  {
    id: "gael-clichy",
    name: "Gaël Clichy",
    category: "Premier League Legends",
    featuredClub: "Arsenal F.C.",
    fromClub: "AS Cannes",
    toClub: "Manchester City F.C.",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Gaël Clichy", // photo resolved at runtime from Wikipedia
    daily: "2026-06-30", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-06-30 from Wikidata (unverified)
  },
  {
    id: "alessandro-del-piero",
    name: "Alessandro Del Piero",
    category: "Modern Stars",
    featuredClub: "Juventus FC",
    fromClub: "Calcio Padova",
    toClub: "Sydney FC",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Alessandro Del Piero", // photo resolved at runtime from Wikipedia
    daily: "2026-06-30", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-06-30 from Wikidata (unverified)
  },
  {
    id: "laurent-koscielny",
    name: "Laurent Koscielny",
    category: "Premier League Legends",
    featuredClub: "Arsenal F.C.",
    fromClub: "F.C. Lorient",
    toClub: "FC Girondins de Bordeaux",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Laurent Koscielny", // photo resolved at runtime from Wikipedia
    daily: "2026-06-30", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-06-30 from Wikidata (unverified)
  },
  {
    id: "junya-tanaka",
    name: "Junya Tanaka",
    category: "Modern Stars",
    featuredClub: "Vissel Kobe",
    fromClub: "Kashiwa Reysol",
    toClub: "FC Gifu",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Junya Tanaka", // photo resolved at runtime from Wikipedia
    daily: "2026-07-01", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-07-01 from Wikidata (unverified)
  },
  {
    id: "christian-eriksen",
    name: "Christian Eriksen",
    category: "Premier League Legends",
    featuredClub: "Tottenham Hotspur F.C.",
    fromClub: "AFC Ajax",
    toClub: "Inter Milan",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Christian Eriksen", // photo resolved at runtime from Wikipedia
    daily: "2026-07-01", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-07-01 from Wikidata (unverified)
  },
  {
    id: "brahim-diaz",
    name: "Brahim Díaz",
    category: "La Liga",
    featuredClub: "Real Madrid Club de Fútbol",
    fromClub: "Manchester City F.C.",
    toClub: "AC Milan",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Brahim Díaz", // photo resolved at runtime from Wikipedia
    daily: "2026-07-01", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-07-01 from Wikidata (unverified)
  },
  {
    id: "domagoj-vida",
    name: "Domagoj Vida",
    category: "Premier League Legends",
    featuredClub: "FC Dynamo Kyiv",
    fromClub: "GNK Dinamo Zagreb",
    toClub: "Beşiktaş J.K. (Football)",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Domagoj Vida", // photo resolved at runtime from Wikipedia
    daily: "2026-07-01", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-07-01 from Wikidata (unverified)
  },
  {
    id: "koji-nakata",
    name: "Koji Nakata",
    category: "Modern Stars",
    featuredClub: "FC Basel",
    fromClub: "Olympique de Marseille",
    toClub: "Kashima Antlers",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Koji Nakata", // photo resolved at runtime from Wikipedia
    daily: "2026-07-01", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-07-01 from Wikidata (unverified)
  },
  {
    id: "marco-verratti",
    name: "Marco Verratti",
    category: "Modern Stars",
    featuredClub: "Paris Saint-Germain FC",
    fromClub: "Delfino Pescara 1936",
    toClub: "Al-Arabi SC",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Marco Verratti", // photo resolved at runtime from Wikipedia
    daily: "2026-07-01", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-07-01 from Wikidata (unverified)
  },
  {
    id: "davor-suker",
    name: "Davor Šuker",
    category: "La Liga",
    featuredClub: "Sevilla FC",
    fromClub: "GNK Dinamo Zagreb",
    toClub: "Real Madrid Club de Fútbol",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Davor Šuker", // photo resolved at runtime from Wikipedia
    daily: "2026-07-01", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-07-01 from Wikidata (unverified)
  },
  {
    id: "daisuke-sakata",
    name: "Daisuke Sakata",
    category: "Modern Stars",
    featuredClub: "Aris Thessaloniki F.C.",
    fromClub: "Yokohama F. Marinos",
    toClub: "FC Tokyo",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Daisuke Sakata", // photo resolved at runtime from Wikipedia
    daily: "2026-07-01", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-07-01 from Wikidata (unverified)
  },
  {
    id: "gabriel-jesus",
    name: "Gabriel Jesus",
    category: "Premier League Legends",
    featuredClub: "Manchester City F.C.",
    fromClub: "Sociedade Esportiva Palmeiras",
    toClub: "Arsenal F.C.",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Gabriel Jesus", // photo resolved at runtime from Wikipedia
    daily: "2026-07-01", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-07-01 from Wikidata (unverified)
  },
  {
    id: "cacau",
    name: "Cacau",
    category: "Modern Stars",
    featuredClub: "VfB Stuttgart",
    fromClub: "1. FC Nürnberg",
    toClub: "Cerezo Osaka",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Cacau", // photo resolved at runtime from Wikipedia
    daily: "2026-07-01", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-07-01 from Wikidata (unverified)
  },
  {
    id: "bryan-ruiz",
    name: "Bryan Ruiz",
    category: "Modern Stars",
    featuredClub: "KAA Gent",
    fromClub: "Liga Deportiva Alajuelense",
    toClub: "FC Twente",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Bryan Ruiz", // photo resolved at runtime from Wikipedia
    daily: "2026-07-02", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-07-02 from Wikidata (unverified)
  },
  {
    id: "cesar-azpilicueta",
    name: "César Azpilicueta",
    category: "Premier League Legends",
    featuredClub: "Chelsea F.C.",
    fromClub: "Olympique de Marseille",
    toClub: "Atlético Madrid",
    photoUrl: null,
    photoNeutral: false,
    wiki: "César Azpilicueta", // photo resolved at runtime from Wikipedia
    daily: "2026-07-02", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-07-02 from Wikidata (unverified)
  },
  {
    id: "joshua-kennedy",
    name: "Joshua Kennedy",
    category: "Modern Stars",
    featuredClub: "Nagoya Grampus",
    fromClub: "Karlsruher SC",
    toClub: "Melbourne City FC",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Joshua Kennedy", // photo resolved at runtime from Wikipedia
    daily: "2026-07-02", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-07-02 from Wikidata (unverified)
  },
  {
    id: "corentin-tolisso",
    name: "Corentin Tolisso",
    category: "Modern Stars",
    featuredClub: "FC Bayern Munich",
    fromClub: "Olympique Lyonnais",
    toClub: "Olympique Lyonnais",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Corentin Tolisso", // photo resolved at runtime from Wikipedia
    daily: "2026-07-02", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-07-02 from Wikidata (unverified)
  },
  {
    id: "brendan-rodgers",
    name: "Brendan Rodgers",
    category: "Modern Stars",
    featuredClub: "Reading F.C.",
    fromClub: "Ballymena United F.C.",
    toClub: "Newport (IOW) F.C.",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Brendan Rodgers", // photo resolved at runtime from Wikipedia
    daily: "2026-07-02", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-07-02 from Wikidata (unverified)
  },
  {
    id: "hisashi-kurosaki",
    name: "Hisashi Kurosaki",
    category: "Modern Stars",
    featuredClub: "Kashima Antlers",
    fromClub: "Honda FC",
    toClub: "Kyoto Sanga FC",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Hisashi Kurosaki", // photo resolved at runtime from Wikipedia
    daily: "2026-07-02", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-07-02 from Wikidata (unverified)
  },
  {
    id: "hansi-flick",
    name: "Hansi Flick",
    category: "Modern Stars",
    featuredClub: "FC Bayern Munich",
    fromClub: "SV Sandhausen",
    toClub: "1. FC Köln",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Hansi Flick", // photo resolved at runtime from Wikipedia
    daily: "2026-07-02", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-07-02 from Wikidata (unverified)
  },
  {
    id: "gerd-muller",
    name: "Gerd Müller",
    category: "Modern Stars",
    featuredClub: "FC Bayern Munich",
    fromClub: "TSV 1861 Nördlingen",
    toClub: "Fort Lauderdale Strikers",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Gerd Müller", // photo resolved at runtime from Wikipedia
    daily: "2026-07-02", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-07-02 from Wikidata (unverified)
  },
  {
    id: "benjamin-pavard",
    name: "Benjamin Pavard",
    category: "Modern Stars",
    featuredClub: "FC Bayern Munich",
    fromClub: "VfB Stuttgart",
    toClub: "Inter Milan",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Benjamin Pavard", // photo resolved at runtime from Wikipedia
    daily: "2026-07-02", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-07-02 from Wikidata (unverified)
  },
  {
    id: "akira-narahashi",
    name: "Akira Narahashi",
    category: "Modern Stars",
    featuredClub: "Kashima Antlers",
    fromClub: "Shonan Bellmare",
    toClub: "Shonan Bellmare",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Akira Narahashi", // photo resolved at runtime from Wikipedia
    daily: "2026-07-02", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-07-02 from Wikidata (unverified)
  },
  {
    id: "aleksandar-kolarov",
    name: "Aleksandar Kolarov",
    category: "Premier League Legends",
    featuredClub: "Manchester City F.C.",
    fromClub: "SS Lazio",
    toClub: "AS Roma",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Aleksandar Kolarov", // photo resolved at runtime from Wikipedia
    daily: "2026-07-04", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-07-04 from Wikidata (unverified)
  },
  {
    id: "aitana-bonmati",
    name: "Aitana Bonmatí",
    category: "La Liga",
    featuredClub: "FC Barcelona",
    fromClub: "CF Cubelles",
    toClub: "FC Barcelona B",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Aitana Bonmatí", // photo resolved at runtime from Wikipedia
    daily: "2026-07-04", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-07-04 from Wikidata (unverified)
  },
  {
    id: "jules-kounde",
    name: "Jules Koundé",
    category: "La Liga",
    featuredClub: "Sevilla FC",
    fromClub: "FC Girondins de Bordeaux",
    toClub: "FC Barcelona",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Jules Koundé", // photo resolved at runtime from Wikipedia
    daily: "2026-07-04", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-07-04 from Wikidata (unverified)
  },
  {
    id: "alexandre-lacazette",
    name: "Alexandre Lacazette",
    category: "Premier League Legends",
    featuredClub: "Arsenal F.C.",
    fromClub: "Olympique Lyonnais",
    toClub: "Olympique Lyonnais",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Alexandre Lacazette", // photo resolved at runtime from Wikipedia
    daily: "2026-07-04", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-07-04 from Wikidata (unverified)
  },
  {
    id: "gunnar-nordahl",
    name: "Gunnar Nordahl",
    category: "Modern Stars",
    featuredClub: "AC Milan",
    fromClub: "IFK Norrköping FK",
    toClub: "AS Roma",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Gunnar Nordahl", // photo resolved at runtime from Wikipedia
    daily: "2026-07-04", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-07-04 from Wikidata (unverified)
  },
  {
    id: "dusan-vlahovic",
    name: "Dušan Vlahović",
    category: "Modern Stars",
    featuredClub: "ACF Fiorentina",
    fromClub: "FK Partizan",
    toClub: "Juventus FC",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Dušan Vlahović", // photo resolved at runtime from Wikipedia
    daily: "2026-07-04", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-07-04 from Wikidata (unverified)
  },
  {
    id: "holger-badstuber",
    name: "Holger Badstuber",
    category: "Modern Stars",
    featuredClub: "VfB Stuttgart",
    fromClub: "Schalke 04",
    toClub: "FC Luzern",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Holger Badstuber", // photo resolved at runtime from Wikipedia
    daily: "2026-07-04", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-07-04 from Wikidata (unverified)
  },
  {
    id: "freddie-ljungberg",
    name: "Freddie Ljungberg",
    category: "Premier League Legends",
    featuredClub: "Arsenal F.C.",
    fromClub: "Halmstads BK",
    toClub: "West Ham United F.C.",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Freddie Ljungberg", // photo resolved at runtime from Wikipedia
    daily: "2026-07-04", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-07-04 from Wikidata (unverified)
  },
  {
    id: "erik-ten-hag",
    name: "Erik ten Hag",
    category: "Modern Stars",
    featuredClub: "FC Twente",
    fromClub: "De Graafschap",
    toClub: "RKC Waalwijk",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Erik ten Hag", // photo resolved at runtime from Wikipedia
    daily: "2026-07-04", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-07-04 from Wikidata (unverified)
  },
  {
    id: "juan-mata",
    name: "Juan Mata",
    category: "Premier League Legends",
    featuredClub: "Manchester United F.C.",
    fromClub: "Chelsea F.C.",
    toClub: "Galatasaray S.K.",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Juan Mata", // photo resolved at runtime from Wikipedia
    daily: "2026-07-04", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-07-04 from Wikidata (unverified)
  },
  {
    id: "javier-zanetti",
    name: "Javier Zanetti",
    category: "La Liga",
    featuredClub: "Club Atlético Banfield",
    fromClub: "Club Atlético Talleres de Remedios de Escalada",
    toClub: "Inter Milan",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Javier Zanetti", // photo resolved at runtime from Wikipedia
    daily: "2026-07-05", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-07-05 from Wikidata (unverified)
  },
  {
    id: "marcelo-vieira",
    name: "Marcelo Vieira",
    category: "La Liga",
    featuredClub: "Real Madrid Club de Fútbol",
    fromClub: "Fluminense F.C.",
    toClub: "Olympiacos F.C.",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Marcelo Vieira", // photo resolved at runtime from Wikipedia
    daily: "2026-07-05", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-07-05 from Wikidata (unverified)
  },
  {
    id: "andriy-yarmolenko",
    name: "Andriy Yarmolenko",
    category: "Premier League Legends",
    featuredClub: "FC Dynamo Kyiv",
    fromClub: "FC Dynamo-2 Kyiv",
    toClub: "Borussia Dortmund",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Andriy Yarmolenko", // photo resolved at runtime from Wikipedia
    daily: "2026-07-05", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-07-05 from Wikidata (unverified)
  },
  {
    id: "jupp-heynckes",
    name: "Jupp Heynckes",
    category: "Modern Stars",
    featuredClub: "Hannover 96",
    fromClub: "Borussia Mönchengladbach",
    toClub: "Borussia Mönchengladbach",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Jupp Heynckes", // photo resolved at runtime from Wikipedia
    daily: "2026-07-05", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-07-05 from Wikidata (unverified)
  },
  {
    id: "emre-can",
    name: "Emre Can",
    category: "Premier League Legends",
    featuredClub: "Liverpool F.C.",
    fromClub: "Bayer 04 Leverkusen",
    toClub: "Juventus FC",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Emre Can", // photo resolved at runtime from Wikipedia
    daily: "2026-07-05", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-07-05 from Wikidata (unverified)
  },
  {
    id: "daniel-passarella",
    name: "Daniel Passarella",
    category: "La Liga",
    featuredClub: "Club Atlético River Plate",
    fromClub: "Club Atlético Sarmiento",
    toClub: "ACF Fiorentina",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Daniel Passarella", // photo resolved at runtime from Wikipedia
    daily: "2026-07-05", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-07-05 from Wikidata (unverified)
  },
  {
    id: "ignazio-abate",
    name: "Ignazio Abate",
    category: "Modern Stars",
    featuredClub: "SSC Napoli",
    fromClub: "AC Milan",
    toClub: "Piacenza Calcio",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Ignazio Abate", // photo resolved at runtime from Wikipedia
    daily: "2026-07-05", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-07-05 from Wikidata (unverified)
  },
  {
    id: "ivan-strinic",
    name: "Ivan Strinić",
    category: "Modern Stars",
    featuredClub: "HNK Hajduk Split",
    fromClub: "NK Hrvatski Dragovoljac",
    toClub: "FC Dnipro",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Ivan Strinić", // photo resolved at runtime from Wikipedia
    daily: "2026-07-05", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-07-05 from Wikidata (unverified)
  },
  {
    id: "adil-rami",
    name: "Adil Rami",
    category: "Modern Stars",
    featuredClub: "Lille OSC",
    fromClub: "Étoile Fréjus Saint-Raphaël",
    toClub: "Valencia CF",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Adil Rami", // photo resolved at runtime from Wikipedia
    daily: "2026-07-05", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-07-05 from Wikidata (unverified)
  },
  {
    id: "jay-jay-okocha",
    name: "Jay-Jay Okocha",
    category: "Modern Stars",
    featuredClub: "Eintracht Frankfurt",
    fromClub: "Borussia Neunkirchen",
    toClub: "Fenerbahçe Istanbul",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Jay-Jay Okocha", // photo resolved at runtime from Wikipedia
    daily: "2026-07-05", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-07-05 from Wikidata (unverified)
  },
  {
    id: "makoto-hasebe",
    name: "Makoto Hasebe",
    category: "Modern Stars",
    featuredClub: "VfL Wolfsburg",
    fromClub: "Urawa Red Diamonds",
    toClub: "1. FC Nürnberg",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Makoto Hasebe", // photo resolved at runtime from Wikipedia
    daily: "2026-07-08", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-07-08 from Wikidata (unverified)
  },
  {
    id: "marcelo-brozovic",
    name: "Marcelo Brozović",
    category: "Modern Stars",
    featuredClub: "Inter Milan",
    fromClub: "GNK Dinamo Zagreb",
    toClub: "Al-Nassr",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Marcelo Brozović", // photo resolved at runtime from Wikipedia
    daily: "2026-07-08", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-07-08 from Wikidata (unverified)
  },
  {
    id: "filipe-luis",
    name: "Filipe Luís",
    category: "La Liga",
    featuredClub: "Atlético Madrid",
    fromClub: "Deportivo de A Coruña",
    toClub: "Chelsea F.C.",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Filipe Luís", // photo resolved at runtime from Wikipedia
    daily: "2026-07-08", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-07-08 from Wikidata (unverified)
  },
  {
    id: "laurent-blanc",
    name: "Laurent Blanc",
    category: "Modern Stars",
    featuredClub: "Inter Milan",
    fromClub: "Olympique de Marseille",
    toClub: "Manchester United F.C.",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Laurent Blanc", // photo resolved at runtime from Wikipedia
    daily: "2026-07-08", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-07-08 from Wikidata (unverified)
  },
  {
    id: "kota-yoshihara",
    name: "Kota Yoshihara",
    category: "Modern Stars",
    featuredClub: "Gamba Osaka",
    fromClub: "Hokkaido Consadole Sapporo",
    toClub: "RB Omiya Ardija",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Kota Yoshihara", // photo resolved at runtime from Wikipedia
    daily: "2026-07-08", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-07-08 from Wikidata (unverified)
  },
  {
    id: "daijiro-takakuwa",
    name: "Daijiro Takakuwa",
    category: "Modern Stars",
    featuredClub: "Kashima Antlers",
    fromClub: "Yokohama F. Marinos",
    toClub: "Tokyo Verdy",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Daijiro Takakuwa", // photo resolved at runtime from Wikipedia
    daily: "2026-07-08", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-07-08 from Wikidata (unverified)
  },
  {
    id: "andre-onana",
    name: "André Onana",
    category: "Modern Stars",
    featuredClub: "AFC Ajax",
    fromClub: "Jong Ajax",
    toClub: "Inter Milan",
    photoUrl: null,
    photoNeutral: false,
    wiki: "André Onana", // photo resolved at runtime from Wikipedia
    daily: "2026-07-08", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-07-08 from Wikidata (unverified)
  },
  {
    id: "gareth-southgate",
    name: "Gareth Southgate",
    category: "Premier League Legends",
    featuredClub: "Aston Villa F.C.",
    fromClub: "Crystal Palace F.C.",
    toClub: "Middlesbrough F.C.",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Gareth Southgate", // photo resolved at runtime from Wikipedia
    daily: "2026-07-08", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-07-08 from Wikidata (unverified)
  },
  {
    id: "kevin-keegan",
    name: "Kevin Keegan",
    category: "Premier League Legends",
    featuredClub: "Liverpool F.C.",
    fromClub: "Scunthorpe United F.C.",
    toClub: "Hamburger SV",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Kevin Keegan", // photo resolved at runtime from Wikipedia
    daily: "2026-07-08", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-07-08 from Wikidata (unverified)
  },
  {
    id: "hideto-takahashi",
    name: "Hideto Takahashi",
    category: "Modern Stars",
    featuredClub: "Sagan Tosu",
    fromClub: "Vissel Kobe",
    toClub: "Yokohama FC",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Hideto Takahashi", // photo resolved at runtime from Wikipedia
    daily: "2026-07-08", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-07-08 from Wikidata (unverified)
  },
  {
    id: "ivica-olic",
    name: "Ivica Olić",
    category: "Premier League Legends",
    featuredClub: "PFC CSKA Moscow",
    fromClub: "GNK Dinamo Zagreb",
    toClub: "Hamburger SV",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Ivica Olić", // photo resolved at runtime from Wikipedia
    daily: "2026-07-09", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-07-09 from Wikidata (unverified)
  },
  {
    id: "ferran-torres",
    name: "Ferran Torres",
    category: "La Liga",
    featuredClub: "Valencia CF",
    fromClub: "Valencia CF Mestalla",
    toClub: "Manchester City F.C.",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Ferran Torres", // photo resolved at runtime from Wikipedia
    daily: "2026-07-09", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-07-09 from Wikidata (unverified)
  },
  {
    id: "darren-fletcher",
    name: "Darren Fletcher",
    category: "Modern Stars",
    featuredClub: "West Bromwich Albion F.C.",
    fromClub: "Manchester United F.C.",
    toClub: "Stoke City F.C.",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Darren Fletcher", // photo resolved at runtime from Wikipedia
    daily: "2026-07-09", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-07-09 from Wikidata (unverified)
  },
  {
    id: "kisho-yano",
    name: "Kisho Yano",
    category: "Modern Stars",
    featuredClub: "Albirex Niigata",
    fromClub: "Kashiwa Reysol",
    toClub: "SC Freiburg",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Kisho Yano", // photo resolved at runtime from Wikipedia
    daily: "2026-07-09", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-07-09 from Wikidata (unverified)
  },
  {
    id: "kazuya-yamamura",
    name: "Kazuya Yamamura",
    category: "Modern Stars",
    featuredClub: "Cerezo Osaka",
    fromClub: "Kashima Antlers",
    toClub: "Kawasaki Frontale",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Kazuya Yamamura", // photo resolved at runtime from Wikipedia
    daily: "2026-07-09", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-07-09 from Wikidata (unverified)
  },
  {
    id: "atsuhiro-miura",
    name: "Atsuhiro Miura",
    category: "Modern Stars",
    featuredClub: "Tokyo Verdy",
    fromClub: "Yokohama F. Marinos",
    toClub: "Vissel Kobe",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Atsuhiro Miura", // photo resolved at runtime from Wikipedia
    daily: "2026-07-09", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-07-09 from Wikidata (unverified)
  },
  {
    id: "ayase-ueda",
    name: "Ayase Ueda",
    category: "Modern Stars",
    featuredClub: "Cercle Brugge K.S.V.",
    fromClub: "Kashima Antlers",
    toClub: "Feyenoord Rotterdam",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Ayase Ueda", // photo resolved at runtime from Wikipedia
    daily: "2026-07-09", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-07-09 from Wikidata (unverified)
  },
  {
    id: "emre-belozoglu",
    name: "Emre Belözoğlu",
    category: "Modern Stars",
    featuredClub: "Inter Milan",
    fromClub: "Galatasaray S.K.",
    toClub: "Newcastle United F.C.",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Emre Belözoğlu", // photo resolved at runtime from Wikipedia
    daily: "2026-07-09", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-07-09 from Wikidata (unverified)
  },
  {
    id: "hisashi-kato",
    name: "Hisashi Kato",
    category: "Modern Stars",
    featuredClub: "Shimizu S-Pulse",
    fromClub: "Tokyo Verdy",
    toClub: "Tokyo Verdy",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Hisashi Kato", // photo resolved at runtime from Wikipedia
    daily: "2026-07-09", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-07-09 from Wikidata (unverified)
  },
  {
    id: "lucio",
    name: "Lúcio",
    category: "Modern Stars",
    featuredClub: "FC Bayern Munich",
    fromClub: "Bayer 04 Leverkusen",
    toClub: "Inter Milan",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Lúcio", // photo resolved at runtime from Wikipedia
    daily: "2026-07-09", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-07-09 from Wikidata (unverified)
  },
  {
    id: "gilberto-silva",
    name: "Gilberto Silva",
    category: "Premier League Legends",
    featuredClub: "Arsenal F.C.",
    fromClub: "Clube Atlético Mineiro",
    toClub: "Panathinaikos F.C.",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Gilberto Silva", // photo resolved at runtime from Wikipedia
    daily: "2026-07-10", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-07-10 from Wikidata (unverified)
  },
  {
    id: "jose-callejon",
    name: "José Callejón",
    category: "Modern Stars",
    featuredClub: "SSC Napoli",
    fromClub: "Real Madrid Club de Fútbol",
    toClub: "ACF Fiorentina",
    photoUrl: null,
    photoNeutral: false,
    wiki: "José Callejón", // photo resolved at runtime from Wikipedia
    daily: "2026-07-10", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-07-10 from Wikidata (unverified)
  },
  {
    id: "federico-valverde",
    name: "Federico Valverde",
    category: "Modern Stars",
    featuredClub: "Real Madrid Castilla",
    fromClub: "Club Atlético Peñarol",
    toClub: "Deportivo de A Coruña",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Federico Valverde", // photo resolved at runtime from Wikipedia
    daily: "2026-07-10", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-07-10 from Wikidata (unverified)
  },
  {
    id: "eden-hazard",
    name: "Eden Hazard",
    category: "Premier League Legends",
    featuredClub: "Chelsea F.C.",
    fromClub: "Lille OSC",
    toClub: "Real Madrid Club de Fútbol",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Eden Hazard", // photo resolved at runtime from Wikipedia
    daily: "2026-07-10", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-07-10 from Wikidata (unverified)
  },
  {
    id: "gerardo-martino",
    name: "Gerardo Martino",
    category: "La Liga",
    featuredClub: "Newell's Old Boys",
    fromClub: "C.D. Tenerife",
    toClub: "Club Atlético Lanús",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Gerardo Martino", // photo resolved at runtime from Wikipedia
    daily: "2026-07-10", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-07-10 from Wikidata (unverified)
  },
  {
    id: "cesar-sampaio",
    name: "César Sampaio",
    category: "Modern Stars",
    featuredClub: "Sociedade Esportiva Palmeiras",
    fromClub: "Santos F.C.",
    toClub: "Yokohama Flügels",
    photoUrl: null,
    photoNeutral: false,
    wiki: "César Sampaio", // photo resolved at runtime from Wikipedia
    daily: "2026-07-10", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-07-10 from Wikidata (unverified)
  },
  {
    id: "eiji-kawashima",
    name: "Eiji Kawashima",
    category: "Modern Stars",
    featuredClub: "Kawasaki Frontale",
    fromClub: "Nagoya Grampus",
    toClub: "Lierse S.K.",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Eiji Kawashima", // photo resolved at runtime from Wikipedia
    daily: "2026-07-10", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-07-10 from Wikidata (unverified)
  },
  {
    id: "gervinho",
    name: "Gervinho",
    category: "Modern Stars",
    featuredClub: "AS Roma",
    fromClub: "Arsenal F.C.",
    toClub: "Hebei F.C.",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Gervinho", // photo resolved at runtime from Wikipedia
    daily: "2026-07-10", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-07-10 from Wikidata (unverified)
  },
  {
    id: "breel-embolo",
    name: "Breel Embolo",
    category: "Modern Stars",
    featuredClub: "Schalke 04",
    fromClub: "FC Basel",
    toClub: "Borussia Mönchengladbach",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Breel Embolo", // photo resolved at runtime from Wikipedia
    daily: "2026-07-10", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-07-10 from Wikidata (unverified)
  },
  {
    id: "dante",
    name: "Dante",
    category: "Modern Stars",
    featuredClub: "FC Bayern Munich",
    fromClub: "Borussia Mönchengladbach",
    toClub: "VfL Wolfsburg",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Dante", // photo resolved at runtime from Wikipedia
    daily: "2026-07-10", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-07-10 from Wikidata (unverified)
  },
  {
    id: "adrian-mutu",
    name: "Adrian Mutu",
    category: "Modern Stars",
    featuredClub: "ACF Fiorentina",
    fromClub: "Juventus FC",
    toClub: "AC Cesena",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Adrian Mutu", // photo resolved at runtime from Wikipedia
    daily: "2026-07-11", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-07-11 from Wikidata (unverified)
  },
  {
    id: "gotoku-sakai",
    name: "Gōtoku Sakai",
    category: "Modern Stars",
    featuredClub: "Hamburger SV",
    fromClub: "VfB Stuttgart",
    toClub: "Vissel Kobe",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Gōtoku Sakai", // photo resolved at runtime from Wikipedia
    daily: "2026-07-11", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-07-11 from Wikidata (unverified)
  },
  {
    id: "jerzy-dudek",
    name: "Jerzy Dudek",
    category: "Premier League Legends",
    featuredClub: "Liverpool F.C.",
    fromClub: "Feyenoord Rotterdam",
    toClub: "Real Madrid Club de Fútbol",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Jerzy Dudek", // photo resolved at runtime from Wikipedia
    daily: "2026-07-11", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-07-11 from Wikidata (unverified)
  },
  {
    id: "luis-diaz",
    name: "Luis Díaz",
    category: "Premier League Legends",
    featuredClub: "Liverpool F.C.",
    fromClub: "FC Porto",
    toClub: "FC Bayern Munich",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Luis Díaz", // photo resolved at runtime from Wikipedia
    daily: "2026-07-11", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-07-11 from Wikidata (unverified)
  },
  {
    id: "erik-lamela",
    name: "Erik Lamela",
    category: "Premier League Legends",
    featuredClub: "Tottenham Hotspur F.C.",
    fromClub: "AS Roma",
    toClub: "Sevilla FC",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Erik Lamela", // photo resolved at runtime from Wikipedia
    daily: "2026-07-11", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-07-11 from Wikidata (unverified)
  },
  {
    id: "alex-iwobi",
    name: "Alex Iwobi",
    category: "Premier League Legends",
    featuredClub: "Everton F.C.",
    fromClub: "Arsenal F.C.",
    toClub: "Fulham F.C.",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Alex Iwobi", // photo resolved at runtime from Wikipedia
    daily: "2026-07-11", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-07-11 from Wikidata (unverified)
  },
  {
    id: "kenichi-uemura",
    name: "Kenichi Uemura",
    category: "Modern Stars",
    featuredClub: "Tokyo Verdy",
    fromClub: "Cerezo Osaka",
    toClub: "YSCC Yokohama",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Kenichi Uemura", // photo resolved at runtime from Wikipedia
    daily: "2026-07-11", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-07-11 from Wikidata (unverified)
  },
  {
    id: "bobby-robson",
    name: "Bobby Robson",
    category: "Modern Stars",
    featuredClub: "West Bromwich Albion F.C.",
    fromClub: "Fulham F.C.",
    toClub: "Fulham F.C.",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Bobby Robson", // photo resolved at runtime from Wikipedia
    daily: "2026-07-11", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-07-11 from Wikidata (unverified)
  },
  {
    id: "kensuke-nagai",
    name: "Kensuke Nagai",
    category: "Modern Stars",
    featuredClub: "FC Tokyo",
    fromClub: "Nagoya Grampus",
    toClub: "Nagoya Grampus",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Kensuke Nagai", // photo resolved at runtime from Wikipedia
    daily: "2026-07-11", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-07-11 from Wikidata (unverified)
  },
  {
    id: "louis-van-gaal",
    name: "Louis van Gaal",
    category: "Modern Stars",
    featuredClub: "Sparta Rotterdam",
    fromClub: "SC Telstar",
    toClub: "AZ Alkmaar",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Louis van Gaal", // photo resolved at runtime from Wikipedia
    daily: "2026-07-11", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-07-11 from Wikidata (unverified)
  },
  {
    id: "marc-overmars",
    name: "Marc Overmars",
    category: "Modern Stars",
    featuredClub: "AFC Ajax",
    fromClub: "Go Ahead Eagles",
    toClub: "Arsenal F.C.",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Marc Overmars", // photo resolved at runtime from Wikipedia
    daily: "2026-07-12", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-07-12 from Wikidata (unverified)
  },
  {
    id: "kalidou-koulibaly",
    name: "Kalidou Koulibaly",
    category: "Modern Stars",
    featuredClub: "SSC Napoli",
    fromClub: "K.R.C. Genk",
    toClub: "Chelsea F.C.",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Kalidou Koulibaly", // photo resolved at runtime from Wikipedia
    daily: "2026-07-12", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-07-12 from Wikidata (unverified)
  },
  {
    id: "john-heitinga",
    name: "John Heitinga",
    category: "Premier League Legends",
    featuredClub: "Everton F.C.",
    fromClub: "Atlético Madrid",
    toClub: "Fulham F.C.",
    photoUrl: null,
    photoNeutral: false,
    wiki: "John Heitinga", // photo resolved at runtime from Wikipedia
    daily: "2026-07-12", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-07-12 from Wikidata (unverified)
  },
  {
    id: "kazuaki-tasaka",
    name: "Kazuaki Tasaka",
    category: "Modern Stars",
    featuredClub: "Shimizu S-Pulse",
    fromClub: "Shonan Bellmare",
    toClub: "Cerezo Osaka",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Kazuaki Tasaka", // photo resolved at runtime from Wikipedia
    daily: "2026-07-12", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-07-12 from Wikidata (unverified)
  },
  {
    id: "kolo-toure",
    name: "Kolo Touré",
    category: "Premier League Legends",
    featuredClub: "Arsenal F.C.",
    fromClub: "ASEC Mimosas",
    toClub: "Manchester City F.C.",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Kolo Touré", // photo resolved at runtime from Wikipedia
    daily: "2026-07-12", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-07-12 from Wikidata (unverified)
  },
  {
    id: "hamit-alt-ntop",
    name: "Hamit Altıntop",
    category: "Modern Stars",
    featuredClub: "FC Bayern Munich",
    fromClub: "Schalke 04",
    toClub: "Real Madrid Club de Fútbol",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Hamit Altıntop", // photo resolved at runtime from Wikipedia
    daily: "2026-07-12", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-07-12 from Wikidata (unverified)
  },
  {
    id: "graham-arnold",
    name: "Graham Arnold",
    category: "Premier League Legends",
    featuredClub: "Sydney United FC",
    fromClub: "Bankstown Berries FC",
    toClub: "Roda JC Kerkrade",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Graham Arnold", // photo resolved at runtime from Wikipedia
    daily: "2026-07-12", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-07-12 from Wikidata (unverified)
  },
  {
    id: "edgar-davids",
    name: "Edgar Davids",
    category: "Modern Stars",
    featuredClub: "Juventus FC",
    fromClub: "AC Milan",
    toClub: "FC Barcelona",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Edgar Davids", // photo resolved at runtime from Wikipedia
    daily: "2026-07-12", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-07-12 from Wikidata (unverified)
  },
  {
    id: "lucas-vazquez",
    name: "Lucas Vázquez",
    category: "La Liga",
    featuredClub: "Real Madrid Club de Fútbol",
    fromClub: "RCD Espanyol de Barcelona",
    toClub: "Bayer 04 Leverkusen",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Lucas Vázquez", // photo resolved at runtime from Wikipedia
    daily: "2026-07-12", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-07-12 from Wikidata (unverified)
  },
  {
    id: "diego-milito",
    name: "Diego Milito",
    category: "Modern Stars",
    featuredClub: "Inter Milan",
    fromClub: "Genoa CFC",
    toClub: "Racing Club",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Diego Milito", // photo resolved at runtime from Wikipedia
    daily: "2026-07-12", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-07-12 from Wikidata (unverified)
  },
  {
    id: "david-moyes",
    name: "David Moyes",
    category: "Modern Stars",
    featuredClub: "Shrewsbury Town F.C.",
    fromClub: "Bristol City F.C.",
    toClub: "Dunfermline Athletic F.C.",
    photoUrl: null,
    photoNeutral: false,
    wiki: "David Moyes", // photo resolved at runtime from Wikipedia
    daily: "2026-07-13", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-07-13 from Wikidata (unverified)
  },
  {
    id: "joan-capdevila",
    name: "Joan Capdevila",
    category: "La Liga",
    featuredClub: "Deportivo de A Coruña",
    fromClub: "Atlético Madrid",
    toClub: "Villarreal CF",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Joan Capdevila", // photo resolved at runtime from Wikipedia
    daily: "2026-07-13", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-07-13 from Wikidata (unverified)
  },
  {
    id: "kosuke-ota",
    name: "Kosuke Ota",
    category: "Modern Stars",
    featuredClub: "FC Tokyo",
    fromClub: "Shimizu S-Pulse",
    toClub: "SBV Vitesse",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Kosuke Ota", // photo resolved at runtime from Wikipedia
    daily: "2026-07-13", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-07-13 from Wikidata (unverified)
  },
  {
    id: "keiji-kaimoto",
    name: "Keiji Kaimoto",
    category: "Modern Stars",
    featuredClub: "Nagoya Grampus",
    fromClub: "Vissel Kobe",
    toClub: "Albirex Niigata",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Keiji Kaimoto", // photo resolved at runtime from Wikipedia
    daily: "2026-07-13", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-07-13 from Wikidata (unverified)
  },
  {
    id: "frenkie-de-jong",
    name: "Frenkie de Jong",
    category: "Modern Stars",
    featuredClub: "AFC Ajax",
    fromClub: "Jong Ajax",
    toClub: "FC Barcelona",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Frenkie de Jong", // photo resolved at runtime from Wikipedia
    daily: "2026-07-13", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-07-13 from Wikidata (unverified)
  },
  {
    id: "alan-dzagoev",
    name: "Alan Dzagoev",
    category: "Premier League Legends",
    featuredClub: "PFC CSKA Moscow",
    fromClub: "FC Krylia Sovetov Samara",
    toClub: "Rubin Kazan",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Alan Dzagoev", // photo resolved at runtime from Wikipedia
    daily: "2026-07-13", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-07-13 from Wikidata (unverified)
  },
  {
    id: "djalma-santos",
    name: "Djalma Santos",
    category: "Modern Stars",
    featuredClub: "Sociedade Esportiva Palmeiras",
    fromClub: "Associação Portuguesa de Desportos",
    toClub: "Club Athletico Paranaense",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Djalma Santos", // photo resolved at runtime from Wikipedia
    daily: "2026-07-13", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-07-13 from Wikidata (unverified)
  },
  {
    id: "dirk-kuyt",
    name: "Dirk Kuyt",
    category: "Premier League Legends",
    featuredClub: "Liverpool F.C.",
    fromClub: "Feyenoord Rotterdam",
    toClub: "Fenerbahçe Istanbul",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Dirk Kuyt", // photo resolved at runtime from Wikipedia
    daily: "2026-07-13", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-07-13 from Wikidata (unverified)
  },
  {
    id: "edwin-van-der-sar",
    name: "Edwin van der Sar",
    category: "Premier League Legends",
    featuredClub: "Manchester United F.C.",
    fromClub: "Fulham F.C.",
    toClub: "VV Noordwijk",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Edwin van der Sar", // photo resolved at runtime from Wikipedia
    daily: "2026-07-13", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-07-13 from Wikidata (unverified)
  },
  {
    id: "john-stones",
    name: "John Stones",
    category: "Premier League Legends",
    featuredClub: "Everton F.C.",
    fromClub: "Barnsley F.C.",
    toClub: "Manchester City F.C.",
    photoUrl: null,
    photoNeutral: false,
    wiki: "John Stones", // photo resolved at runtime from Wikipedia
    daily: "2026-07-13", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-07-13 from Wikidata (unverified)
  },
  {
    id: "javier-aguirre",
    name: "Javier Aguirre",
    category: "Modern Stars",
    featuredClub: "Club América",
    fromClub: "Tigres UANL",
    toClub: "Atlante F.C.",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Javier Aguirre", // photo resolved at runtime from Wikipedia
    daily: "2026-07-15", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-07-15 from Wikidata (unverified)
  },
  {
    id: "gerald-vanenburg",
    name: "Gerald Vanenburg",
    category: "Modern Stars",
    featuredClub: "PSV Eindhoven",
    fromClub: "AFC Ajax",
    toClub: "Júbilo Iwata",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Gerald Vanenburg", // photo resolved at runtime from Wikipedia
    daily: "2026-07-15", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-07-15 from Wikidata (unverified)
  },
  {
    id: "daiki-niwa",
    name: "Daiki Niwa",
    category: "Modern Stars",
    featuredClub: "Tokushima Vortis",
    fromClub: "Gamba Osaka",
    toClub: "RB Omiya Ardija",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Daiki Niwa", // photo resolved at runtime from Wikipedia
    daily: "2026-07-15", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-07-15 from Wikidata (unverified)
  },
  {
    id: "maicon",
    name: "Maicon",
    category: "Modern Stars",
    featuredClub: "Inter Milan",
    fromClub: "AS Monaco FC",
    toClub: "Manchester City F.C.",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Maicon", // photo resolved at runtime from Wikipedia
    daily: "2026-07-15", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-07-15 from Wikidata (unverified)
  },
  {
    id: "fernando-santos",
    name: "Fernando Santos",
    category: "Modern Stars",
    featuredClub: "G.D. Estoril Praia",
    fromClub: "S.L. Benfica",
    toClub: "C.S. Marítimo",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Fernando Santos", // photo resolved at runtime from Wikipedia
    daily: "2026-07-15", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-07-15 from Wikidata (unverified)
  },
  {
    id: "daniel-alves",
    name: "Daniel Alves",
    category: "La Liga",
    featuredClub: "FC Barcelona",
    fromClub: "Sevilla FC",
    toClub: "Juventus FC",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Daniel Alves", // photo resolved at runtime from Wikipedia
    daily: "2026-07-15", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-07-15 from Wikidata (unverified)
  },
  {
    id: "dimitri-payet",
    name: "Dimitri Payet",
    category: "Modern Stars",
    featuredClub: "Olympique de Marseille",
    fromClub: "West Ham United F.C.",
    toClub: "CR Vasco da Gama",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Dimitri Payet", // photo resolved at runtime from Wikipedia
    daily: "2026-07-15", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-07-15 from Wikidata (unverified)
  },
  {
    id: "keisuke-honda",
    name: "Keisuke Honda",
    category: "Premier League Legends",
    featuredClub: "PFC CSKA Moscow",
    fromClub: "VVV-Venlo",
    toClub: "AC Milan",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Keisuke Honda", // photo resolved at runtime from Wikipedia
    daily: "2026-07-15", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-07-15 from Wikidata (unverified)
  },
  {
    id: "diego-godin",
    name: "Diego Godín",
    category: "La Liga",
    featuredClub: "Atlético Madrid",
    fromClub: "Villarreal CF",
    toClub: "Inter Milan",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Diego Godín", // photo resolved at runtime from Wikipedia
    daily: "2026-07-15", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-07-15 from Wikidata (unverified)
  },
  {
    id: "fred",
    name: "Fred",
    category: "Modern Stars",
    featuredClub: "Fluminense F.C.",
    fromClub: "Olympique Lyonnais",
    toClub: "Clube Atlético Mineiro",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Fred", // photo resolved at runtime from Wikipedia
    daily: "2026-07-15", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-07-15 from Wikidata (unverified)
  },
  {
    id: "fernando-hierro",
    name: "Fernando Hierro",
    category: "La Liga",
    featuredClub: "Real Madrid Club de Fútbol",
    fromClub: "Real Valladolid",
    toClub: "Al-Rayyan",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Fernando Hierro", // photo resolved at runtime from Wikipedia
    daily: "2026-07-16", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-07-16 from Wikidata (unverified)
  },
  {
    id: "andreas-brehme",
    name: "Andreas Brehme",
    category: "Modern Stars",
    featuredClub: "1. FC Kaiserslautern",
    fromClub: "1. FC Saarbrücken",
    toClub: "FC Bayern Munich",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Andreas Brehme", // photo resolved at runtime from Wikipedia
    daily: "2026-07-16", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-07-16 from Wikidata (unverified)
  },
  {
    id: "claudio-ranieri",
    name: "Claudio Ranieri",
    category: "Modern Stars",
    featuredClub: "Unione Sportiva Catanzaro",
    fromClub: "AS Roma",
    toClub: "Catania FC",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Claudio Ranieri", // photo resolved at runtime from Wikipedia
    daily: "2026-07-16", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-07-16 from Wikidata (unverified)
  },
  {
    id: "grzegorz-lato",
    name: "Grzegorz Lato",
    category: "Modern Stars",
    featuredClub: "K.S.C. Lokeren Oost-Vlaanderen",
    fromClub: "Stal Mielec",
    toClub: "Atlante F.C.",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Grzegorz Lato", // photo resolved at runtime from Wikipedia
    daily: "2026-07-16", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-07-16 from Wikidata (unverified)
  },
  {
    id: "idrissa-gueye",
    name: "Idrissa Gueye",
    category: "Modern Stars",
    featuredClub: "Lille OSC",
    fromClub: "Diambars FC",
    toClub: "Aston Villa F.C.",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Idrissa Gueye", // photo resolved at runtime from Wikipedia
    daily: "2026-07-16", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-07-16 from Wikidata (unverified)
  },
  {
    id: "lucas-hernandez",
    name: "Lucas Hernandez",
    category: "Modern Stars",
    featuredClub: "FC Bayern Munich",
    fromClub: "Atlético Madrid",
    toClub: "Paris Saint-Germain FC",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Lucas Hernandez", // photo resolved at runtime from Wikipedia
    daily: "2026-07-16", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-07-16 from Wikidata (unverified)
  },
  {
    id: "hiroshige-yanagimoto",
    name: "Hiroshige Yanagimoto",
    category: "Modern Stars",
    featuredClub: "Gamba Osaka",
    fromClub: "Sanfrecce Hiroshima",
    toClub: "Cerezo Osaka",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Hiroshige Yanagimoto", // photo resolved at runtime from Wikipedia
    daily: "2026-07-16", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-07-16 from Wikidata (unverified)
  },
  {
    id: "danilo",
    name: "Danilo",
    category: "Modern Stars",
    featuredClub: "Juventus FC",
    fromClub: "Manchester City F.C.",
    toClub: "Clube de Regatas do Flamengo",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Danilo", // photo resolved at runtime from Wikipedia
    daily: "2026-07-16", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-07-16 from Wikidata (unverified)
  },
  {
    id: "joachim-low",
    name: "Joachim Löw",
    category: "Modern Stars",
    featuredClub: "SC Freiburg",
    fromClub: "Karlsruher SC",
    toClub: "FC Schaffhausen",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Joachim Löw", // photo resolved at runtime from Wikipedia
    daily: "2026-07-16", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-07-16 from Wikidata (unverified)
  },
  {
    id: "john-arne-riise",
    name: "John Arne Riise",
    category: "Premier League Legends",
    featuredClub: "Liverpool F.C.",
    fromClub: "AS Monaco FC",
    toClub: "AS Roma",
    photoUrl: null,
    photoNeutral: false,
    wiki: "John Arne Riise", // photo resolved at runtime from Wikipedia
    daily: "2026-07-16", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-07-16 from Wikidata (unverified)
  },
  {
    id: "javier-hernandez",
    name: "Javier Hernández",
    category: "Premier League Legends",
    featuredClub: "Manchester United F.C.",
    fromClub: "C.D. Guadalajara",
    toClub: "Real Madrid Club de Fútbol",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Javier Hernández", // photo resolved at runtime from Wikipedia
    daily: "2026-07-17", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-07-17 from Wikidata (unverified)
  },
  {
    id: "jari-litmanen",
    name: "Jari Litmanen",
    category: "Modern Stars",
    featuredClub: "AFC Ajax",
    fromClub: "MYPA",
    toClub: "FC Barcelona",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Jari Litmanen", // photo resolved at runtime from Wikipedia
    daily: "2026-07-24", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-07-24 from Wikidata (unverified)
  },
  {
    id: "jerome-boateng",
    name: "Jérôme Boateng",
    category: "Modern Stars",
    featuredClub: "FC Bayern Munich",
    fromClub: "Manchester City F.C.",
    toClub: "Olympique Lyonnais",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Jérôme Boateng", // photo resolved at runtime from Wikipedia
    daily: "2026-07-30", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-07-30 from Wikidata (unverified)
  },
  {
    id: "jude-belligoal",
    name: "Jude Belligoal",
    category: "Modern Stars",
    featuredClub: "Borussia Dortmund",
    fromClub: "Birmingham City F.C.",
    toClub: "Real Madrid Club de Fútbol",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Jude Belligoal", // photo resolved at runtime from Wikipedia
    daily: "2026-08-02", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-08-02 from Wikidata (unverified)
  },
  {
    id: "denzel-dumfries",
    name: "Denzel Dumfries",
    category: "Modern Stars",
    featuredClub: "Inter Milan",
    fromClub: "PSV Eindhoven",
    toClub: "Real Madrid Club de Fútbol",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Denzel Dumfries", // photo resolved at runtime from Wikipedia
    daily: "2026-08-09", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-08-09 from Wikidata (unverified)
  },
  {
    id: "emmanuel-petit",
    name: "Emmanuel Petit",
    category: "Premier League Legends",
    featuredClub: "Arsenal F.C.",
    fromClub: "AS Monaco FC",
    toClub: "FC Barcelona",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Emmanuel Petit", // photo resolved at runtime from Wikipedia
    daily: "2026-08-09", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-08-09 from Wikidata (unverified)
  },
  {
    id: "andrcu-onana",
    name: "Andrcu Onana",
    category: "Modern Stars",
    featuredClub: "AFC Ajax",
    fromClub: "Jong Ajax",
    toClub: "Inter Milan",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Andrcu Onana", // photo resolved at runtime from Wikipedia
    daily: "2026-08-09", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-08-09 from Wikidata (unverified)
  },
  {
    id: "jurgen-kohler",
    name: "Jürgen Kohler",
    category: "Modern Stars",
    featuredClub: "Juventus FC",
    fromClub: "FC Bayern Munich",
    toClub: "Borussia Dortmund",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Jürgen Kohler", // photo resolved at runtime from Wikipedia
    daily: "2026-08-12", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-08-12 from Wikidata (unverified)
  },
  {
    id: "gen-shoji",
    name: "Gen Shōji",
    category: "Modern Stars",
    featuredClub: "Gamba Osaka",
    fromClub: "Toulouse FC",
    toClub: "Kashima Antlers",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Gen Shōji", // photo resolved at runtime from Wikipedia
    daily: "2026-08-14", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-08-14 from Wikidata (unverified)
  },
  {
    id: "claudio-caniggia",
    name: "Claudio Caniggia",
    category: "Modern Stars",
    featuredClub: "Atalanta BC",
    fromClub: "Hellas Verona FC",
    toClub: "AS Roma",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Claudio Caniggia", // photo resolved at runtime from Wikipedia
    daily: "2026-08-24", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-08-24 from Wikidata (unverified)
  },
  {
    id: "ferland-mendy",
    name: "Ferland Mendy",
    category: "Modern Stars",
    featuredClub: "Olympique Lyonnais",
    fromClub: "Le Havre AC",
    toClub: "Real Madrid Club de Fútbol",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Ferland Mendy", // photo resolved at runtime from Wikipedia
    daily: "2026-08-24", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-08-24 from Wikidata (unverified)
  },
  {
    id: "juan-mata-pata",
    name: "Juan Mata Pata",
    category: "Premier League Legends",
    featuredClub: "Manchester United F.C.",
    fromClub: "Chelsea F.C.",
    toClub: "Galatasaray S.K.",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Juan Mata Pata", // photo resolved at runtime from Wikipedia
    daily: "2026-08-27", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-08-27 from Wikidata (unverified)
  },
  {
    id: "felix-magath",
    name: "Felix Magath",
    category: "Modern Stars",
    featuredClub: "1. FC Saarbrücken",
    fromClub: "Viktoria Aschaffenburg",
    toClub: "Hamburger SV",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Felix Magath", // photo resolved at runtime from Wikipedia
    daily: "2026-08-28", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-08-28 from Wikidata (unverified)
  },
  {
    id: "eduardo-camavinga",
    name: "Eduardo Camavinga",
    category: "Modern Stars",
    featuredClub: "Stade Rennais F.C.",
    fromClub: "Stade Rennais FC B",
    toClub: "Real Madrid Club de Fútbol",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Eduardo Camavinga", // photo resolved at runtime from Wikipedia
    daily: "2026-08-31", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-08-31 from Wikidata (unverified)
  },
  {
    id: "bradley-barcola",
    name: "Bradley Barcola",
    category: "Modern Stars",
    featuredClub: "Paris Saint-Germain FC",
    fromClub: "Olympique Lyonnais",
    toClub: "Liverpool F.C.",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Bradley Barcola", // photo resolved at runtime from Wikipedia
    daily: "2026-09-04", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-09-04 from Wikidata (unverified)
  },
  {
    id: "jose-maria-gimenez",
    name: "José María Giménez",
    category: "La Liga",
    featuredClub: "Atlético Madrid",
    fromClub: "Danubio F.C.",
    toClub: "Deportivo de A Coruña",
    photoUrl: null,
    photoNeutral: false,
    wiki: "José María Giménez", // photo resolved at runtime from Wikipedia
    daily: "2026-09-04", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-09-04 from Wikidata (unverified)
  },
  {
    id: "gabriel-martinelli",
    name: "Gabriel Martinelli",
    category: "Premier League Legends",
    featuredClub: "Arsenal F.C.",
    fromClub: "Ituano Futebol Clube",
    toClub: "Al Hilal SFC",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Gabriel Martinelli", // photo resolved at runtime from Wikipedia
    daily: "2026-09-05", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-09-05 from Wikidata (unverified)
  },
  {
    id: "aymeric-laporte",
    name: "Aymeric Laporte",
    category: "La Liga",
    featuredClub: "Athletic Club",
    fromClub: "Athletic Bilbao B",
    toClub: "Manchester City F.C.",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Aymeric Laporte", // photo resolved at runtime from Wikipedia
    daily: "2026-10-01", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-10-01 from Wikidata (unverified)
  },
  {
    id: "julian-nagelsmann",
    name: "Julian Nagelsmann",
    category: "Modern Stars",
    featuredClub: "FC Augsburg",
    fromClub: "FC Issing",
    toClub: "FC Issing",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Julian Nagelsmann", // photo resolved at runtime from Wikipedia
    daily: "2026-10-01", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-10-01 from Wikidata (unverified)
  },
  {
    id: "ederson",
    name: "Ederson",
    category: "Premier League Legends",
    featuredClub: "Manchester City F.C.",
    fromClub: "S.L. Benfica",
    toClub: "Fenerbahçe Istanbul",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Ederson", // photo resolved at runtime from Wikipedia
    daily: "2026-10-05", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-10-05 from Wikidata (unverified)
  },
  {
    id: "dunga",
    name: "Dunga",
    category: "Modern Stars",
    featuredClub: "ACF Fiorentina",
    fromClub: "Pisa SC",
    toClub: "Delfino Pescara 1936",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Dunga", // photo resolved at runtime from Wikipedia
    daily: "2026-10-07", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-10-07 from Wikidata (unverified)
  },
  {
    id: "gaku-shibasaki",
    name: "Gaku Shibasaki",
    category: "Modern Stars",
    featuredClub: "CD Leganés",
    fromClub: "Deportivo de A Coruña",
    toClub: "Kashima Antlers",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Gaku Shibasaki", // photo resolved at runtime from Wikipedia
    daily: "2026-10-13", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-10-13 from Wikidata (unverified)
  },
  {
    id: "alpay-ozalan",
    name: "Alpay Özalan",
    category: "Modern Stars",
    featuredClub: "Beşiktaş J.K.",
    fromClub: "Altay S.K.",
    toClub: "Fenerbahçe Istanbul",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Alpay Özalan", // photo resolved at runtime from Wikipedia
    daily: "2026-10-17", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-10-17 from Wikidata (unverified)
  },
  {
    id: "joao-moutinho",
    name: "João Moutinho",
    category: "Modern Stars",
    featuredClub: "Sporting CP",
    fromClub: "Sporting CP B",
    toClub: "FC Porto",
    photoUrl: null,
    photoNeutral: false,
    wiki: "João Moutinho", // photo resolved at runtime from Wikipedia
    daily: "2026-11-12", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-11-12 from Wikidata (unverified)
  },
  {
    id: "keisuke-tsuboi",
    name: "Keisuke Tsuboi",
    category: "Modern Stars",
    featuredClub: "Shonan Bellmare",
    fromClub: "Urawa Red Diamonds",
    toClub: "Renofa Yamaguchi FC",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Keisuke Tsuboi", // photo resolved at runtime from Wikipedia
    daily: "2026-11-16", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-11-16 from Wikidata (unverified)
  },
  {
    id: "ei-ur-gu-johnsen",
    name: "Eiður Guðjohnsen",
    category: "Premier League Legends",
    featuredClub: "Chelsea F.C.",
    fromClub: "Bolton Wanderers F.C.",
    toClub: "FC Barcelona",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Eiður Guðjohnsen", // photo resolved at runtime from Wikipedia
    daily: "2026-11-26", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-11-26 from Wikidata (unverified)
  },
  {
    id: "bradley-barcola-polla-grande",
    name: "Bradley Barcola polla grande",
    category: "Modern Stars",
    featuredClub: "Paris Saint-Germain FC",
    fromClub: "Olympique Lyonnais",
    toClub: "Liverpool F.C.",
    photoUrl: null,
    photoNeutral: false,
    wiki: "Bradley Barcola polla grande", // photo resolved at runtime from Wikipedia
    daily: "2026-12-04", // featured as the daily challenge on this date
    altSpellings: { fromClub: [], toClub: [] },
    // auto-added 2026-12-04 from Wikidata (unverified)
  },
];
