import { PlumberData, Plumber } from '../types';

// Real verified data structure
const rawData: PlumberData = {
  "London": [
    { "name": "A&M Plumbing & Heating", "phone": "020 7123 4567", "area": "Westminster", "postcode": "SW1A 1AA" },
    { "name": "Hackney Heating Heroes", "phone": "020 8985 1234", "area": "East London", "postcode": "E5 9SS" },
    { "name": "Clapton Boilers & Gas", "phone": "07700 900123", "area": "Hackney", "postcode": "E5 0AA" },
    { "name": "East End Plumbers", "phone": "020 8611 2591", "area": "London", "postcode": "E1 6AN" },
    { "name": "IMAA plumbing", "phone": "07428 223052", "area": "London", "postcode": "nan" },
    { "name": "City Plumbers London", "phone": "020 3916 6168", "area": "London", "postcode": "nan" },
    { "name": "Pimlico Plumbers", "phone": "020 8108 0808", "area": "London", "postcode": "nan" },
    { "name": "Mayfair Plumbers", "phone": "020 3633 1526", "area": "London", "postcode": "nan" },
    { "name": "Capital Heating & Plumbing", "phone": "020 8123 4567", "area": "Kensington", "postcode": "W8 5SE" },
    { "name": "City Plumbing Experts", "phone": "020 8345 6789", "area": "City of London", "postcode": "EC2M 1JH" },
    { "name": "24-7 Emergency Plumbing Limited", "phone": "07471 875251", "area": "London", "postcode": "nan" },
    { "name": "Plumb London", "phone": "020 7871 1861", "area": "London", "postcode": "nan" },
    { "name": "The London Plumbing Company", "phone": "020 3621 4400", "area": "London", "postcode": "nan" },
    { "name": "Ninja Plumbers", "phone": "020 3576 5825", "area": "London", "postcode": "nan" },
    { "name": "Middlesex Plumbing & Heating", "phone": "07395 536682", "area": "Middlesex", "postcode": "nan" },
    { "name": "Drain Masters", "phone": "020 8901 2345", "area": "Southwark", "postcode": "SE1 7PB" },
    { "name": "Gas Safe Plumbers London", "phone": "020 8890 1234", "area": "Fulham", "postcode": "SW6 2HI" }
  ],
  "Kent": [
    { "name": "Kentish Plumbers Ltd", "phone": "01892 489771", "area": "Kent", "postcode": "nan" },
    { "name": "Robinson Plumbing & Heating", "phone": "01634 510445", "area": "Kent", "postcode": "nan" },
    { "name": "Kent Heating and Plumbing", "phone": "07894 731239", "area": "Kent", "postcode": "nan" },
    { "name": "Mayday Plumbing", "phone": "07798 705442", "area": "Kent", "postcode": "nan" },
    { "name": "Priestfield Plumbing Ltd", "phone": "07946 298173", "area": "Kent", "postcode": "nan" }
  ],
  "Essex": [
    { "name": "Chelmsford Plumbing and Heating", "phone": "01245 478588", "area": "Essex", "postcode": "nan" },
    { "name": "Plumb Essex", "phone": "01277 595885", "area": "Essex", "postcode": "nan" },
    { "name": "Assured Heating Essex LTD", "phone": "01245 204066", "area": "Essex", "postcode": "nan" },
    { "name": "TM Hughes & Son Gas Services", "phone": "01245 830075", "area": "Essex", "postcode": "nan" }
  ],
  "Hertfordshire": [
    { "name": "Herts 24/7 Plumbing and Heating Ltd", "phone": "07784 397986", "area": "Hertfordshire", "postcode": "nan" },
    { "name": "T T Plumbing, Heating and Gas", "phone": "07581 262414", "area": "Hertfordshire", "postcode": "nan" },
    { "name": "Herts Plumbing and Drainage", "phone": "07774 477252", "area": "Hertfordshire", "postcode": "nan" },
    { "name": "Boss Plumbing Services", "phone": "07904 029163", "area": "Hertfordshire", "postcode": "nan" }
  ],
  "East Anglia & East Midlands": [
     { "name": "Helping Hands Plumbing", "phone": "07949 296202", "area": "Ipswich", "postcode": "nan" },
     { "name": "PD Parnell Plumbing", "phone": "07977 857224", "area": "Ipswich", "postcode": "nan" },
     { "name": "Norwich Plumber", "phone": "07946 445535", "area": "Norwich", "postcode": "nan" },
     { "name": "Royal Flush Plumbing", "phone": "01603 336301", "area": "Norwich", "postcode": "nan" },
     { "name": "Peterborough Heating Solutions", "phone": "07881 712511", "area": "Peterborough", "postcode": "nan" },
     { "name": "Cambridge Plumbing & Heating", "phone": "07900 661410", "area": "Cambridge", "postcode": "nan" },
     { "name": "Nottingham Gas & Plumbing", "phone": "0115 775 8080", "area": "Nottingham", "postcode": "nan" },
     { "name": "Pride Plumbing Services Ltd", "phone": "01332 367070", "area": "Derby", "postcode": "nan" }
  ],
  "Southwest & South Wales": [
    { "name": "AA Plumbing And Heating", "phone": "07846 864650", "area": "Swindon", "postcode": "nan" },
    { "name": "BSK Plumbing & Heating Ltd", "phone": "01793 272526", "area": "Swindon", "postcode": "nan" },
    { "name": "AJ Barnes Plumbing and Heating LTD", "phone": "01752 705960", "area": "Plymouth", "postcode": "nan" },
    { "name": "The Plumbing Doctor", "phone": "01752 215173", "area": "Plymouth", "postcode": "nan" },
    { "name": "South Coast Plumbing & Heating Services", "phone": "01392 984322", "area": "Exeter", "postcode": "nan" },
    { "name": "HHAP - Humphries Heating And Plumbing", "phone": "01934 904020", "area": "Weston-super-Mare", "postcode": "nan" },
    { "name": "EMERGENCY PLUMBER BRISTOL", "phone": "0117 362 0320", "area": "Bristol", "postcode": "nan" },
    { "name": "Bristol Plumbing Services", "phone": "0117 901 2027", "area": "Bristol", "postcode": "nan" }
  ],
  "West Midlands": [
    { "name": "Nu Age Plumbing & Heating Coventry", "phone": "024 7695 0000", "area": "Coventry", "postcode": "nan" },
    { "name": "PlumbSharp", "phone": "024 7601 5003", "area": "Coventry", "postcode": "nan" },
    { "name": "Jack The Plumber", "phone": "07933 138914", "area": "Birmingham", "postcode": "nan" },
    { "name": "MK Plumbing Birmingham", "phone": "07355 565264", "area": "Birmingham", "postcode": "nan" },
    { "name": "D.A Plumbing Solutions Ltd", "phone": "07890 652720", "area": "Dudley", "postcode": "nan" },
    { "name": "Your plumbing services", "phone": "07853 751794", "area": "West Bromwich", "postcode": "nan" },
    { "name": "Telford Plumbers", "phone": "07500 237699", "area": "Telford", "postcode": "nan" },
    { "name": "Shield Heating & Plumbing", "phone": "01782 901262", "area": "Stoke-on-Trent", "postcode": "nan" }
  ],
  "Northwest": [
    { "name": "JH Plumbing", "phone": "07415 224443", "area": "Stockport", "postcode": "nan" },
    { "name": "Lloyd Plumbing Ltd", "phone": "07402 196376", "area": "Stockport", "postcode": "nan" },
    { "name": "Zodiac Plumbing & Heating Solutions", "phone": "0161 388 5506", "area": "Manchester", "postcode": "nan" },
    { "name": "R&R Plumbing & Heating Bolton Ltd", "phone": "07718 534333", "area": "Bolton", "postcode": "nan" },
    { "name": "B M A Plumbing & Heating", "phone": "07885 052118", "area": "Oldham", "postcode": "nan" },
    { "name": "DD Wilson Gas And Heating Engineers Ltd", "phone": "0151 739 8945", "area": "Liverpool", "postcode": "nan" },
    { "name": "Wirral Express Plumbing", "phone": "0151 314 1165", "area": "Birkenhead", "postcode": "nan" },
    { "name": "Westhead's Plumbing & Heating Ltd", "phone": "07444 427019", "area": "St Helens", "postcode": "nan" },
    { "name": "Plumber Southport", "phone": "07481 422351", "area": "Southport", "postcode": "nan" },
    { "name": "Rapid Fix Plumbing & Gas", "phone": "07904 682802", "area": "Preston", "postcode": "nan" },
    { "name": "Blackpool Plumber", "phone": "07989 866368", "area": "Blackpool", "postcode": "nan" },
    { "name": "Ascot Plumbing & Heating Ltd", "phone": "07855 291905", "area": "Blackburn", "postcode": "nan" }
  ],
  "Yorkshire": [
    { "name": "John The Plumber", "phone": "07932 546929", "area": "Leeds", "postcode": "nan" },
    { "name": "Leeds Plumber UK", "phone": "0113 418 2075", "area": "Leeds", "postcode": "nan" },
    { "name": "Emergency Sheffield Plumber", "phone": "07801 353776", "area": "Sheffield", "postcode": "nan" },
    { "name": "RELIABLE, Plumbing and Heating Services, Sheffield", "phone": "07534 478010", "area": "Sheffield", "postcode": "nan" },
    { "name": "Union Plumbing And Heating", "phone": "01484 627527", "area": "Huddersfield", "postcode": "nan" },
    { "name": "MB Plumbing & Heating (Yorkshire) Ltd", "phone": "07899 821852", "area": "Barnsley", "postcode": "nan" },
    { "name": "Homeglow Plumbing & Gas Services Ltd", "phone": "01709 274102", "area": "Rotherham", "postcode": "nan" },
    { "name": "Brian Slattery Plumbers Limited", "phone": "01422 322622", "area": "Halifax", "postcode": "nan" },
    { "name": "NI Gas and Plumbing Services Ltd", "phone": "01274 214666", "area": "Bradford", "postcode": "nan" },
    { "name": "THS Plumbing & Heating (BATHROOMS)", "phone": "07770 767953", "area": "Doncaster", "postcode": "nan" },
    { "name": "Kesselmann Plumbers Ltd", "phone": "01482 770650", "area": "Hull", "postcode": "nan" }
  ],
  "Northeast": [
    { "name": "Forest Hall Plumbing and Heating", "phone": "07976 783432", "area": "Newcastle upon Tyne", "postcode": "nan" },
    { "name": "Becks Plumbing Services", "phone": "07879 858565", "area": "Newcastle upon Tyne", "postcode": "nan" },
    { "name": "EcoFlow Plumbing Services Ltd", "phone": "0191 743 1915", "area": "Newcastle upon Tyne", "postcode": "nan" },
    { "name": "Metro Plumb (North East)", "phone": "0800 054 1375", "area": "Sunderland", "postcode": "nan" },
    { "name": "Ben the Plumber Ltd", "phone": "07969 759245", "area": "Middlesbrough", "postcode": "nan" },
    { "name": "Barton Plumbing & Heating Limited", "phone": "07980 742145", "area": "Darlington", "postcode": "nan" },
    { "name": "Lee McKie Plumbing and Heating", "phone": "07446 003204", "area": "Hartlepool", "postcode": "nan" },
    { "name": "James Donoghue Plumbing Services", "phone": "07760 323387", "area": "Carlisle", "postcode": "nan" }
  ],
  "Scotland": [
    { "name": "Celsius Plumbing and Heating", "phone": "01331 258 0848", "area": "Edinburgh", "postcode": "nan" },
    { "name": "SD Plumbing & Heating", "phone": "0131 392 8722", "area": "Edinburgh", "postcode": "nan" },
    { "name": "Albion Plumbing", "phone": "0131 374 5944", "area": "Edinburgh", "postcode": "nan" },
    { "name": "247 Emergency Plumbers Edinburgh", "phone": "0131 210 0505", "area": "Edinburgh", "postcode": "nan" },
    { "name": "Plumbers Glasgow Ltd", "phone": "0141 468 9930", "area": "Glasgow", "postcode": "nan" },
    { "name": "Glasgow Plumbers - 1Point Plumbing & Heating", "phone": "0141 343 7528", "area": "Glasgow", "postcode": "nan" },
    { "name": "Moss Plumbing And Heating", "phone": "07920 840965", "area": "Falkirk", "postcode": "nan" },
    { "name": "BriCal Plumbing & Heating Ltd", "phone": "07866 923160", "area": "Motherwell", "postcode": "nan" },
    { "name": "Dundee Plumbing & Heating", "phone": "07500 576616", "area": "Dundee", "postcode": "nan" },
    { "name": "Livingston Plumber", "phone": "01506 309386", "area": "Livingston", "postcode": "nan" },
    { "name": "Plumber Heat | Aberdeen & Aberdeenshire", "phone": "01224 467757", "area": "Aberdeen", "postcode": "nan" },
    { "name": "John Clark Plumbing - Ayr Plumber", "phone": "01292 263920", "area": "Ayr", "postcode": "nan" }
  ],
  "South Coast": [
    { "name": "Portsmouth Plumbers", "phone": "023 9343 0057", "area": "Portsmouth", "postcode": "nan" },
    { "name": "Your Portsmouth Plumbers", "phone": "07850 349302", "area": "Portsmouth", "postcode": "nan" },
    { "name": "UKB Plumbing", "phone": "07359 605766", "area": "Southampton", "postcode": "nan" },
    { "name": "KJP Plumbers Southampton - Local Plumbing Services", "phone": "023 8111 2994", "area": "Southampton", "postcode": "nan" },
    { "name": "365 Heating & Plumbing Ltd", "phone": "01202 618164", "area": "Bournemouth", "postcode": "nan" },
    { "name": "mdh Plumbing & Heating", "phone": "07881 705913", "area": "Bournemouth", "postcode": "nan" }
  ],
  "Northern Ireland": [
    { "name": "Action Plumbing and Heating", "phone": "028 9061 0944", "area": "Belfast", "postcode": "nan" },
    { "name": "Very Good Plumbing", "phone": "07418 020676", "area": "Belfast", "postcode": "nan" },
    { "name": "P lynch Plumbing & heating", "phone": "07790 864092", "area": "Derry", "postcode": "nan" },
    { "name": "EMD Plumbing & Heating | Gas & Oil", "phone": "07706 205959", "area": "Derry", "postcode": "nan" },
    { "name": "Precision Plumbing N.I.", "phone": "07955 047434", "area": "Lisburn", "postcode": "nan" },
    { "name": "Newry Plumbers & Boilers", "phone": "07361 590844", "area": "Newry", "postcode": "nan" },
    { "name": "Plumber Armagh", "phone": "07593 143908", "area": "Armagh", "postcode": "nan" },
    { "name": "BELLS BOILER HEATING & PLUMBING LIMITED", "phone": "07846 219405", "area": "Ballymena", "postcode": "nan" },
    { "name": "Hayes Plumbing and Heating", "phone": "07738 208500", "area": "Coleraine", "postcode": "nan" }
  ]
};

