import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { localPhoto } from "@/lib/local-images";
import { packageImageGalleries, type PackagePhoto } from "@/lib/package-image-galleries";

type JaisalmerArticleSection = {
  heading: string;
  paragraphs?: string[];
  points?: string[];
  sources?: { title: string; url: string }[];
};

type JaisalmerExperience = {
  slug: string;
  title: string;
  eyebrow: string;
  summary: string;
  image: string;
  alt: string;
  gallery?: PackagePhoto[];
  sections: JaisalmerArticleSection[];
  sources?: { title: string; url: string }[];
};
const jaisalmerExperiences: JaisalmerExperience[] = [
  {
    slug: "desert-safari",
    title: "Desert Safari & Adventure",
    eyebrow: "Adventure in Jaisalmer",
    summary:
      "Discover jeep safaris, camel rides, quad biking and off-road desert exploration in the Thar.",
    image: "photo-1509316785289-025f5b846b35",
    alt: "Golden Thar Desert dunes at sunset",
    gallery: packageImageGalleries.camelCaravan,
    sections: [
      {
        heading: "Discover the thrill of the Golden Desert",
        paragraphs: [
          "Jaisalmer, known as the Golden City of Rajasthan, offers much more than historic forts and beautiful havelis. The vast Thar Desert provides an exciting setting for travellers looking for adventure, outdoor experiences and unforgettable desert landscapes.",
          "From riding across golden dunes to exploring the desert in a powerful 4×4 jeep, Jaisalmer offers experiences for adventure lovers, couples, families and international visitors. Choose an adrenaline-filled activity or a peaceful evening under the stars.",
        ],
      },
      {
        heading: "Jeep safari & dune bashing",
        paragraphs: [
          "A Jeep Safari takes visitors across sandy terrain in a suitable 4×4 vehicle. Dune climbs, descents and open desert views make it an exciting way to experience a landscape beyond the historic city. Routes, vehicles and activities depend on the local operator and current conditions.",
          "The basic option is designed for travellers with limited time: a 30-minute ride across the golden sand dunes, with dune exploration and dune bashing when the route and operator permit it.",
          "The standard option extends the outing to 1–2 hours. It combines a jeep safari and dune exploration with a sunset-viewing opportunity, evening tea and time for photography as the colours of the sand change.",
          "The premium option is described as an approximately six-hour desert adventure. It includes a jeep safari, desert exploration, dune-bashing adventure, sunset viewing and dinner under the open sky and stars, with a softly lit desert dining experience.",
        ],
        points: [
          "Basic package: 30-minute jeep ride, sand-dune exploration, and dune bashing subject to the route and operator.",
          "Standard package: 1–2 hours of desert experience, extended jeep safari, dune exploration and adventure, sunset viewing, evening tea and photography opportunities.",
          "Premium package: approximately six hours, jeep safari, desert exploration, dune-bashing adventure, sunset viewing, dinner under the open sky and stars, and softly lit desert dining.",
        ],
      },
      {
        heading: "Camel safari",
        paragraphs: [
          "A camel safari offers a traditional, slower-paced way to explore the Thar Desert. Ride across the golden dunes, watch the changing colours of the sand and enjoy the quiet atmosphere away from the city.",
          "The basic ride is a simple way to experience camel riding, explore the dunes and enjoy views of the Thar. The standard option lasts 1–2 hours and adds an extended ride, sunset viewing, evening tea and photography opportunities.",
          "The premium option is described as an approximately six-hour desert experience with an extended camel safari, desert exploration, sunset viewing and dinner under the open sky with stargazing and local, traditional dishes. Cultural evenings or desert camping may be offered by some local operators, depending on availability.",
        ],
        points: [
          "Basic package: short camel ride, desert-dune exploration, scenic views of the Thar and a traditional desert experience.",
          "Standard package: 1–2 hours of camel safari, extended camel ride through the dunes, desert exploration, sunset viewing, evening tea and photography opportunities.",
          "Premium package: approximately six hours, extended camel safari, desert exploration, sunset viewing, dinner under the open sky with stargazing, and local traditional dishes.",
        ],
      },
      {
        heading: "Quad biking (ATV ride)",
        paragraphs: [
          "Quad biking lets adventure enthusiasts ride an all-terrain vehicle across designated sandy tracks. Follow the activity operator's instructions, use the safety equipment provided and ride only in authorised areas. Check any age, health and safety requirements before booking.",
        ],
      },
      {
        heading: "Off-road desert exploration",
        paragraphs: [
          "A guided off-road excursion uses a suitable 4×4 vehicle to explore sandy trails and striking desert landscapes. Routes and activities depend on local conditions, permissions and authorised operator availability.",
          "For a responsible trip, travel with an experienced local operator, follow designated routes and avoid disturbing wildlife or fragile desert habitats.",
        ],
      },
      {
        heading: "Before you book",
        points: [
          "Ask for the route, activity duration, transport arrangements and exact inclusions for your selected package.",
          "Check safety equipment, operator guidance, age and health requirements before adventure activities.",
          "Sunset, meals, camping and stargazing are package-dependent; confirm availability rather than assuming they are included.",
          "Carry water and sun protection, follow local weather advice and avoid littering.",
          "Desert Caravan can help visitors enquire about local partners, hotels, taxi arrangements and tour packages; final arrangements depend on availability.",
        ],
      },
    ],
  },
  {
    slug: "desert-caravan",
    title: "Camel Caravan in the Thar",
    eyebrow: "A journey through desert life",
    summary:
      "A day-long camel journey with desert exploration, local meals, sunset refreshments and optional cultural experiences.",
    image: "photo-1509316785289-025f5b846b35",
    alt: "Camel caravan crossing the desert at sunset",
    gallery: packageImageGalleries.camelCaravan,
    sections: [
      {
        heading: "A slower journey through the Thar",
        paragraphs: [
          "A traditional Camel Caravan experience in Jaisalmer offers a relaxed way to travel across golden desert landscapes, explore quiet surroundings and experience the atmosphere of Rajasthan's desert life.",
          "The source document describes a full-day journey with meals and refreshments: breakfast, lunch, sunset tea and snacks, followed by dinner under the open sky. The experience is intended for visitors who want more than a short ride and prefer to explore the desert at an unhurried pace.",
        ],
      },
      {
        heading: "Basic day experience",
        paragraphs: [
          "The basic day experience is a full-day desert outing for couples, families or friends. Travel by traditional camel caravan, explore the desert at a relaxed pace and enjoy photography opportunities. The document describes four meal occasions during the journey.",
        ],
        points: [
          "Traditional camel caravan journey.",
          "Breakfast featuring local and traditional dishes.",
          "Lunch featuring local and traditional dishes.",
          "Sunset refreshments with tea and snacks.",
          "Dinner under the open sky featuring local and traditional dishes.",
          "Desert exploration and photography opportunities.",
        ],
      },
      {
        heading: "Standard cultural experience",
        paragraphs: [
          "The standard Camel Caravan Cultural Experience combines travel through the golden desert landscape with traditional food, evening refreshments, folk music and local hospitality. It is intended for travellers who want to experience the culture and atmosphere of the Thar in addition to camel travel.",
          "The described meal plan includes breakfast and lunch featuring local and traditional dishes, sunset tea and snacks, and dinner under the open sky with stargazing. Traditional music and cultural activities depend on the confirmed arrangements.",
        ],
        points: [
          "Traditional camel caravan journey and desert exploration.",
          "Four meal occasions: breakfast, lunch, sunset refreshments, and dinner.",
          "Dinner under the open sky with stargazing.",
          "Folk music, local hospitality and cultural activities where included and available.",
        ],
      },
      {
        heading: "Premium camel caravan",
        paragraphs: [
          "The premium Camel Caravan is designed for couples, families and travellers seeking a more exclusive desert escape with enhanced food variety. Travel through the Thar, experience local traditions and enjoy Rajasthani cuisine throughout the day—from breakfast and lunch to sunset tea and snacks and a special dinner.",
          "As evening falls, dinner is described under the open sky with stargazing and soft desert lighting. The document also describes a wider selection of traditional dishes, local cultural activities and an introduction to the traditional desert lifestyle. The exact itinerary and inclusions depend on the selected partner and package.",
        ],
        points: [
          "Traditional camel caravan and desert exploration.",
          "Four meal occasions: breakfast, lunch, sunset tea and snacks, and dinner under the open sky.",
          "A wider selection of traditional Rajasthani dishes in the enhanced meal option.",
          "Dinner with stargazing and soft desert lighting, where included.",
          "Local cultural activities and traditional desert-lifestyle experiences, where available.",
        ],
      },
      {
        heading: "Food options",
        paragraphs: [
          "Basic meals are described as simple, traditional Rajasthani food, including dinner under the open sky with stargazing. The standard meal option includes the basic package meals with a wider variety of traditional Rajasthani dishes. The premium meal option includes the standard package meals and an even wider selection, with dinner under the open sky, soft desert lighting and stargazing.",
          "The document describes these as meal choices within the package: a basic traditional meal, a standard enhanced Rajasthani food experience, and a premium option with more variety and local flavours. Ask the operator to confirm which tier, dishes, meal timings and dietary accommodations are actually included.",
        ],
      },
      {
        heading: "Plan responsibly",
        points: [
          "Confirm the itinerary, transport, meals, drinking water, rest stops and overnight arrangements before booking.",
          "Ask whether folk music, local hosts and cultural activities are included or optional.",
          "Check weather, animal-welfare practices and the operator's safety arrangements.",
          "Carry sun protection and follow the guide's advice in remote desert areas.",
          "All package inclusions and availability must be confirmed with the provider.",
        ],
      },
    ],
  },
  {
    slug: "desert-trekking",
    title: "Desert Trekking",
    eyebrow: "Explore the dunes on foot",
    summary:
      "Choose a guided walk, extended sunset trek or overnight camping journey through the Thar.",
    image: "photo-1509316785289-025f5b846b35",
    alt: "Walking trails through the Thar Desert",
    gallery: packageImageGalleries.strangerTrekking,
    sections: [
      {
        heading: "Walk the landscapes of the Thar",
        paragraphs: [
          "Desert trekking offers a closer connection with Rajasthan's landscape. Walk across golden sand dunes, explore peaceful surroundings and learn about local desert life at a comfortable pace.",
          "The source document describes guided experiences with essentials and refreshments, with longer options adding sunset views and overnight camping. The exact route, duration and inclusions should be confirmed with the local operator.",
        ],
      },
      {
        heading: "Basic trekking experience",
        paragraphs: [
          "The basic experience is for travellers looking for a guided outdoor walk with simple support. A local guide introduces the sandy trails and desert surroundings, with time for breaks and photographs.",
        ],
        points: [
          "Guided desert trekking and local desert information.",
          "Small trekking backpack, walking stick and cap or hat.",
          "Drinking water, light snacks and refreshments.",
          "Basic first-aid kit, rest stops and photography opportunities.",
        ],
      },
      {
        heading: "Standard trekking experience",
        paragraphs: [
          "The standard option extends the walk and adds support for a longer outing. The source document includes a rucksack, trekking pole, water, basic survival supplies, energy snacks and rest stops. Sunset viewing, photography and evening tea add time to enjoy the dunes as the light changes.",
        ],
        points: [
          "Guided extended desert trekking.",
          "Rucksack, trekking pole or walking stick, drinking water and first-aid kit.",
          "Basic survival supplies, energy snacks and refreshments.",
          "Sunset viewing, photography opportunities, evening tea and rest stops.",
          "Introduction to the local desert landscape and lifestyle.",
        ],
      },
      {
        heading: "Premium overnight trek",
        paragraphs: [
          "The premium experience combines an extended guided trek with an overnight desert camp. Travellers walk remote sandy trails, take rest breaks and learn about the landscape and traditional life. In the evening, the experience described in the document includes sunset refreshments, a traditional dinner under the open sky and stargazing before resting at the campsite.",
          "Meals are described as breakfast, lunch and dinner, with a folding tent, sleeping bag and mat. Confirm actual camp facilities, equipment and arrangements before booking.",
        ],
        points: [
          "Guided extended trek, rucksack and trekking pole or walking stick.",
          "Folding camping tent, sleeping bag, sleeping mat and basic survival supplies.",
          "Drinking water throughout the trek and first-aid kit.",
          "Breakfast, lunch and dinner, plus sunset tea and snacks.",
          "Desert camping, stargazing, photography and rest stops.",
          "Introduction to local desert culture, rural life and landscape.",
        ],
      },
      {
        heading: "Safety and preparation",
        points: [
          "Confirm route length, walking difficulty, start time, water supply and weather suitability.",
          "Ask the operator what equipment is supplied and what personal items you should bring.",
          "Tell the guide about health or mobility needs before departure.",
          "Use sun protection, follow the guide's instructions and do not trek alone in remote areas.",
          "Overnight stays, meals and camping equipment are package-dependent; confirm before booking.",
        ],
      },
    ],
  },
  {
    slug: "desert-rural-life",
    title: "Desert Rural Life",
    eyebrow: "Authentic village experience",
    summary:
      "Meet the crafts, homes, customs and everyday traditions of rural communities in the Thar.",
    image: "photo-1602643163983-ed0babc39797",
    alt: "Traditional village architecture in Rajasthan",
    gallery: packageImageGalleries.localLife,
    sections: [
      {
        heading: "Discover everyday life in the desert",
        paragraphs: [
          "Desert Rural Life offers an opportunity to step away from busy tourist attractions and explore traditional villages of the Thar, where customs and livelihoods have grown in close connection with the desert landscape.",
          "Walk through village lanes, observe traditional Rajasthani homes and learn about everyday life. Discover local handicrafts and traditional occupations, and experience the hospitality of communities adapting to life in a dry region.",
          "Depending on arrangements, visitors may enjoy local Rajasthani food, interact with local families and learn about cultural traditions. The experience is suited to couples, families and friends seeking a more meaningful cultural visit.",
        ],
      },
      {
        heading: "Experience highlights",
        points: [
          "Visit a traditional Rajasthani village.",
          "Explore local homes and rural lifestyles, with residents' permission.",
          "Discover traditional handicrafts and occupations.",
          "Learn about local customs and cultural traditions.",
          "Take a village walk and photographs respectfully.",
          "Enjoy local food or interact with families where arrangements and permission allow.",
          "Discover the heritage and hospitality of rural Rajasthan.",
        ],
      },
      {
        heading: "Customise your visit",
        paragraphs: [
          "Every traveller has a different idea of a village experience. The visit can be tailored to interests, available time and preferences, from a short walk to a more immersive cultural journey. Select optional activities that suit your group and confirm availability with the local host.",
        ],
      },
      {
        heading: "Optional add-ons",
        points: [
          "Overnight village stay, subject to accommodation availability.",
          "Dinner in a village or dinner under the desert sky.",
          "Traditional Rajasthani lunch or breakfast with local hospitality.",
          "Local cultural activities and traditional experiences, where available.",
          "Village walk with a local guide.",
          "Handicrafts and introductions to traditional occupations.",
          "Desert Water Wisdom as an optional learning activity, if arranged.",
        ],
      },
      {
        heading: "Flexible arrangements",
        paragraphs: [
          "You can select activities you want to add and leave out options that do not match your interests. The final package and price depend on selected activities, duration and availability.",
        ],
        points: [
          "Ask whether a local host or guide will accompany the visit.",
          "Respect household privacy and ask before entering homes or taking photographs.",
          "Confirm meal, transport and overnight arrangements in advance.",
          "Cultural interaction depends on the community's consent and the arrangements confirmed for your visit.",
        ],
      },
    ],
  },
  {
    slug: "desert-water-wisdom",
    title: "Desert Water Wisdom",
    eyebrow: "Heritage & knowledge",
    summary:
      "Learn how water harvesting, reservoirs and community knowledge support life in a dry landscape.",
    image: "photo-1567157577867-05ccb1388e66",
    alt: "Historic reservoir in the Thar Desert",
    sections: [
      {
        heading: "Water knowledge in an arid landscape",
        paragraphs: [
          "Water Wisdom is listed in the Word document as an optional part of a Desert Rural Life experience. The document does not provide a complete standalone article or a named itinerary for this activity, so this page gives a careful introduction rather than claiming a particular organised tour.",
          "In the Thar Desert, scarce and variable rainfall has made careful collection, storage and use of water essential. Historic reservoirs and tanks around Jaisalmer show how communities developed shared infrastructure and local knowledge to make water available in a dry environment.",
          "Gadisar Lake is one example of a historic reservoir in Jaisalmer. Bada Bagh's story also connects a dam and water tank with the garden and cenotaph complex. These places help visitors understand the relationship between settlement, water and desert life.",
        ],
      },
      {
        heading: "What to notice",
        points: [
          "How reservoirs, tanks and water bodies are integrated with historic settlements.",
          "The gateways, ghats, temples and buildings around historic water sites.",
          "How access, storage and shared care of water shaped community life.",
          "Local knowledge about collecting and conserving water in a dry climate.",
        ],
      },
      {
        heading: "Traditional ways to collect and store water",
        paragraphs: [
          "Traditional water systems used different structures for different purposes. A kund, kundi or tanka is a covered underground storage structure used mainly to collect and store rainwater for drinking. A nadi is a pond that collects runoff, while a khadin uses an earthen bund to hold rainwater on land and support moisture retention for cultivation.",
          "These methods reflect knowledge adapted to local rainfall, land and community needs. They are not interchangeable structures, and the term used can vary by region.",
        ],
      },
      {
        heading: "A respectful learning visit",
        paragraphs: [
          "Ask a local guide or community host to explain the history of a water structure rather than treating it only as a photo stop. Any village visit or community activity should happen with local consent and must respect private property and religious spaces.",
        ],
        points: [
          "Gadisar Lake and Bada Bagh are among the Jaisalmer places that can be explored for their water-history connections.",
          "Check current access and local conditions before travelling to a site.",
          "Do not enter restricted or unsafe structures and do not leave litter.",
          "No specific water-wisdom tour, schedule or inclusions are promised unless confirmed by an operator.",
        ],
      },
    ],
    sources: [
      {
        title: "Traditional water conservation in Rajasthan — India Water Portal",
        url: "https://hindi.indiawaterportal.org/raajasathaana-maen-jala-sanrakasana-kai-paramaparaagata-vaidhaiyaan",
      },
      {
        title: "Traditional water-harvesting structures across India — India Water Portal",
        url: "https://www.indiawaterportal.org/articles/traditional-water-harvesting-structures-across-india",
      },
    ],
  },
  {
    slug: "stargazing",
    title: "Stargazing in the Thar Desert",
    eyebrow: "A night under the stars",
    summary:
      "Choose a quiet stargazing evening on its own or combine it with a safari, caravan or dinner.",
    image: "photo-1519681393784-d120267933ba",
    alt: "Night sky over a desert landscape",
    gallery: packageImageGalleries.dinnerOnDunes,
    sections: [
      {
        heading: "A different side of Jaisalmer after dark",
        paragraphs: [
          "Far from the bright lights of busy cities, the Thar Desert can offer a peaceful atmosphere for enjoying the night sky. Stargazing lets visitors admire the open sky and experience the quiet beauty of the desert after sunset.",
          "The source document presents stargazing for couples, families, photographers and travellers seeking a memorable evening. It can be combined with a desert safari or camel ride, or enjoyed as a quieter activity with dinner. Visibility depends on weather, moonlight and local conditions.",
        ],
      },
      {
        heading: "Choose your stargazing experience",
        points: [
          "Stargazing with Jeep Safari: combine a jeep outing with time to relax and observe the sky.",
          "Stargazing with Camel Safari: pair a traditional camel ride with a slower-paced evening beneath the stars.",
          "Stargazing with Desert Caravan: combine desert travel and time under the night sky; confirm package inclusions.",
          "Stargazing only: enjoy a peaceful desert evening without adding a safari.",
          "Stargazing with dinner: enjoy a meal in a desert setting alongside the evening sky.",
          "Dinner only: enquire about an evening meal without booking a safari or stargazing session.",
        ],
      },
      {
        heading: "Plan your desert night",
        paragraphs: [
          "Choose the option that matches your interests, travel plans and budget, then enquire about available arrangements before booking. Dinner, transport, camel rides and other activities depend on the selected operator and package.",
        ],
        points: [
          "Confirm the location, start and return times, transport and exact inclusions.",
          "Ask about weather contingencies and visibility expectations; cloud and moonlight can affect stargazing.",
          "Bring a light layer for cooler evenings and follow your guide's safety instructions.",
          "Respect the quiet of the desert and take all litter back with you.",
        ],
      },
    ],
  },
  {
    slug: "destination-wedding",
    title: "Destination Wedding in Jaisalmer",
    eyebrow: "Celebrate in the Golden Desert",
    summary:
      "Explore wedding venues, guest stays, Rajasthani décor, catering and desert experiences through available partners.",
    image: "photo-1599661046827-dacff0c0f09a",
    alt: "Golden sandstone heritage setting in Jaisalmer",
    gallery: packageImageGalleries.destinationWedding,
    sections: [
      {
        heading: "A royal wedding experience in Rajasthan",
        paragraphs: [
          "Jaisalmer's golden sandstone architecture, magnificent forts, heritage havelis and desert landscapes offer a distinctive setting for a wedding filled with romance, elegance and royal Rajasthani character. Imagine celebrating amid the warm colours of the desert, traditional décor, sunset views and the cultural atmosphere of the Thar.",
          "From an intimate celebration to grand, multi-day festivities, a wedding can be planned around the couple's preferred style, guest requirements and budget. Heritage, culture and natural beauty come together through traditional music, folk performances, colourful décor and local cuisine, subject to the venue and confirmed arrangements.",
        ],
      },
      {
        heading: "Create your celebration",
        paragraphs: [
          "Every couple has a different vision. Depending on the venue and selected package, arrangements may include:",
        ],
        points: [
          "Wedding venue: explore suitable heritage properties, hotels, resorts or other available venues.",
          "Guest accommodation: enquire about hotel stays for family and friends.",
          "Wedding décor: consider Rajasthani themes, floral arrangements and personalised styling.",
          "Food and catering: explore menus and catering arrangements supported by the venue.",
          "Music and cultural performances: enquire about folk music, dance and cultural entertainment.",
          "Photography and videography: plan how to capture the celebration and its setting.",
          "Guest transportation: enquire about taxis and group transport.",
          "Pre- and post-wedding experiences: consider sightseeing, cultural activities and desert outings for guests.",
        ],
      },
      {
        heading: "Plan with available partners",
        paragraphs: [
          "Desert Caravan can help couples explore destination-wedding options and enquire through available partners about hotel stays, transportation and travel arrangements for guests. Availability and inclusions depend on the selected venue, service providers and arrangements confirmed for the event.",
        ],
      },
      {
        heading: "Plan a royal look around your budget",
        paragraphs: [
          "The Word document suggests exploring available three-star hotel options and creating a five-star-style wedding atmosphere through elegant decoration and event styling. This is a planning idea, not a guarantee of a particular hotel, venue, rating or result; all options depend on availability and partner confirmation.",
          "The document notes that higher hotel categories may involve higher room rates, venue charges, taxes or other fees. Couples could instead consider a comfortable hotel and allocate more of the budget to décor, lighting, stage design, floral arrangements and other details that shape the celebration. The final experience depends on the chosen property, decoration requirements, services and confirmed budget.",
          "To explore suitable options, share preferred wedding dates, approximate guest count, budget range and the kind of celebration you have in mind. The aim is to help plan a special event that reflects your style while keeping spending in view.",
        ],
      },
      {
        heading: "Make the Golden City part of your celebration",
        paragraphs: [
          "Let the golden landscapes of Rajasthan become part of your love story. Enquire about available hotel stays, transportation and travel arrangements for you and your guests through Desert Caravan's partners. Availability, prices and inclusions must be confirmed for your dates and event.",
          "Desert Caravan — Discover the perfect setting for your wedding in the Golden City of Rajasthan.",
        ],
      },
    ],
  },
  {
    slug: "architecture",
    title: "Architecture of Jaisalmer",
    eyebrow: "The art of the Golden City",
    summary:
      "Explore golden sandstone, merchant havelis and architecture shaped by trade and desert life.",
    image: "photo-1477587458883-47145ed94245",
    alt: "Golden sandstone architecture in Jaisalmer",
    sections: [
      {
        heading: "Golden sandstone and timeless craftsmanship",
        paragraphs: [
          "Jaisalmer is a city where golden sandstone, intricate carvings, historic havelis and Rajasthani craftsmanship come together. Its architecture reflects a remarkable past shaped by the desert environment, historic trade connections, locally available materials and generations of building traditions.",
          "Under the desert sun, yellow sandstone gives buildings a warm golden appearance. Craftspeople used local stone to create detailed carvings, decorative balconies, arched entrances, ornamental windows and intricate façades.",
        ],
      },
      {
        heading: "Forts, havelis and homes",
        points: [
          "Jaisalmer Fort: golden sandstone walls, narrow lanes, temples, residences and traditional architecture in a living fort.",
          "Patwon Ki Haveli: elaborate stonework and detailed façades associated with a prosperous merchant community.",
          "Nathmal Ki Haveli: distinctive exterior carvings and decorative details that reveal local craftsmanship.",
          "Beyond landmarks, old-city streets reveal traditional homes, courtyards, balconies and details linking living heritage with the past.",
        ],
      },
      {
        heading: "Architecture adapted to desert life",
        paragraphs: [
          "Traditional architecture in the Thar was shaped not only by beauty but by the need to live comfortably in a hot, dry climate. Local materials, thick walls, shaded spaces, courtyards and carefully designed openings could help manage heat and provide shelter.",
          "Water scarcity also influenced settlement planning and building practices. Together, these features show how communities adapted their surroundings to the challenges of desert life.",
        ],
      },
      {
        heading: "Explore the details",
        paragraphs: [
          "Understanding the stories behind buildings, streets and cultural traditions makes a visit more meaningful. Whether you are interested in forts, carved havelis, traditional homes or the architectural character of Rajasthan, take time to observe the details that are easy to miss when simply passing through.",
          "Desert Caravan helps travellers discover what makes each destination special. You can enquire about hotel stays, taxi arrangements and tour packages through available partners and plan a visit that gives you time to explore Jaisalmer's architectural landmarks and the character of the Golden City.",
          "Desert Caravan — Discover the stories, craftsmanship and architectural heritage of Jaisalmer.",
        ],
      },
    ],
  },
  {
    slug: "arts-culture",
    title: "Arts & Culture of Jaisalmer",
    eyebrow: "The living heritage of Rajasthan",
    summary:
      "Discover folk music, traditional dance, colourful handicrafts, customs and desert-community heritage.",
    image: "photo-1602643163983-ed0babc39797",
    alt: "Traditional crafts and architecture in Rajasthan",
    sections: [
      {
        heading: "A living expression of desert life",
        paragraphs: [
          "Jaisalmer's cultural traditions come alive through folk music, traditional dance, colourful handicrafts, local customs and the everyday lives of desert communities. Culture here is more than history: it is an expression of creativity and a connection to the land.",
          "Soulful folk melodies, energetic performances, intricate crafts and traditional attire give travellers an opportunity to experience the cultural richness that makes Rajasthan distinctive.",
        ],
      },
      {
        heading: "Folk music and traditional dance",
        paragraphs: [
          "Folk music and dance are important parts of Rajasthan's cultural identity. Performers use music, rhythm, storytelling and movement to share stories of local life, history, romance and desert traditions.",
          "Visitors may find performances at cultural programmes, heritage properties and selected desert venues. Availability depends on location, season and arrangements.",
        ],
      },
      {
        heading: "Traditional handicrafts and artistic skills",
        paragraphs: [
          "Jaisalmer's markets offer handcrafted items, textiles, embroidered products, decorative pieces, jewellery and souvenirs that reflect Rajasthan's artistic traditions.",
          "Traditional crafts represent the skill and creativity of artisans, with techniques and designs often passed between generations. Exploring local markets is an opportunity to appreciate these details and learn about the region's artistic heritage.",
        ],
      },
      {
        heading: "Colourful clothing and local traditions",
        paragraphs: [
          "Traditional Rajasthani clothing is known for bright colours, distinctive patterns, turbans, embroidered fabrics and decorative accessories. Styles reflect regional identity, cultural traditions and the creativity of local communities.",
          "Festivals, family celebrations, local gatherings and cultural events offer further insight into customs that remain meaningful in the region.",
        ],
      },
      {
        heading: "Desert life, stories and community heritage",
        paragraphs: [
          "Jaisalmer's culture developed alongside the challenges and opportunities of desert life. Traditional knowledge, local stories, architecture, food, crafts and community practices all contribute to the region's identity.",
          "Understanding these traditions helps visitors look beyond forts and dunes and see how communities have adapted to their surroundings while preserving cultural expressions that continue to shape western Rajasthan.",
        ],
      },
      {
        heading: "Experience culture respectfully",
        paragraphs: [
          "Discovering Jaisalmer means experiencing not only its landscapes and landmarks but also the traditions, creativity and stories of its people. Folk performances, handicrafts, local markets, Rajasthani customs and cultural activities may be available depending on season, venue and local arrangements.",
          "You can enquire with Desert Caravan about hotel stays, taxi arrangements and tour packages through available partners. Depending on availability and your interests, plan a journey that combines historic attractions with opportunities to explore Rajasthan's cultural heritage.",
        ],
        points: [
          "Ask before photographing performers, artisans, residents or private homes.",
          "Support local artisans by asking about the materials and making of an item.",
          "Treat cultural performances and community visits as living traditions, not staged access to private life.",
          "Confirm timings, availability and inclusions in advance.",
        ],
      },
      {
        heading: "Discover the living culture of the Golden City",
        paragraphs: [
          "Traditional folk melodies, energetic performances, colourful handicrafts and attire offer a window into the cultural richness that makes Rajasthan distinctive. Local customs and community life continue to connect this heritage with the desert landscape.",
          "Desert Caravan — Discover the art, traditions, music and living culture of the Golden City.",
        ],
      },
    ],
  },
  {
    slug: "local-food",
    title: "Local Food in Jaisalmer",
    eyebrow: "Traditional flavours of Rajasthan",
    summary:
      "Explore regional dishes, desert ingredients, market snacks and traditional Rajasthani meals.",
    image: "photo-1602643163983-ed0babc39797",
    alt: "Traditional cuisine and market culture in Rajasthan",
    sections: [
      {
        heading: "Experience the authentic taste of Jaisalmer",
        paragraphs: [
          "A trip to Jaisalmer is not complete without exploring the traditional flavours of Rajasthan. Rajasthani thalis, spicy street snacks, local sweets and refreshing drinks offer an introduction to desert-region food culture.",
          "Influenced by climate, local ingredients and generations of culinary tradition, Jaisalmer's food is known for bold spices, preserved vegetables, hearty meals and distinctive flavours. Try traditional restaurants as well as snacks from local shops.",
        ],
      },
      {
        heading: "The food culture of Jaisalmer",
        paragraphs: [
          "Traditional food in western Rajasthan developed around ingredients that could be stored and prepared in a dry climate. Dried beans, lentils, gram flour, spices, grains and clarified butter have long played important roles in regional cooking.",
          "Many dishes are filling and flavourful, and preparations using dried desert beans and berries reflect the region's environment. Today, Jaisalmer's food scene combines traditional cooking with cafés, rooftop restaurants and options for visitors from across India and abroad.",
        ],
      },
      {
        heading: "Regional specialities",
        points: [
          "Ker sangri: a regional dish made with desert beans and berries.",
          "Gatte ki sabzi: gram-flour dumplings cooked in a spiced gravy.",
          "Rajasthani thali: sample traditional flavours and dishes together.",
          "Explore local snacks, sweets and drinks at established food shops.",
        ],
      },
      {
        heading: "Visitor tips for food lovers",
        points: [
          "Ask about spice levels before ordering, especially if you prefer mild food.",
          "If you have dietary restrictions, confirm ingredients with restaurant staff.",
          "Choose busy food establishments with good food-handling practices.",
          "Try regional specialities such as ker sangri and gatte ki sabzi instead of limiting your experience to familiar dishes.",
          "During cooler months, enjoy a relaxed meal after exploring forts, havelis and markets.",
        ],
      },
    ],
  },
];

