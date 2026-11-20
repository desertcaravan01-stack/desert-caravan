export type JaisalmerPlace = {
  slug: string;
  name: string;
  category: string;
  image: string;
  alt: string;
  description: string;
  introduction: string;
  highlights: string[];
  timeToAllow: string;
  visitAdvice: string;
  bestTime: string;
};

export const jaisalmerPlaces: JaisalmerPlace[] = [
  {
    slug: "jaisalmer-fort",
    name: "Jaisalmer Fort (Sonar Quila)",
    category: "Living heritage",
    image: "photo-1477587458883-47145ed94245",
    alt: "Golden sandstone fort and old city of Jaisalmer",
    description:
      "Built in 1156 by Rawal Jaisal, this living sandstone citadel holds winding lanes, homes, shops, cafés and historic temples. Take your time and respect the privacy of residents.",
    introduction:
      "Rising above the old city, Jaisalmer Fort is not an empty monument: families still live and work within its sandstone walls. Its narrow lanes bring together everyday neighbourhood life, carved architecture, small shops and centuries of history.",
    highlights: [
      "Walk the winding lanes and look closely at the honey-coloured sandstone façades.",
      "Visit the historic Jain temples and discover the fort's religious and architectural heritage.",
      "Pause at viewpoints overlooking the old city and the surrounding desert landscape.",
    ],
    timeToAllow: "Allow 2–3 hours for an unhurried visit.",
    visitAdvice:
      "Wear shoes suitable for uneven lanes. Residents live inside the fort: respect private doorways, ask before photographing people, and follow current temple entry and photography rules.",
    bestTime:
      "October to March is popular for comfortable sightseeing. Early mornings and late afternoons are often more pleasant for walking.",
  },
  {
    slug: "patwon-ki-haveli",
    name: "Patwon Ki Haveli",
    category: "Merchant haveli",
    image: "photo-1599661046827-dacff0c0f09a",
    alt: "Intricately carved golden sandstone haveli",
    description:
      "A remarkable complex of five merchant havelis, known for ornate façades, carved balconies and the craftsmanship built on Jaisalmer's historic trade wealth.",
    introduction:
      "Patwon Ki Haveli is a group of five interconnected merchant houses commissioned by Guman Chand Patwa for his sons. Construction began in the early 19th century, when trade and craftsmanship helped shape Jaisalmer's distinctive old city.",
    highlights: [
      "Study the elaborate sandstone façade, jharokhas and carved details.",
      "Look for the architectural differences across the five-haveli complex.",
      "Connect the haveli's scale and decoration with the city's merchant history.",
    ],
    timeToAllow: "Around 45–90 minutes, depending on visitor access and interest.",
    visitAdvice:
      "Check current opening hours, entry fees and photography rules. Wear comfortable shoes and follow signs around the historic building.",
    bestTime:
      "October to March is generally popular for sightseeing. Morning visits can be more comfortable in the old city.",
  },
  {
    slug: "nathmal-ki-haveli",
    name: "Nathmal Ki Haveli",
    category: "Merchant haveli",
    image: "photo-1602643163983-ed0babc39797",
    alt: "Sandstone architecture in Jaisalmer",
    description:
      "Look closely at the stone-carved façade and its subtly different sides, traditionally associated with artisan brothers Hathi and Lulu.",
    introduction:
      "Commissioned in the 19th century as a residence for Diwan Mohata Nathmal, this haveli is known for intricate stonework and a façade whose two sides are not quite identical. The building is traditionally associated with two artisan brothers who worked on opposite sides.",
    highlights: [
      "Compare the small differences between the left and right sides of the façade.",
      "Look for carved flowers, balconies, decorative patterns and elephant figures.",
      "Explore the surrounding streets of Jaisalmer's historic centre.",
    ],
    timeToAllow: "Allow 20–45 minutes for the exterior and nearby streets.",
    visitAdvice:
      "Visitor access inside may be limited. Respect private property and confirm current access arrangements before planning to enter.",
    bestTime:
      "October to March is generally comfortable for a heritage walk. Softer morning light can make the sandstone details easier to appreciate.",
  },
  {
    slug: "jain-temples",
    name: "Jain Temples of Jaisalmer Fort",
    category: "Sacred heritage",
    image: "photo-1602643163983-ed0babc39797",
    alt: "Detailed sandstone temple carvings",
    description:
      "Within the fort, historic Jain temples reveal finely carved pillars, ceilings and the spiritual heritage of Jaisalmer's merchant communities. Follow current temple rules.",
    introduction:
      "Set within the living fort, Jaisalmer's historic Jain temples are both active places of worship and remarkable examples of local stone carving. Their detailed pillars and ceilings reflect generations of craftsmanship and the religious traditions of the city.",
    highlights: [
      "Notice the fine patterns, sculptural details and carved temple ceilings.",
      "Learn about the Jain Tirthankaras and the community's religious heritage.",
      "Experience a quieter, contemplative side of the busy fort.",
    ],
    timeToAllow: "Allow about 45–90 minutes, subject to temple access.",
    visitAdvice:
      "Dress modestly, observe rules about footwear and photography, and keep noise to a minimum. Opening hours and access can change, especially during prayers or religious occasions.",
    bestTime:
      "Visit during the temple's current public visiting hours. October to March is generally comfortable for exploring the fort lanes.",
  },
  {
    slug: "gadisar-lake",
    name: "Gadisar Lake",
    category: "Water heritage",
    image: "photo-1567157577867-05ccb1388e66",
    alt: "Historic lake and sandstone architecture",
    description:
      "A historic reservoir surrounded by temples, chhatris and gateways, including Tilon Ki Pol. Visit in the softer morning light; boating depends on local availability.",
    introduction:
      "In a region where rainfall is limited, traditional reservoirs were essential to community life. Developed during the reign of Maharawal Gadsi Singh, Gadisar Lake is a reminder of the water knowledge that helped sustain a desert city.",
    highlights: [
      "See Tilon Ki Pol and the sandstone temples, chhatris and ghats around the water.",
      "Look for reflections of the historic buildings in the quieter morning light.",
      "Ask locally whether boating is operating during your visit.",
    ],
    timeToAllow: "Allow 30–60 minutes for a walk around the lake.",
    visitAdvice:
      "Carry drinking water, respect religious sites around the shore and check current boating availability before making plans.",
    bestTime:
      "October to March is popular for sightseeing. Early morning and late afternoon can offer softer light and more comfortable temperatures.",
  },
  {
    slug: "bada-bagh",
    name: "Bada Bagh",
    category: "Royal cenotaphs",
    image: "photo-1599661046827-dacff0c0f09a",
    alt: "Royal sandstone cenotaphs near Jaisalmer",
    description:
      "A garden and royal cenotaph complex north of the city. Its sandstone chhatris are especially striking in the changing light of late afternoon.",
    introduction:
      "Bada Bagh, or Barabagh, is a historic garden complex known for the royal chhatri cenotaphs overlooking the surrounding landscape. The site developed over generations and brings together water, garden and memorial traditions in the desert.",
    highlights: [
      "Walk among sandstone cenotaphs built for rulers of the former Jaisalmer State.",
      "Notice how the shapes, scale and carved details vary from one chhatri to another.",
      "Take in the open desert setting beyond the city.",
    ],
    timeToAllow: "Allow 45–60 minutes, plus travel time from the city.",
    visitAdvice:
      "Check current entry arrangements and carry water and sun protection. Stay on visitor routes and treat the memorials respectfully.",
    bestTime:
      "Late afternoon is popular for the warm light on the sandstone. October to March is generally more comfortable for outdoor visits.",
  },
  {
    slug: "vyas-chhatri",
    name: "Vyas Chhatri",
    category: "Cenotaphs & viewpoints",
    image: "photo-1477587458883-47145ed94245",
    alt: "Carved sandstone chhatri pavilion",
    description:
      "An elegant group of sandstone memorial pavilions on a rise, associated with sage Ved Vyasa and known for broad views across the city.",
    introduction:
      "Vyas Chhatri is a group of intricately carved sandstone cenotaphs on higher ground overlooking Jaisalmer. The site combines memorial architecture with expansive views across the golden city.",
    highlights: [
      "Look at the columns, domes and decorative carving on the sandstone pavilions.",
      "See Jaisalmer from a different vantage point above the old city.",
      "Enjoy a quieter stop away from the busiest fort lanes.",
    ],
    timeToAllow: "Allow 30–45 minutes, depending on how long you stay at the viewpoint.",
    visitAdvice:
      "Check local entry arrangements and use care on uneven ground. Avoid climbing on or touching fragile historic stonework.",
    bestTime:
      "Late afternoon is a popular time for changing light over the city. October to March is generally pleasant for an outdoor visit.",
  },
  {
    slug: "mandir-palace",
    name: "Mandir Palace",
    category: "Royal heritage",
    image: "photo-1602643163983-ed0babc39797",
    alt: "Ornate sandstone palace tower",
    description:
      "A distinctive former royal residence in the city, recognised for its detailed sandstone work and the tiered Tazia Tower.",
    introduction:
      "Mandir Palace is a prominent royal-era landmark in Jaisalmer. Its sandstone architecture and the distinctive tiered Tazia Tower make it an interesting stop for travellers exploring the city's palace and haveli heritage.",
    highlights: [
      "See the tiered form and carved details of the Tazia Tower.",
      "Compare the palace's architectural details with nearby merchant havelis.",
      "Add the landmark to an old-city heritage walk.",
    ],
    timeToAllow: "Allow 30–60 minutes, depending on current visitor access.",
    visitAdvice:
      "Some parts may have separate uses or access arrangements. Check current visitor information and photography rules before visiting.",
    bestTime:
      "October to March is generally popular for walking around the city's heritage landmarks.",
  },
  {
    slug: "amar-sagar",
    name: "Amar Sagar",
    category: "Water & temple heritage",
    image: "photo-1567157577867-05ccb1388e66",
    alt: "Quiet desert reservoir and temple complex",
    description:
      "A quieter reservoir and temple stop beyond the city, with carved pavilions and a peaceful setting. Check current access before setting out.",
    introduction:
      "Amar Sagar is a reservoir and temple complex outside central Jaisalmer. Its water, carved pavilions and quieter setting offer another way to see the relationship between architecture and life in the desert.",
    highlights: [
      "Explore the historic reservoir and the sandstone details around it.",
      "See the temple complex and its carved architectural features.",
      "Pair the stop with other nearby sights after checking road conditions.",
    ],
    timeToAllow: "Allow 30–60 minutes, plus travel time from the city.",
    visitAdvice:
      "Access and water conditions can vary. Check local conditions, carry water and respect religious spaces.",
    bestTime:
      "October to March is generally more comfortable for outdoor sightseeing. Early or late in the day can be cooler.",
  },
  {
    slug: "lodrawa",
    name: "Lodrawa (Lodurva)",
    category: "Temple & heritage",
    image: "photo-1602643163983-ed0babc39797",
    alt: "Intricate stonework at a historic Jain temple",
    description:
      "A former capital near Jaisalmer, known for its Jain temple, intricate stone carving and the ornamental torana at its entrance.",
    introduction:
      "Lodrawa was an important historic settlement before Jaisalmer became the regional capital. Today, the village is best known for its Jain temple and detailed stonework, including an ornamental entrance torana.",
    highlights: [
      "Study the temple's carved stone details and ornamental entrance.",
      "Learn about Lodrawa's place in the region's earlier history.",
      "Enjoy a quieter heritage visit outside the city centre.",
    ],
    timeToAllow: "Allow 45–90 minutes, plus travel time from Jaisalmer.",
    visitAdvice:
      "Check current temple opening and photography rules. Dress respectfully and avoid disturbing worshippers.",
    bestTime:
      "October to March is generally popular for sightseeing. Plan the road journey in daylight where possible.",
  },
  {
    slug: "kuldhara",
    name: "Kuldhara",
    category: "Desert history",
    image: "photo-1519681393784-d120267933ba",
    alt: "Desert landscape near the ruins of Kuldhara",
    description:
      "Explore the remains of a historic Paliwal village. Stories about its abandonment belong to local folklore; the exact reasons are not firmly established.",
    introduction:
      "Kuldhara is an abandoned historic village associated with the Paliwal Brahmin community. Its stone house remains and settlement layout offer a glimpse of life in the region; stories about why it was left are part of local folklore rather than settled historical fact.",
    highlights: [
      "Walk through the remains of sandstone homes and the historic settlement.",
      "Notice how the village layout and building materials reflect desert life.",
      "Hear local stories while distinguishing folklore from verified history.",
    ],
    timeToAllow: "Allow 45–90 minutes, plus the drive from the city.",
    visitAdvice:
      "Visit during daylight, carry water and follow marked visitor paths. Do not enter unstable ruins or remove objects from the site.",
    bestTime:
      "October to March is generally more comfortable for exploring the open ruins. Avoid the hottest part of the day.",
  },
  {
    slug: "khaba-fort",
    name: "Khaba Fort",
    category: "Desert history",
    image: "photo-1477587458883-47145ed94245",
    alt: "Historic stone fort in the Thar Desert",
    description:
      "A remote fort and settlement ruins associated with Paliwal communities, offering a quiet look at desert architecture and the surrounding landscape.",
    introduction:
      "Khaba Fort stands amid the remains of a desert settlement associated with Paliwal communities. Its weathered stone structures and remote setting make it a quieter, less urban stop on a wider Jaisalmer excursion.",
    highlights: [
      "Explore the fort's surviving stone structures and settlement remains.",
      "Look out over the sparse desert landscape from the elevated site.",
      "Learn about historic settlement and life in this dry region.",
    ],
    timeToAllow: "Allow 45–90 minutes at the site, in addition to the road journey.",
    visitAdvice:
      "Check access and road conditions before setting out. Carry water, use sturdy shoes and avoid climbing on fragile ruins.",
    bestTime:
      "October to March is generally more comfortable for visiting remote outdoor sites. Plan the journey in daylight.",
  },
  {
    slug: "sam-sand-dunes",
    name: "Sam Sand Dunes",
    category: "Thar Desert",
    image: "photo-1509316785289-025f5b846b35",
    alt: "Golden sand dunes at sunset in the Thar Desert",
    description:
      "Wide dune horizons and sunset views make Sam a popular desert outing. Camel rides, jeep safaris and overnight stays are optional experiences.",
    introduction:
      "Sam is one of the best-known places to experience the Thar Desert near Jaisalmer. Visitors come for open dune landscapes, sunset views and optional activities arranged by local operators.",
    highlights: [
      "See the dunes in the softer light around sunset.",
      "Choose an optional camel ride or jeep outing after checking its route and inclusions.",
      "Ask about an overnight stay, dinner or stargazing if you want to spend longer in the desert.",
    ],
    timeToAllow: "Allow an evening for a sunset visit; overnight experiences take longer.",
    visitAdvice:
      "Confirm transport, activity duration, safety arrangements and all inclusions before booking. Carry water and take litter back with you.",
    bestTime:
      "October to March is popular for desert outings. Summer afternoons can be extremely hot; follow local weather advice.",
  },
  {
    slug: "khuri-sand-dunes",
    name: "Khuri Sand Dunes",
    category: "Thar Desert",
    image: "photo-1509316785289-025f5b846b35",
    alt: "Open desert dunes near Khuri",
    description:
      "A desert-village alternative for travellers looking for dunes and a slower-paced countryside experience. Confirm transport and stay arrangements in advance.",
    introduction:
      "Khuri combines a village setting with access to desert scenery. It can suit travellers looking for a quieter-paced alternative or an overnight experience away from the city, depending on local arrangements.",
    highlights: [
      "Experience the open landscape around the village and nearby dunes.",
      "Ask local hosts about cultural activities and meals that are available.",
      "Consider an overnight stay to enjoy the desert after the day visitors leave.",
    ],
    timeToAllow: "Allow an evening or overnight stay, plus road travel from the city.",
    visitAdvice:
      "Arrange your return transport and accommodation in advance. Ask permission before photographing residents and their homes.",
    bestTime:
      "October to March is generally comfortable for outdoor desert activities. Confirm current conditions with your host.",
  },
  {
    slug: "tanot-mata-temple",
    name: "Tanot Mata Temple",
    category: "Border-region pilgrimage",
    image: "photo-1602643163983-ed0babc39797",
    alt: "Temple architecture in western Rajasthan",
    description:
      "A temple in the far-western desert region, associated with local devotion and stories from the 1965 and 1971 wars. Plan this long excursion ahead.",
    introduction:
      "Tanot Mata Temple is an important place of devotion in the far-western part of Jaisalmer district. The temple is also associated with stories from the 1965 and 1971 wars, giving it religious and historical interest.",
    highlights: [
      "Visit the temple and learn about local devotional traditions.",
      "Understand the site's association with stories from the 1965 and 1971 wars.",
      "Experience the scale and remoteness of the western desert landscape.",
    ],
    timeToAllow: "Plan a full day for the long drive from Jaisalmer and the visit.",
    visitAdvice:
      "Check current temple access, road conditions and security instructions before departure. Carry valid identification, follow officials' directions and do not approach restricted border areas.",
    bestTime:
      "October to March is generally more comfortable for a long desert road journey. Confirm same-day conditions before leaving.",
  },
  {
    slug: "longewala-war-memorial",
    name: "Longewala War Memorial",
    category: "Military history",
    image: "photo-1509316785289-025f5b846b35",
    alt: "Open desert landscape near the Longewala memorial",
    description:
      "A memorial to the 1971 Battle of Longewala and the soldiers who defended this desert frontier. Check current access, road conditions and visitor rules.",
    introduction:
      "The Longewala War Memorial commemorates the 1971 battle fought in the desert region. It offers visitors a place to learn about the events and the Indian soldiers who defended this frontier.",
    highlights: [
      "Learn about the 1971 Battle of Longewala and its desert setting.",
      "See memorial displays that are open to visitors at the time of your visit.",
      "Reflect on the people and events behind this important military-history site.",
    ],
    timeToAllow: "Plan a full-day excursion from Jaisalmer, including road travel.",
    visitAdvice:
      "Check current visitor access, road and weather conditions in advance. Carry identification and follow all security instructions; do not approach restricted areas.",
    bestTime:
      "October to March is generally more comfortable for a long drive through the desert. Confirm access before travelling.",
  },
  {
    slug: "jaisalmer-war-museum",
    name: "Jaisalmer War Museum",
    category: "Military history",
    image: "photo-1477587458883-47145ed94245",
    alt: "Military history museum in Rajasthan",
    description:
      "An Indian Army museum with exhibits on the 1965 and 1971 wars, military equipment and the story of Longewala. Confirm timings and entry details before visiting.",
    introduction:
      "Established by the Indian Army and inaugurated in 2015, the Jaisalmer War Museum honours the service and sacrifice of soldiers. Its exhibits introduce visitors to the 1965 and 1971 wars and the challenges of military operations in desert terrain.",
    highlights: [
      "See military equipment and historical displays, subject to current exhibit access.",
      "Learn about the 1971 Battle of Longewala and the western frontier.",
      "Add a historical perspective to a trip focused on the city's architecture and desert.",
    ],
    timeToAllow: "Allow 1–2 hours, plus travel time to the museum.",
    visitAdvice:
      "Confirm opening hours, entry arrangements and photography rules. Follow instructions around exhibits and outdoor displays.",
    bestTime:
      "The museum can be visited year-round subject to opening hours. October to March is generally more comfortable for outdoor displays.",
  },
  {
    slug: "ramdevra-temple",
    name: "Ramdevra Temple",
    category: "Pilgrimage",
    image: "photo-1602643163983-ed0babc39797",
    alt: "Temple in western Rajasthan",
    description:
      "A major pilgrimage site near Pokhran dedicated to Baba Ramdevji. During the annual fair, expect large crowds and allow extra time for travel and darshan.",
    introduction:
      "Ramdevra is a major pilgrimage destination associated with Baba Ramdevji, a revered folk deity of Rajasthan. Devotees travel to the shrine throughout the year, with particularly large gatherings during the annual fair.",
    highlights: [
      "Visit the shrine and experience its devotional atmosphere.",
      "Learn about Baba Ramdevji's place in the spiritual and folk traditions of Rajasthan.",
      "See the area during the annual fair if your journey coincides with it.",
    ],
    timeToAllow: "Plan a full-day visit from Jaisalmer, allowing for road travel.",
    visitAdvice:
      "Check temple timings and local arrangements. During the annual fair, expect crowds and plan transport ahead. Dress respectfully and follow temple rules.",
    bestTime:
      "The annual fair is an important pilgrimage period but can be very busy. For other dates, confirm temple conditions and travel arrangements before leaving.",
  },
  {
    slug: "pokhran-fort",
    name: "Pokhran Fort",
    category: "Regional heritage",
    image: "photo-1599661046827-dacff0c0f09a",
    alt: "Sandstone fort in Rajasthan",
    description:
      "A historic sandstone fort in a desert town between Jaisalmer and Jodhpur, also associated with India's 1974 and 1998 nuclear tests. The test range is restricted.",
    introduction:
      "Pokhran is a historic town between Jaisalmer and Jodhpur. Its sandstone fort reflects the region's Rajput heritage, while the town is also known for the 1974 and 1998 nuclear tests conducted at a nearby restricted test range.",
    highlights: [
      "Explore the fort's sandstone architecture and historic setting, where visitor access permits.",
      "Discover Pokhran as a regional heritage stop between Jaisalmer and Jodhpur.",
      "Learn about the town's place in modern Indian history from reliable sources.",
    ],
    timeToAllow: "Allow 1–2 hours at the fort, plus travel time from Jaisalmer.",
    visitAdvice:
      "Check the fort's current opening hours, fees and access. The Pokhran Test Range is restricted: never enter or approach military facilities without official authorisation.",
    bestTime:
      "October to March is generally more comfortable for a road trip. Confirm access arrangements before travelling.",
  },
  {
    slug: "jaisalmer-city-markets",
    name: "Jaisalmer City Markets",
    category: "Local life & shopping",
    image: "photo-1602643163983-ed0babc39797",
    alt: "Colourful textiles and handicrafts in a Rajasthan market",
    description:
      "Browse textiles, mirror-work, jewellery, puppets and handicrafts around Sadar Bazaar, Manak Chowk and Bhatia Bazaar. Compare prices and ask about materials.",
    introduction:
      "Jaisalmer's markets offer a colourful counterpoint to its forts and havelis. Around Sadar Bazaar, Manak Chowk and Bhatia Bazaar, visitors can browse textiles, mirror-work, jewellery, puppets, leather goods and everyday local shops.",
    highlights: [
      "Look for embroidered fabrics, mirror-work accessories and Rajasthani handicrafts.",
      "Walk through Sadar Bazaar, Manak Chowk and Bhatia Bazaar around the old city.",
      "Take a break at a local café or food shop during your market walk.",
    ],
    timeToAllow: "Allow 1–2 hours for browsing and walking between market lanes.",
    visitAdvice:
      "Compare prices and ask about materials and craftsmanship, especially for higher-value items. Lanes can be narrow and busy; ask before photographing shopkeepers.",
    bestTime:
      "October to March is generally more comfortable for exploring on foot. Individual shop opening times vary, so check locally.",
  },
];

export function getJaisalmerPlace(slug: string) {
  return jaisalmerPlaces.find((place) => place.slug === slug);
}