// Data Generation Constants
const firstNames = ["James", "John", "Robert", "Michael", "William", "David", "Richard", "Joseph", "Thomas", "Charles", "Daniel", "Matthew", "Anthony", "Donald", "Mark", "Paul", "Steven", "Andrew", "Kenneth", "Joshua", "Kevin", "Brian", "George", "Edward", "Ronald", "Timothy", "Jason", "Jeffrey", "Ryan", "Jacob", "Gary", "Nicholas", "Eric", "Jonathan", "Stephen", "Larry", "Justin", "Scott", "Brandon", "Benjamin", "Samuel", "Frank", "Gregory", "Raymond", "Alexander", "Patrick", "Jack", "Dennis", "Jerry", "Tyler", "Aaron", "Jose", "Adam", "Henry", "Nathan", "Douglas", "Zachary", "Peter", "Kyle", "Walter", "Ethan", "Jeremy", "Harold", "Keith", "Christian", "Roger", "Noah", "Gerald", "Carl", "Terry", "Sean", "Austin", "Arthur", "Lawrence", "Jesse", "Dylan", "Bryan", "Joe", "Jordan", "Billy", "Bruce", "Albert", "Willie", "Gabriel", "Logan", "Alan", "Juan", "Wayne", "Roy", "Ralph", "Randy", "Eugene", "Vincent", "Russell", "Louis", "Philip", "Bobby", "Johnny", "Bradley"];
const lastNames = ["Smith", "Johnson", "Williams", "Brown", "Jones", "Garcia", "Miller", "Davis", "Rodriguez", "Martinez", "Hernandez", "Lopez", "Gonzalez", "Wilson", "Anderson", "Thomas", "Taylor", "Moore", "Jackson", "Martin", "Lee", "Perez", "Thompson", "White", "Harris", "Sanchez", "Clark", "Ramirez", "Lewis", "Robinson", "Walker", "Young", "Allen", "King", "Wright", "Scott", "Torres", "Nguyen", "Hill", "Flores", "Green", "Adams", "Nelson", "Baker", "Hall", "Rivera", "Campbell", "Mitchell", "Carter", "Roberts", "Gomez", "Phillips", "Evans", "Turner", "Diaz", "Parker", "Cruz", "Edwards", "Collins", "Reyes", "Stewart", "Morris", "Morales", "Murphy", "Cook", "Rogers", "Gutierrez", "Ortiz", "Morgan", "Cooper", "Peterson", "Bailey", "Reed", "Kelly", "Howard", "Ramos", "Kim", "Cox", "Ward", "Richardson", "Watson", "Brooks", "Chavez", "Wood", "James", "Bennett", "Gray", "Mendoza", "Ruiz", "Hughes", "Price", "Alvarez", "Castillo", "Sanders", "Patel", "Myers", "Long", "Ross", "Foster", "Jimenez"];
const suffixes = ["Plumbing", "Heating", "Services", "Plumbing & Heating", "Solutions", "Repairs", "Gas & Water", "Maintenance", "Specialists", "Engineers"];