type ExperiencePageProps = {
  params: Promise<{ slug: string }>;
};

const getExperience = (slug: string) =>
  jaisalmerExperiences.find((experience) => experience.slug === slug);

const photo = (id: string) => localPhoto(id);

export const dynamicParams = false;

export function generateStaticParams() {
  return jaisalmerExperiences.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: ExperiencePageProps): Promise<Metadata> {
  const { slug } = await params;
  const experience = getExperience(slug);

  if (!experience) {
    return { title: "Jaisalmer Experience" };
  }

  return {
    title: `${experience.title} — Jaisalmer`,
    description: experience.summary,
  };
}

function ExperienceArticle({ experience }: { experience: JaisalmerExperience }) {
  return (
    <article className="min-w-0">
      {experience.sections.map((section) => (
        <section key={section.heading} className="mt-10 first:mt-0">
          <h2 className="font-display text-2xl text-desert sm:text-3xl">
            {section.heading}
          </h2>
          {section.paragraphs?.map((paragraph) => (
            <p
              key={paragraph}
              className="mt-4 text-sm leading-7 text-desert/70"
            >
              {paragraph}
            </p>
          ))}
          {section.points && (
            <ul className="mt-4 space-y-3">
              {section.points.map((point) => (
                <li
                  key={point}
                  className="flex gap-3 text-sm leading-6 text-desert/70"
                >
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                  {point}
                </li>
              ))}
            </ul>
          )}
          {section.sources && (
            <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2 border-t border-desert/10 pt-3">
              {section.sources.map((source) => (
                <li key={source.url}>
                  <a
                    href={source.url}
                    target="_blank"
                    rel="noreferrer"
                    className="text-xs text-royal underline decoration-royal/30 underline-offset-4 hover:text-desert"
                  >
                    Source: {source.title}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </section>
      ))}
      {experience.sources && (
        <section className="mt-10 border-t border-desert/10 pt-4">
          <p className="text-xs font-semibold text-desert">Further reading</p>
          <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
            {experience.sources.map((source) => (
              <li key={source.url}>
                <a
                  href={source.url}
                  target="_blank"
                  rel="noreferrer"
                  className="text-xs text-royal underline decoration-royal/30 underline-offset-4 hover:text-desert"
                >
                  {source.title}
                </a>
              </li>
            ))}
          </ul>
        </section>
      )}
      <section className="mt-12 border-t border-desert/15 pt-7">
        <p className="eyebrow">Plan with Desert Caravan</p>
        <p className="mt-3 text-sm leading-7 text-desert/70">
          Enquire about accommodation, local transport and available tour
          partners through the contact page. Activities, schedules, prices and
          package inclusions are subject to confirmation with the selected
          provider.
        </p>
        <Link
          href="/#contact"
          className="mt-5 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[.14em] text-royal transition-colors hover:text-desert"
        >
          Enquire about this experience <ArrowUpRight size={15} />
        </Link>
      </section>
    </article>
  );
}

export default async function JaisalmerExperiencePage({
  params,
}: ExperiencePageProps) {
  const { slug } = await params;
  const experience = getExperience(slug);

  if (!experience) {
    notFound();
  }

  const index = jaisalmerExperiences.findIndex(
    (item) => item.slug === experience.slug,
  );
  const related = [
    jaisalmerExperiences[index - 1],
    jaisalmerExperiences[index + 1],
  ].filter((item) => item !== undefined);

  return (
    <main className="flex-1 bg-paper">
      <section className="relative flex min-h-[510px] items-end overflow-hidden bg-desert pt-32 text-white sm:min-h-[590px]">
        <Image
          src={photo(experience.image)}
          alt={experience.alt}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/40 to-black/10" />
        <div className="relative mx-auto w-full max-w-[1200px] px-6 pb-14 pt-20 sm:px-8 sm:pb-16">
          <Link
            href="/tours/jaisalmer#experiences"
            className="mb-7 inline-flex items-center gap-2 text-xs text-white/80 transition-colors hover:text-gold"
          >
            <ArrowLeft size={15} /> All Jaisalmer experiences
          </Link>
          <p className="mb-4 text-[10px] font-bold uppercase tracking-[.2em] text-gold">
            Jaisalmer · {experience.eyebrow}
          </p>
          <h1 className="max-w-4xl font-display text-5xl leading-[1.02] sm:text-7xl">
            {experience.title}
          </h1>
          <p className="mt-5 max-w-2xl text-sm leading-7 text-white/85 sm:text-base">
            {experience.summary}
          </p>
        </div>
      </section>

      {experience.gallery && (
        <section className="bg-cream py-12 sm:py-16">
          <div className="mx-auto max-w-[1200px] px-6 sm:px-8">
            <p className="eyebrow">Package photos</p>
            <h2 className="mt-3 font-display text-3xl text-desert sm:text-4xl">
              A closer look at {experience.title}.
            </h2>
            <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
              {experience.gallery.map((photo) => (
                <div key={photo.src} className="relative aspect-[4/3] overflow-hidden bg-desert/10">
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes="(max-width: 640px) 45vw, (max-width: 1024px) 30vw, 20vw"
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <div className="mx-auto grid w-full max-w-[1200px] gap-12 px-6 py-12 sm:px-8 sm:py-16 lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-16">
        <ExperienceArticle experience={experience} />
        <aside className="space-y-7 lg:sticky lg:top-28 lg:self-start">
          <section className="relative min-h-[320px] overflow-hidden bg-desert">
            <Image
              src={photo(experience.image)}
              alt={experience.alt}
              fill
              sizes="(max-width: 1024px) 100vw, 320px"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-5 text-white">
              <p className="text-[9px] font-bold uppercase tracking-[.18em] text-gold">
                Jaisalmer experience
              </p>
              <p className="mt-2 font-display text-2xl">
                {experience.title}
              </p>
            </div>
          </section>
          {related.length > 0 && (
            <section className="border-t border-desert/15 pt-5">
              <h2 className="font-display text-2xl text-desert">
                More experiences
              </h2>
              <div className="mt-3 divide-y divide-desert/10">
                {related.map((item) => (
                  <Link
                    key={item.slug}
                    href={`/tours/jaisalmer/experiences/${item.slug}`}
                    className="group flex items-center justify-between gap-4 py-3 text-sm text-desert/70 transition-colors hover:text-royal"
                  >
                    <span>{item.title}</span>
                    <ArrowRight
                      size={15}
                      className="shrink-0 transition-transform group-hover:translate-x-1"
                    />
                  </Link>
                ))}
              </div>
            </section>
          )}
        </aside>
      </div>
      <section className="bg-desert py-12 text-white">
        <div className="mx-auto flex max-w-[1200px] flex-col justify-between gap-5 px-6 sm:px-8 md:flex-row md:items-center">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[.18em] text-gold">
              Continue exploring
            </p>
            <h2 className="mt-2 font-display text-3xl">
              Discover more of Jaisalmer.
            </h2>
          </div>
          <Link
            href="/tours/jaisalmer#experiences"
            className="inline-flex min-h-12 items-center justify-center gap-3 border border-white/50 px-5 text-[10px] font-bold uppercase tracking-[.14em] transition hover:border-gold hover:bg-gold hover:text-desert"
          >
            Back to Jaisalmer guide <ArrowLeft size={15} />
          </Link>
        </div>
      </section>
    </main>
  );
}
