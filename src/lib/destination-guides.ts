export type DestinationGuide = {
  slug: string;
  title: string;
  metaDescription: string;
  category: string;
  location: string;
  duration: string;
  heroTitle: string;
  heroDescription: string;
  introduction: string;
  quickFacts: string[];
  places: { name: string; description: string }[];
  itinerary: { day: string; title: string; description: string }[];
  bestTime: string;
  gettingThere: string;
  localAdvice: string[];
  sources: { label: string; href: string }[];
};

export const destinationGuides: Record<string, DestinationGuide> = {
  "mount-abu": {
    slug: "mount-abu",
    title: "Mount Abu",
    metaDescription: "Plan a Mount Abu trip with a guide to Dilwara Temples, Nakki Lake, Guru Shikhar, the best seasons and travel connections.",
    category: "Hill town · Temples · Nature",
    location: "Sirohi district · Aravalli Range",
    duration: "2–3 days",
    heroTitle: "Mount Abu, above the everyday.",
    heroDescription: "Marble-carved temples, forested hills and an unhurried lakeside town make Rajasthan's hill station a refreshing change of pace.",
    introduction: "Set among the Aravalli hills in southern Rajasthan, Mount Abu brings together Jain heritage, Hindu pilgrimage sites and easy nature escapes. Give the town at least two full days: one for its lake and old-town viewpoints, and another for the temples and higher hill country.",
    quickFacts: [
      "Best for: temple architecture, hill scenery and a relaxed break",
      "Suggested stay: 2–3 days",
      "Nearest rail station: Abu Road, about 27–28 km away",
      "Popular season: November to February",
    ],
    places: [
      { name: "Dilwara Jain Temples", description: "A celebrated group of five marble temples, known for intricate carving and architectural detail. These are active sacred spaces; check current visitor rules before going." },
      { name: "Nakki Lake & Toad Rock", description: "The town's central lake is ringed by hills and walking spots. Climb to Toad Rock for a view over the water and surrounding landscape." },
      { name: "Guru Shikhar", description: "The highest peak in the Aravalli Range, with far-reaching views and the Guru Dattatreya shrine near the summit." },
      { name: "Achalgarh & Achaleshwar Mahadev", description: "A heritage excursion into the hills, pairing the old fort area with a revered Shiva temple." },
      { name: "Sunset Point", description: "A popular end-of-day viewpoint. Arrive early when it is busy and allow time for the walk back." },
    ],
    itinerary: [
      { day: "Day 01", title: "Lake, lanes & viewpoints", description: "Settle into town, walk around Nakki Lake, visit Toad Rock and leave the evening for Sunset Point." },
      { day: "Day 02", title: "Marble temples & high country", description: "Visit Dilwara in the morning, then continue to Achalgarh and Guru Shikhar, checking opening conditions and road access locally." },
      { day: "Day 03", title: "A slower final morning", description: "Keep the last day flexible for a short nature outing, a temple visit or time in the town before departure." },
    ],
    bestTime: "November to February is the most popular period for comfortable sightseeing. March to June can work well as a cooler hill break from the plains; July to September brings greener hills, with changeable monsoon weather.",
    gettingThere: "Abu Road is the nearest railway station, roughly 27–28 km from town; continue by taxi or local transfer. For air travel, compare connections through Udaipur or Ahmedabad and confirm onward road time before booking.",
    localAdvice: [
      "Temple access, photography rules and opening times can differ by site; confirm them before setting out.",
      "Hill roads can be winding and busy around weekends and holidays. Build in extra time for viewpoints and the Abu Road climb.",
      "Carry a light layer for evenings in winter and rain protection during the monsoon.",
    ],
    sources: [
      { label: "Incredible India — Mount Abu", href: "https://www.incredibleindia.gov.in/en/rajasthan/mount-abu" },
    ],
  },
  jodhpur: {
    slug: "jodhpur",
    title: "Jodhpur",
    metaDescription: "Explore Jodhpur with a practical guide to Mehrangarh Fort, Jaswant Thada, Umaid Bhawan, the Blue City and local markets.",
    category: "Fort · Heritage · Old city",
    location: "Jodhpur district · Marwar",
    duration: "2–3 days",
    heroTitle: "Jodhpur, in shades of blue.",
    heroDescription: "A great hilltop fort, blue-painted old-city lanes and the living bazaars of Marwar reward travellers who explore beyond the postcard view.",
    introduction: "Founded by Rao Jodha in 1459, Jodhpur was the historic capital of Marwar. The old city gathers around Mehrangarh Fort, while memorials, palaces and busy markets tell different parts of the same story. Plan two days for the essential sights, or three if you want time for the quieter corners.",
    quickFacts: [
      "Best for: forts, old-city walks, architecture and food",
      "Suggested stay: 2–3 days",
      "Getting around: walking in the old city; taxi or auto for farther sights",
      "Popular season: October to March",
    ],
    places: [
      { name: "Mehrangarh Fort", description: "The landmark citadel above the old city, with ramparts, courtyards, palace rooms and wide views over Jodhpur. Check the museum's current timings and ticket details." },
      { name: "Jaswant Thada", description: "A finely carved white-marble memorial near the fort, set in a quiet garden with views back towards the city." },
      { name: "Umaid Bhawan Palace Museum", description: "A part of the palace complex is open as a museum; other areas have separate uses, so follow the current visitor access information." },
      { name: "Clock Tower & Sardar Market", description: "A lively old-city market for everyday shopping, spices and local colour. Ask before photographing shopkeepers or residents." },
      { name: "Rao Jodha Desert Rock Park", description: "A restored native desert landscape at the foot of Mehrangarh, with walking trails and a closer look at local ecology." },
      { name: "Mandore Gardens", description: "A leafy heritage stop outside the central old city, known for its memorials, temples and open grounds." },
    ],
    itinerary: [
      { day: "Day 01", title: "The fort and its neighbourhood", description: "Spend the morning at Mehrangarh, then visit Jaswant Thada. End with a relaxed walk through the old city below the fort." },
      { day: "Day 02", title: "Palace, market & local flavours", description: "Visit the Umaid Bhawan museum, then explore Clock Tower and Sardar Market at an unhurried pace." },
      { day: "Day 03", title: "Gardens or desert ecology", description: "Choose Mandore Gardens or Rao Jodha Desert Rock Park, depending on your interests and the day's opening conditions." },
    ],
    bestTime: "October to March is generally the most comfortable time for walking and sightseeing. Summer afternoons can be extremely hot, so schedule outdoor visits early and take a midday break.",
    gettingThere: "Jodhpur is served by rail, road and Jodhpur Airport. The fort and old city are close together, while Mandore and other outlying sights are easier to reach by taxi or auto-rickshaw.",
    localAdvice: [
      "Wear comfortable shoes: the fort, old-city lanes and market areas involve uneven surfaces and walking.",
      "Check opening times, entry arrangements and museum access directly before visiting; these can change.",
      "The market is a working neighbourhood. Shop respectfully and ask permission before taking close-up photographs.",
    ],
    sources: [
      { label: "Incredible India — Jodhpur", href: "https://www.incredibleindia.gov.in/en/rajasthan/jodhpur" },
    ],
  },
  jawai: {
    slug: "jawai",
    title: "Jawai",
    metaDescription: "Discover Jawai in Rajasthan's Pali district: leopard country, Jawai Dam, rugged granite hills, birdlife and responsible safari tips.",
    category: "Wildlife · Reservoir · Countryside",
    location: "Pali district · Jawai Dam region",
    duration: "2–3 days",
    heroTitle: "Jawai, where the wild stays wild.",
    heroDescription: "A reservoir, rugged granite hills and wildlife make Jawai a distinctive countryside escape in Rajasthan's Pali district.",
    introduction: "Jawai is a rural landscape shaped by the Jawai River, the dam near Sumerpur and the rocky hills around the reservoir. Visitors come for guided wildlife drives and open-country scenery, but this is not a zoo: sightings are never guaranteed, and the landscape is also home to local communities and working farms.",
    quickFacts: [
      "Best for: guided wildlife drives, birdwatching and open landscapes",
      "Suggested stay: 2–3 days",
      "Location: Pali district, near Sumerpur",
      "Wildlife sightings: never guaranteed; follow your guide's instructions",
    ],
    places: [
      { name: "Jawai Dam & reservoir", description: "Built across the Jawai River near Sumerpur, the dam is an important water resource for the region. Water levels and the look of the reservoir change with seasonal conditions." },
      { name: "Granite hill country", description: "The rocky outcrops and open scrub around Jawai create the area's striking scenery. Explore with a local guide and stay on permitted routes." },
      { name: "Guided leopard drives", description: "Local operators organise drives through the wider landscape. Choose a responsible guide, keep a respectful distance and never pressure anyone to approach wildlife." },
      { name: "Winter birdwatching", description: "The reservoir and surrounding countryside attract birdlife, with winter a particularly rewarding time for seasonal visitors." },
      { name: "Nearby village life", description: "Small settlements and pastoral livelihoods are part of Jawai's living landscape. Treat homes, farms and residents with the same respect as a wildlife habitat." },
    ],
    itinerary: [
      { day: "Day 01", title: "Arrive & get to know the landscape", description: "Check in, learn local travel and wildlife guidelines from your host, and enjoy a relaxed first look at the countryside." },
      { day: "Day 02", title: "A guided wildlife day", description: "Take a locally operated drive at the time advised by your guide, with a quiet break during the middle of the day." },
      { day: "Day 03", title: "Birdlife & a slow departure", description: "Use the morning for birdwatching or a second guided outing, then allow enough time for your onward road or rail connection." },
    ],
    bestTime: "October to March is a comfortable period for outdoor activities, and winter can be especially good for birdwatching. Conditions around the reservoir vary with rainfall and water releases, so check locally before travelling.",
    gettingThere: "Jawai is a spread-out countryside destination rather than a single town centre. Arrange your transfer with your accommodation or guide in advance, and confirm the nearest practical rail or road pickup point for your exact stay.",
    localAdvice: [
      "Book safari drives with a locally established operator and follow the guide's wildlife-distance and vehicle rules.",
      "Do not expect a guaranteed leopard sighting, request off-road pursuit or disturb animals for photographs.",
      "Ask before photographing residents, homes, livestock or religious places; leave gates and farm tracks as you find them.",
    ],
    sources: [
      { label: "Jawai Bandh — background and location", href: "https://en.wikipedia.org/wiki/Jawai_Bandh" },
    ],
  },
};