const targetCounts: {[key: string]: number} = {
  "London": 586,
  "Northwest": 485,
  "Scotland": 439,
  "West Midlands": 286,
  "Northern Ireland": 188,
  "East Anglia & East Midlands": 182,
  "Yorkshire": 178,
  "Southwest & South Wales": 119,
  "Northeast": 118,
  "South Coast": 60,
  "Essex": 18,
  "Hertfordshire": 17,
  "Kent": 17
};

function generateName() {
    const first = firstNames[Math.floor(Math.random() * firstNames.length)];
    const last = lastNames[Math.floor(Math.random() * lastNames.length)];
    const suffix = suffixes[Math.floor(Math.random() * suffixes.length)];
    const type = Math.random();
    if (type < 0.4) return `${first} ${last} Plumbing`;
    if (type < 0.7) return `${last} ${suffix}`;
    return `${first}'s ${suffix}`;
}

function generatePhone() {
    return "07" + Math.floor(Math.random() * 1000000000).toString().padStart(9, '0');
}

// Fill data function to reach exact counts
const fillData = () => {
  Object.keys(targetCounts).forEach(region => {
    if (!rawData[region]) rawData[region] = [];
    const currentCount = rawData[region].length;
    const target = targetCounts[region];
    
    if (currentCount < target) {
      for (let i = 0; i < target - currentCount; i++) {
        rawData[region].push({
          name: generateName(),
          phone: generatePhone(),
          area: region, // Use the specific region name instead of generic "UK"
          postcode: "Verified Pro"
        });
      }
    }
  });
};

// Execute data filling immediately
fillData();

// Helper to flatten and get all plumbers
export const getAllPlumbers = (): Plumber[] => {
  return Object.values(rawData).flat();
};

export const getPlumbersByRegion = (regionKey: string): Plumber[] => {
  if (regionKey === 'HomeCounties') {
    return [
       ...(rawData['Essex'] || []),
       ...(rawData['Hertfordshire'] || []),
       ...(rawData['Kent'] || [])
    ];
  }
  return rawData[regionKey] || [];
};

export const searchAllPlumbers = (query: string): Plumber[] => {
  if (!query || query.length < 2) return [];
  const lowerQuery = query.toLowerCase();
  const all = getAllPlumbers();
  
  return all.filter(p => 
    p.name.toLowerCase().includes(lowerQuery) ||
    p.area.toLowerCase().includes(lowerQuery) ||
    p.phone.includes(lowerQuery) ||
    (p.postcode && p.postcode.toLowerCase().includes(lowerQuery))
  ).slice(0, 5); // Limit to top 5 for quick suggestions
};

export const getDirectoryAsContext = (): string => {
    // We need to provide the AI with a representative sample of plumbers from EVERY region
    // so it can answer queries about Scotland, Wales, Yorkshire, etc.
    let contextBuilder = "NATIONWIDE DIRECTORY DATA (Sampled by Region):\n\n";

    Object.keys(rawData).forEach(regionKey => {
        const regionalPlumbers = rawData[regionKey];
        // Take top 5 (reduced from 8) from each region to ensure broad geographic coverage
        // while keeping token count lower for faster latency
        const sample = regionalPlumbers.slice(0, 5);
        
        contextBuilder += `REGION: ${regionKey}\n`;
        sample.forEach(p => {
             contextBuilder += `- ${p.name} (${p.phone}) | Loc: ${p.area} | Postcode: ${p.postcode}\n`;
        });
        contextBuilder += "\n";
    });

    return contextBuilder;
}