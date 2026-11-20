import { localPhoto } from "@/lib/local-images";

export type DetailSection = {
  title: string;
  body: string;
  image?: string;
  caption?: string;
  items?: string[];
};

export type DestinationDetail = {
  intro: string;
  quickFacts: string[];
  sections: DetailSection[];
  note: string;
};

export type TourDetail = {
  intro: string;
  quickFacts: string[];
  sections: DetailSection[];
  note: string;
};

const photo = (id: string) => localPhoto(id);

export const destinationDetails: Record<string, DestinationDetail> = {
  jaipur: {
    intro: "Jaipur rewards the traveller who looks beyond its famous pink facades. Inside the old city, bazaars, courtyards and places of worship share the same busy streets; beyond them, hilltop forts and quieter neighbourhoods reveal how the city has grown. Give yourself at least two full days to balance major landmarks with time to simply wander.",
    quickFacts: ["Best explored on foot in the old city, with short car transfers", "Allow 2-3 days for the city and nearby Amber", "Popular in winter; start early at major sights"],
    sections: [
      { title: "The old city and its landmarks", body: "Begin with the historic walled city, where the Hawa Mahal, City Palace and Jantar Mantar sit within a compact but lively area. Visit early for softer light and cooler streets, then leave time for the smaller details: painted doorways, flower stalls and the rhythm of the bazaars. Amber Fort lies outside the centre; plan a separate half-day and check current access arrangements before you go.", image: photo("photo-1599661046827-dacff0c0f09a"), caption: "Amber Fort is an easy half-day outing from central Jaipur." },
      { title: "Craft, colour and local food", body: "Jaipur is known for block printing, blue pottery, jewellery and textiles. A workshop visit can help you understand the time and skill behind a piece; buy directly from makers where possible and ask about materials and care. For food, try a local thali or a market snack with a trusted recommendation, and keep water and heat in mind during warmer months.", items: ["Johari Bazaar for jewellery and traditional markets", "Bapu Bazaar for textiles and everyday browsing", "Ask before photographing artisans at work"] },
      { title: "A comfortable way to plan your day", body: "Group sights by area rather than crossing the city repeatedly. Keep the hottest part of the afternoon for lunch, a museum or a rest, then return outdoors later. Old-city traffic can be dense and many lanes are best explored on foot. A local guide is useful for interpreting the architecture and navigating the heritage precinct without rushing." },
      { title: "When to visit and what to bring", body: "October through March is generally comfortable for walking, though popular dates can be busy. Summer afternoons are very hot, so plan outdoor visits early and carry sun protection. Dress respectfully at temples, wear shoes that are easy to remove when needed and keep a little cash for small purchases." },
    ],
    note: "Monument timings, ticketing and access can change. Check current information before building a tightly timed day.",
  },
  udaipur: {
    intro: "Udaipur is best understood at an unhurried pace. Lake Pichola changes colour through the day, while the lanes around the old city climb and turn between havelis, temples and small cafés. Set aside time for the water, but leave space for the quieter courtyards and hill views that make the city more than a postcard.",
    quickFacts: ["Allow 2-3 days to enjoy the city and nearby sites", "Sunset boat services are weather and season dependent", "The old city has steep, narrow lanes"],
    sections: [
      { title: "Lake Pichola and the old city", body: "A walk around the lakefront gives a sense of Udaipur's relationship with water and the Aravalli landscape. City Palace sits above the old quarter, with museums and terraces that reward a slow visit. The surrounding streets are narrow, so arrange a drop-off nearby and explore on foot rather than expecting a car to reach every doorway.", image: photo("photo-1567157577867-05ccb1388e66"), caption: "The lake is beautiful at different hours; you do not need to rush to sunset." },
      { title: "Look beyond the lake view", body: "Saheliyon-ki-Bari, Jagdish Temple and the lanes around the palace offer contrasting ways to spend a day. If you want a quieter perspective, ask locally about a short walk to a viewpoint or a visit to a craft studio. Boat operations depend on water levels, weather and current rules; confirm the day's service rather than assuming a particular route is running." },
      { title: "Food, craft and evening pace", body: "Rajasthani thalis, local sweets and lakeside cafés make easy pauses between visits. Give yourself time for miniature painting or textile work with a maker who is happy to explain their process. Evenings can be busy near the waterfront; a table reservation or an early dinner makes the experience more relaxed.", items: ["Wear shoes with grip for uneven lanes", "Keep a light layer for cooler lake evenings", "Ask before photographing worshippers or workshops"] },
      { title: "Day trips from Udaipur", body: "Ranakpur, Kumbhalgarh and the Eklingji temple complex can each be arranged as a separate outing, but they are not interchangeable quick stops. Check driving times and entry schedules, especially when combining more than one place. A driver familiar with the region helps make a long day safer and leaves room for breaks." },
    ],
    note: "Boat schedules, lake levels and temple access vary. Check same-day details locally, especially during monsoon months.",
  },
  jodhpur: {
    intro: "Jodhpur's blue lanes gather beneath Mehrangarh Fort, but the city is not only a view from the ramparts. Markets, stepwells and neighbourhood life fill the space between the fort and the old walls. A thoughtful visit pairs the major sights with a guided walk that explains how the old city works today.",
    quickFacts: ["Allow 2 full days for the fort, old city and nearby sights", "The old quarter is easiest to explore on foot", "Summer afternoons can be intensely hot"],
    sections: [
      { title: "Mehrangarh and the city below", body: "Mehrangarh Fort rises above the old city and deserves several hours for its courtyards, collections and viewpoints. Arrive early to avoid the strongest heat and check current ticket and audio-guide arrangements. From the fort, the blue-painted neighbourhoods spread below; their colour has varied reasons and should not be reduced to one simple explanation.", image: photo("photo-1477587458883-47145ed94245"), caption: "Mehrangarh looks over a living city, not a preserved set." },
      { title: "Stepwells, markets and walking routes", body: "Toorji Ka Jhalra and the lanes around the clock tower offer a closer look at the old city's public spaces and daily trade. A local walking guide can help you move through narrow streets without disrupting residents. Start early, pause for water and keep the route flexible when markets are busiest.", items: ["Clock Tower and Sardar Market for a lively market walk", "Toorji Ka Jhalra for stepwell architecture", "Wear comfortable shoes for uneven stone streets"] },
      { title: "Food and the craft quarter", body: "Jodhpur's snacks and sweets are part of the visit, from kachori to local milk-based treats. Choose busy, well-reviewed places and mention dietary needs clearly. Textile, leather and metalwork shops can be interesting to browse; ask about production and buy from makers when you can rather than treating a workshop as a photo stop." },
      { title: "Add a little time beyond the city", body: "Mandore Gardens and the villages around Jodhpur make useful additions when you have another half-day. Osian is farther away and works best as a planned excursion, particularly if you are continuing towards Jaisalmer. Avoid squeezing a long desert drive into the same day as a full fort visit." },
    ],
    note: "Fort hours, access and guided-walk routes may change. Confirm current details and carry water for exposed sections.",
  },
  jaisalmer: {
    intro: "Jaisalmer rises from the Thar in warm sandstone, with a living fort at its centre and long desert horizons beyond. The city is compact, but the heat, narrow lanes and distance to the dunes shape how a visit feels. Give the fort time, choose a responsible desert camp and plan the return journey before sunset.",
    quickFacts: ["Allow 2-3 days for the fort, havelis and desert", "Stay inside the fort only with water-conscious accommodation", "Winter days are pleasant; desert nights can be cold"],
    sections: [
      { title: "A living fort and its havelis", body: "Jaisalmer Fort is home to residents, shops and places of worship as well as visitor sites. Walk gently through its lanes, respect private doorways and use water thoughtfully: the fort's historic drainage system is vulnerable to excess wastewater. Patwon Ki Haveli and nearby merchant houses reveal intricate stone carving; check current access and photography rules before entering.", image: photo("photo-1509316785289-025f5b846b35"), caption: "The fort is a neighbourhood as well as a landmark; visit with care." },
      { title: "Markets and sandstone craft", body: "The old city is good for a slow morning of tea, textiles and carved facades. Ask makers about the origin and care of their work and avoid pressure-selling experiences. A local guide can help distinguish a working craft space from a shop arranged only for visitors, and can point out architectural features that are easy to miss on your own." },
      { title: "Choosing a desert experience", body: "Sam and Khuri are common bases for desert outings, each with different access and atmosphere. Ask a camp how it manages waste, water, vehicle noise and animal welfare. A short walk or a quiet sunset away from crowded tracks can be more memorable than a long motorised loop. Nights cool quickly, so bring a warm layer even after a hot afternoon.", items: ["Confirm transfers and return times before departure", "Ask whether meals and bedding are included", "Avoid operators that chase wildlife or crowd animals"] },
      { title: "Timing and onward travel", body: "October to March is generally the most comfortable season for exploring, with especially busy dates around festivals and holidays. Summer heat is severe and changes how long you can stay outdoors. Jaisalmer is a long drive from other major Rajasthan cities; build a full travel day into the route and do not schedule a tight connection after arrival." },
    ],
    note: "Choose water-conscious stays inside the fort and confirm desert transport, camp facilities and return times in advance.",
  },
  pushkar: {
    intro: "Pushkar is a small pilgrimage town shaped by its lake, ghats and a steady flow of visitors. It can feel lively and intimate at once: a short walk takes you from a quiet waterside moment to a busy market lane. Dress modestly around the ghats, follow local guidance and treat the lake as a sacred place rather than a backdrop.",
    quickFacts: ["One or two nights is enough outside festival season", "The ghats are active places of worship", "The Camel Fair brings major crowds and higher demand"],
    sections: [
      { title: "The lake and its ghats", body: "Pushkar Lake is surrounded by ghats used for prayer and ritual. Remove shoes where requested, keep voices low and ask before taking photographs. Visitors may be approached with offers of blessings or donations; if you wish to give, use a channel you understand and never feel pressured to participate.", image: photo("photo-1577083552431-6e5fd01aa342"), caption: "The ghats are sacred spaces; observe quietly and follow local customs." },
      { title: "Temples and town walks", body: "The Brahma Temple is among the town's best-known pilgrimage sites, and entry rules can differ from those at other temples. The bazaar streets are compact and easy to explore on foot, with textiles, crafts and cafés along the way. Go early for a quieter walk and return later when the light softens over the lake." },
      { title: "Food, markets and a slower pace", body: "Pushkar has a large range of vegetarian cafés and local eateries. Check ingredients if you have dietary restrictions and be mindful that offerings and food customs vary near religious sites. Rather than filling the day with stops, leave time to sit by the lake from an appropriate public area and notice how the town changes through the day.", items: ["Carry small notes for local purchases", "Dress modestly near temples and ghats", "Ask permission before photographing residents"] },
      { title: "Visiting during the fair", body: "The Pushkar Camel Fair combines pilgrimage, trade and a major visitor programme. Dates follow the Hindu calendar and change each year; accommodation and transport should be booked well ahead. The fair is a working gathering, so give traders and animals space and avoid treating every encounter as a performance staged for tourists." },
    ],
    note: "Festival dates and temple access vary. Confirm local guidance and keep the ghats clear for worshippers.",
  },
  bikaner: {
    intro: "Bikaner offers a quieter desert-city experience, with a formidable fort, old havelis and a food culture known across Rajasthan. It once sat on important caravan routes, and traces of that trading history still shape the old quarters. Two days gives enough time to explore the city without turning it into a brief stop between longer drives.",
    quickFacts: ["Allow 1-2 days in the city", "Junagarh Fort is a strong starting point", "Plan extra time for rural and desert excursions"],
    sections: [
      { title: "Junagarh Fort and the old city", body: "Junagarh Fort is known for its courtyards and richly decorated interiors. Check current entry and guide arrangements, then continue into the old city to see merchant havelis and carved facades. The streets are active neighbourhoods: move slowly, keep entrances clear and ask before photographing residents or private homes.", image: photo("photo-1519681393784-d120267933ba"), caption: "Bikaner's historic centre is best explored at walking pace." },
      { title: "A city shaped by trade and craft", body: "Bikaner's position on historic routes helped create a distinctive mix of architecture, commerce and food traditions. Look for local makers and shops that can explain where a product comes from. The city's snack culture is famous; try a small tasting from a busy, reputable shop and ask about ingredients if you have allergies." },
      { title: "Desert life beyond the centre", body: "Rural visits and wildlife areas around Bikaner need more planning than a short city excursion. Agree on transport, permissions and return times before leaving town, and choose an operator that explains how local hosts benefit. Do not approach wildlife or livestock for photographs; observe from a respectful distance.", items: ["Set aside a half-day for nearby excursions", "Carry sun protection and water", "Check road conditions and return time with your driver"] },
      { title: "Make Bikaner part of a longer route", body: "Bikaner can connect Jaipur, Jodhpur and the western desert, but drive times make it worth planning as a stop rather than a detour squeezed between two cities. If visiting in summer, keep outdoor sightseeing to the early morning and evening. Festival weeks bring extra demand, so confirm accommodation and transport in advance." },
    ],
    note: "Confirm current opening hours and excursion arrangements before travelling outside the city.",
  },
  "mount-abu": {
    intro: "Mount Abu is a cool, green contrast to Rajasthan's desert cities. Set in the Aravalli hills, it combines forest walks, viewpoints and revered marble temples with a small hill-station atmosphere. The town gets busy at weekends and holidays, so a weekday stay and early starts can make the hills feel more spacious.",
    quickFacts: ["Allow 2 days for town, temples and viewpoints", "Dilwara temple rules are specific; check before visiting", "Hill roads can be slow, especially in peak season"],
    sections: [
      { title: "Dilwara temples and sacred spaces", body: "The Dilwara Jain temples are celebrated for their marble craftsmanship and are among the region's most significant sacred sites. Visitor access, photography, bags and clothing are governed by specific rules that can change; verify current guidance before you travel. Inside, move quietly and remember that worshippers share the space with visitors.", image: photo("photo-1602643163983-ed0babc39797"), caption: "Follow current temple rules and allow time for a quiet visit." },
      { title: "Nakki Lake and the hill town", body: "Nakki Lake sits close to the town centre and is an easy place to pause between walks. Sunset Point and nearby viewpoints can become crowded at popular times; arrive early and follow marked paths. The hills are cooler than the plains, but evenings can still feel chilly outside the warmer months.", items: ["Wear layers for early mornings and evenings", "Use marked viewpoints and walking trails", "Keep a little buffer for weekend traffic"] },
      { title: "Walks in the Aravallis", body: "Short walks reveal the area's rocky ridgelines, wooded slopes and changing birdlife. Choose a marked trail suited to your fitness and ask locally about weather or access restrictions. Carry water, leave no litter and avoid feeding monkeys or other wildlife. A local naturalist can add context without disturbing the landscape." },
      { title: "Getting there and staying comfortably", body: "Mount Abu is reached by road from Abu Road rail station and from cities across Rajasthan and Gujarat. The final hill drive is winding, so allow time and avoid planning a tight connection. Accommodation fills around weekends and holidays; book early if your dates are fixed, and check how far your stay is from the places you want to visit." },
    ],
    note: "Temple access and hill conditions can change. Check local guidance, especially after heavy rain.",
  },
  ranthambore: {
    intro: "Ranthambore is a wildlife destination first: a broad forest landscape where tiger sightings are possible but never guaranteed. The reserve's lakes, dry woodland and old fort create a compelling setting even on a quiet drive. Stay at least two nights if a safari is central to your trip, giving yourself more than one opportunity to experience the park.",
    quickFacts: ["Book official safari permits early", "Safari zones and timings are assigned", "Plan 2-3 nights if wildlife viewing is a priority"],
    sections: [
      { title: "The reserve and its landscape", body: "Ranthambore's dry forest, rocky outcrops and lakes support a range of wildlife, from birds and reptiles to large mammals. The fort within the reserve adds a striking historical layer, but park rules and access areas take priority. Follow your naturalist's instructions and do not leave the vehicle unless the route explicitly permits it.", image: photo("photo-1561731216-c3a4d99437d5"), caption: "The forest is worth noticing even when larger animals remain out of view." },
      { title: "Permits and safari planning", body: "Entry is limited and linked to specific safari slots and zones. Reserve through official channels or a trusted operator, verify the names and identification on permits and confirm the reporting point. Zone preference cannot guarantee a sighting; wildlife moves freely, and every drive is different.", items: ["Book permits before finalising a short stay", "Keep the permit and ID details consistent", "Arrive at the designated reporting point early"] },
      { title: "What a safari feels like", body: "Morning drives can be cool, while dust and sun build later in the day. Wear comfortable neutral layers and bring a light scarf or mask if dust bothers you. A good naturalist explains tracks, calls and habitat instead of promising a particular animal. Keep conversation low and never ask a driver to chase or crowd wildlife." },
      { title: "Stay near the park with care", body: "Sawai Madhopur is the usual base for park visits. Choose accommodation that explains its local practices and transport arrangements, and allow rest between early starts. If you have extra time, learn about the region beyond the safari rather than adding another rushed transfer. The park's seasonal calendar affects opening dates, so verify the current schedule before booking.", image: photo("photo-1500530855697-b586d89ba3ee"), caption: "Stay close enough for early reporting and leave room to rest between drives." },
    ],
    note: "Wildlife sightings are never guaranteed. Check current park access, season dates and permit rules before booking.",
  },
};

export const tourDetails: Record<string, TourDetail> = {
  "jaisalmer-desert-experience": {
    intro: "Spend four days between Jaisalmer's golden sandstone streets and the open Thar. This single private route brings together the landmarks and desert experiences highlighted by Dangri Desert Camp, with room to choose a quieter camel ride or a livelier dune adventure.",
    quickFacts: ["4 days / 3 nights", "Jaisalmer · Sam Sand Dunes · Khuri", "Camel and jeep safaris, camp evening and stargazing", "From ₹26,400 per person"],
    sections: [
      { title: "Day 1 · The living fort and old city", body: "Start in Jaisalmer Fort, a living neighbourhood of sandstone lanes, temples, homes and small shops. Continue to the old city's havelis, including Patwon Ki Haveli, Nathmal Ki Haveli and Salim Singh Ki Haveli. Leave time to browse the bazaars for textiles, leatherwork and local crafts, and follow residents' guidance around homes and places of worship.", image: photo("photo-1477587458883-47145ed94245"), caption: "Jaisalmer's fort is a lived-in quarter as well as the city's landmark." },
      { title: "Day 2 · Lakes, gardens and sandstone detail", body: "Visit Gadisar Lake for a change of pace, then choose a relaxed outing to Bada Bagh or the abandoned village of Kuldhara. The city's Jain temples and carved sandstone viewpoints can be included according to opening times and your interests. Keep the middle of the day free for lunch and a rest, especially in warmer months.", items: ["Gadisar Lake and its historic ghats", "Bada Bagh cenotaphs and sunset views", "Kuldhara village as an optional half-day visit", "Jain temples and local viewpoints, subject to access"] },
      { title: "Day 3 · Sam dunes and a desert evening", body: "Travel out to the dunes near Sam for a desert experience. Choose a camel safari for a slower ride into the landscape, or a jeep safari with dune bashing for a faster-paced outing. Camp activities can also include quad bikes, parasailing or paramotoring where available and safe to operate. Confirm the day's conditions, operator credentials and inclusions before setting out.", image: photo("photo-1509316785289-025f5b846b35"), caption: "Camel rides and motorised dune activities offer very different ways to experience the desert." },
      { title: "Day 4 · Khuri, culture and the night sky", body: "If a quieter landscape suits you, spend time around Khuri or choose a less crowded stretch of dunes with your local host. Return for a camp dinner, Rajasthani folk music and dance, and stargazing beneath the open sky. Cultural evenings and dinner-on-the-dunes arrangements depend on the camp programme and weather, so confirm the details when booking.", items: ["Camel ride or guided walk at a gentle pace", "Rajasthani cultural evening and campfire", "Dinner under the desert sky", "Stargazing after dark, weather permitting", "Well-water experience where offered, with responsible use"] },
      { title: "Choose your own desert pace", body: "The route can be adjusted around heat, mobility, family needs and the experience you prefer. Ask in advance about transfers, camp facilities, meals, activity safety equipment and animal-welfare practices. High-speed activities are optional; a short walk at sunset and a quiet evening are just as much a part of the Thar." },
    ],
    note: "Activity schedules, dune access, timings and seasonal conditions can change. Confirm camp facilities, transport, safety equipment and water use for your dates.",
  },
  "royal-rajasthan": {
    intro: "An eight-day introduction to Rajasthan's distinct city moods: Jaipur's rose-coloured avenues, Jodhpur's blue lanes and Udaipur's lakefront. The route balances guided visits with free time, and can be adjusted around your arrival city, pace and interests.",
    quickFacts: ["8 days / 7 nights", "Jaipur · Jodhpur · Udaipur", "Private vehicle and local guide options", "From ₹38,900 per person"],
    sections: [
      { title: "Days 1-2 · Jaipur", body: "Arrive in Jaipur and settle in before beginning with the old city. A guided walk can introduce the Hawa Mahal, City Palace and Jantar Mantar, while a separate half-day is reserved for Amber Fort. Keep the first evening open for a relaxed meal or a local craft visit rather than stacking another long excursion onto arrival day.", image: photo("photo-1599661046827-dacff0c0f09a"), caption: "Start with Jaipur's old city and give Amber Fort its own half-day." },
      { title: "Days 3-5 · Jodhpur", body: "Travel west with a planned stop and breaks along the way. In Jodhpur, spend a full day at Mehrangarh Fort and the old city, then leave another morning for the stepwell, market lanes or a nearby village experience. The route is flexible: guests who prefer a slower pace can add a night and shorten time elsewhere." },
      { title: "Days 6-8 · Udaipur", body: "Continue south to Udaipur for City Palace, the lakeside quarter and time on the water if services are operating. An optional excursion to Eklingji or a craft workshop can be added according to interest. The final day is kept light around your departure connection; we will adjust the last night to suit the flight or train you choose.", items: ["Private intercity transfers between the three cities", "Guided monument visits available on request", "Hotel category and meal plan selected to suit your budget"] },
      { title: "Shape the journey around you", body: "This route works well for first-time visitors who want a broad introduction without crossing the entire state. Tell us whether architecture, food, photography, shopping or slower evenings matter most. We can change the direction, add a rest day or arrange a different hotel style after confirming dates and availability." },
    ],
    note: "The itinerary is a starting point. Monument access, hotel availability and drive times are confirmed against your dates.",
  },
  "thar-desert-escape": {
    intro: "A five-day route into the western desert, pairing Jaisalmer's sandstone heritage with time outside the city. The aim is not to rush from one photo stop to another: spend time in the fort, choose a camp that respects the landscape and leave space for the quiet after sunset.",
    quickFacts: ["5 days / 4 nights", "Jaisalmer · Sam Dunes", "Desert camp night can be tailored", "From ₹26,400 per person"],
    sections: [
      { title: "Days 1-2 · Arrive and explore Jaisalmer", body: "Arrive in Jaisalmer and take time to settle in before exploring the living fort and its lanes. The next day can include a guided fort walk and the carved merchant havelis, with the hottest hours reserved for lunch or rest. A later departure towards the dunes avoids trying to combine a full city day with a long desert transfer.", image: photo("photo-1509316785289-025f5b846b35"), caption: "Explore the fort before travelling out to the desert." },
      { title: "Days 3-4 · The desert at a gentler pace", body: "Travel to your chosen desert base and confirm exactly what the camp stay includes: transport, meals, bedding and any activities. A short walk at dusk or dawn offers a quieter way to experience the dunes than a crowded vehicle loop. Keep warm layers for the night and ask operators about water use, waste management and animal welfare before booking." },
      { title: "Day 5 · Return and depart", body: "Return to Jaisalmer with enough time for your train or onward transfer. Desert departure times can shift with weather and camp arrangements, so avoid a tight same-day connection. If the schedule allows, add a final relaxed meal in town rather than leaving the return to the last minute.", items: ["Confirm camp pickup and return time", "Carry sun protection and a warm evening layer", "Choose a low-impact desert operator"] },
      { title: "Stay flexible in the Thar", body: "Conditions, access and available camp experiences change seasonally. This route can be adjusted for travellers who prefer a simple overnight stay, a longer walk or more time in town. We will agree on the accommodation standard and included activities before confirming the final price." },
    ],
    note: "Desert facilities and access vary. Confirm camp inclusions, transport and seasonal conditions before booking.",
  },
  "tiger-trail": {
    intro: "This six-day journey pairs Jaipur's architecture with time in Ranthambore's forest landscape. Two safari opportunities give the park more than a single hurried morning, while the schedule keeps wildlife viewing grounded in patience rather than promises.",
    quickFacts: ["6 days / 5 nights", "Jaipur · Ranthambore", "Safari permits subject to availability", "From ₹42,700 per person"],
    sections: [
      { title: "Days 1-2 · Jaipur, at an easy pace", body: "Arrive in Jaipur and keep the first day light. The following day can combine a guided old-city visit with Amber Fort, leaving time for a break during the warmest hours. Adjust the order to suit your arrival and avoid an early start immediately after an overnight flight.", image: photo("photo-1599661046827-dacff0c0f09a"), caption: "A gentle start leaves you rested for early safari departures." },
      { title: "Days 3-5 · Ranthambore and the forest", body: "Transfer to Sawai Madhopur and settle in before your first scheduled drive. A second safari on a different slot adds another chance to notice the landscape, birds and signs of wildlife, though no sighting can be guaranteed. Between drives, rest and speak with your naturalist about the habitat rather than trying to fill every hour with activities.", image: photo("photo-1561731216-c3a4d99437d5"), caption: "A patient safari values the full forest, not only a tiger sighting." },
      { title: "Day 6 · Return transfer", body: "Leave enough time for the road journey back towards Jaipur or your onward connection. Safari timings and park access depend on current rules and season dates, so the exact order of visits is confirmed once permits are secured.", items: ["Official safari permits arranged subject to availability", "Naturalist-led drives follow park rules", "Carry warm layers for cool early departures"] },
      { title: "Wildlife-first expectations", body: "This route suits guests who enjoy quiet observation and understand that animals move on their own terms. We do not promise sightings or encourage chasing, crowding or baiting. Share any mobility, dietary or photography needs when enquiring so that we can recommend suitable accommodation and practical transfer arrangements." },
    ],
    note: "Safari slots and park opening dates change by season. Permits are confirmed before finalising the wildlife portion.",
  },
  "palaces-for-two": {
    intro: "A seven-day private escape designed around Udaipur's lakes and the quieter countryside of the Aravallis. There is time for palace architecture and a boat ride, but the itinerary leaves evenings open and can be tailored for a special occasion without feeling over-programmed.",
    quickFacts: ["7 days / 6 nights", "Udaipur · Kumbhalgarh", "Private transfers and optional experiences", "From ₹56,900 per person"],
    sections: [
      { title: "Days 1-3 · Udaipur by the lake", body: "Arrive in Udaipur and settle into a stay suited to your preferred pace. Explore City Palace and the old quarter with a local guide, then keep one afternoon open for a boat service if conditions allow. A slower morning or a private meal can be arranged for an anniversary or celebration, subject to venue availability.", image: photo("photo-1567157577867-05ccb1388e66"), caption: "Udaipur is at its best when the schedule leaves room to linger." },
      { title: "Days 4-5 · Countryside and Kumbhalgarh", body: "Travel into the Aravalli landscape for a change of pace. Kumbhalgarh Fort is an optional highlight, with a substantial site that deserves time rather than a rushed photo stop. Accommodation in the region is more limited than in Udaipur, so the stay style and transfer plan should be agreed early." },
      { title: "Days 6-7 · Return and depart", body: "Return to Udaipur for a final relaxed evening and a departure arranged around your flight or train. If you prefer less driving, we can keep the entire stay in Udaipur and add a local excursion instead. The route is private, so the balance between sightseeing and downtime is yours to set.", items: ["Private route with time for unplanned stops", "Optional boat experience subject to service", "Accommodation can be selected by style and budget"] },
      { title: "Thoughtful details for a special trip", body: "Tell us what you are celebrating and what kind of experience feels personal: a quiet lake view, a heritage stay, a guided architecture walk or a table reserved for dinner. We will confirm what can be arranged and its cost in advance rather than relying on last-minute availability." },
    ],
    note: "Boat services, heritage stays and celebration arrangements depend on dates and availability.",
  },
  "blue-city-stories": {
    intro: "Four days around Jodhpur and Osian offer a closer look at the blue city's fort, old neighbourhoods and desert-edge life. The route is compact enough to avoid constant packing, with one excursion beyond town and time to return to the same base if preferred.",
    quickFacts: ["4 days / 3 nights", "Jodhpur · Osian", "Heritage walk and village visit options", "From ₹19,800 per person"],
    sections: [
      { title: "Days 1-2 · The old city and Mehrangarh", body: "Arrive in Jodhpur and leave room to settle in. The next day centres on Mehrangarh Fort, followed by a guided walk through the old quarter, stepwell and market lanes. Start early and pause during the heat; the narrow streets are more rewarding on foot than from a car window.", image: photo("photo-1477587458883-47145ed94245"), caption: "Explore Jodhpur's old quarter on foot with a local guide." },
      { title: "Day 3 · Osian and the desert edge", body: "Travel to Osian for its historic temples and desert-edge setting. The excursion takes time on the road, so keep the day focused rather than adding several distant stops. Temple visits follow local customs; check access and photography rules and dress respectfully.", items: ["Allow time for the drive each way", "Carry water and sun protection", "Ask before photographing worshippers"] },
      { title: "Day 4 · A final city morning", body: "Enjoy a relaxed breakfast and a final short walk or craft visit before departure. If your train or flight is later in the day, we can arrange a market stop or a transfer at a time that keeps the schedule comfortable." },
      { title: "A personal route through the blue city", body: "This journey works for travellers who want history and neighbourhood detail without adding a long multi-city circuit. Optional guide services, accommodation and the Osian visit are adjusted to your interests. Share your preferred pace and any accessibility needs before we confirm the plan." },
    ],
    note: "Osian is a road excursion from Jodhpur; temple access and local conditions are confirmed for your date.",
  },
  "pushkar-soul": {
    intro: "A three-day journey that pairs Ajmer with Pushkar's sacred lake and market lanes. The schedule is intentionally gentle, leaving time to understand the town's pilgrimage traditions and to walk rather than hurry between stops.",
    quickFacts: ["3 days / 2 nights", "Ajmer · Pushkar", "Best outside peak fair dates for a quieter stay", "From ₹14,600 per person"],
    sections: [
      { title: "Day 1 · Arrive via Ajmer", body: "Meet your driver and travel to Ajmer, where a visit can be arranged around your interests and local opening conditions. Continue to Pushkar and settle in before an evening walk near the lake. If you prefer a more devotional visit, the order can be adjusted to suit prayer timings and access rules.", image: photo("photo-1577083552431-6e5fd01aa342"), caption: "Keep the first evening light and follow local guidance at the lake." },
      { title: "Day 2 · Pushkar on foot", body: "Explore the ghats, bazaar and selected temples with a local guide who can explain the town's customs. Keep footwear and photography rules in mind, and leave gaps in the day for rest or a café stop. The lake is a sacred space; observe quietly and avoid blocking routes used by worshippers.", items: ["Modest dress for temples and ghats", "Ask permission before taking photographs", "Keep donations voluntary and clear"] },
      { title: "Day 3 · A slow departure", body: "Enjoy breakfast and a final market walk before your onward transfer. Departures during fair dates need more buffer because the town and approach roads become busy. We can add a night or adjust the start city when your dates or rail connections require it." },
      { title: "A respectful visit", body: "Pushkar's traditions are not a performance arranged for visitors. This itinerary is suited to guests who want to learn, listen and follow local guidance. Accommodation and guides are chosen around your preferred comfort level and confirmed against availability." },
    ],
    note: "Temple rules and fair schedules vary. We confirm local dates and access before finalising the route.",
  },
  "desert-under-stars": {
    intro: "Three days across Bikaner and Khimsar bring together desert heritage, a quiet overnight stay and long open horizons. The route is deliberately short, so it can sit inside a wider Rajasthan itinerary without adding too many rushed transfers.",
    quickFacts: ["3 days / 2 nights", "Bikaner · Khimsar", "Desert stay and transfer details confirmed in advance", "From ₹22,800 per person"],
    sections: [
      { title: "Day 1 · Bikaner's desert heritage", body: "Arrive in Bikaner and explore Junagarh Fort or the old city according to your arrival time. The city has a distinct food and trading history; a local guide can connect the architecture to the routes that once crossed the region. Leave the evening open rather than adding a late excursion.", image: photo("photo-1519681393784-d120267933ba"), caption: "Bikaner makes a welcoming first stop before the quieter desert night." },
      { title: "Day 2 · Travel to Khimsar", body: "Continue towards Khimsar with a planned rest stop and time to check into your accommodation before sunset. Ask what the desert stay includes and how local excursions are operated. Evenings in the open landscape can be cool, so bring a warm layer and avoid expecting resort-style facilities in every remote property.", items: ["Confirm meal and transfer inclusions", "Carry a warm layer after sunset", "Choose activities that respect local wildlife"] },
      { title: "Day 3 · Return or continue onward", body: "Enjoy the quieter morning before returning to Bikaner or continuing along your wider route. Rural road times can vary; avoid a tight same-day flight or train connection unless the transfer has been checked carefully. A private itinerary can add time for a village visit when arranged with a local host." },
      { title: "The right kind of desert stay", body: "This short route is about landscape and quiet rather than a packed list of activities. Tell us whether you prefer a simple heritage stay or a more comfortable retreat, and we will confirm facilities, access and cost before booking. Experiences are dependent on season and local availability." },
    ],
    note: "Remote stays vary in facilities and access. Confirm the property, transport, meals and activities before travel.",
  },
  "lake-and-fort": {
    intro: "This five-day route combines Udaipur's lakeside atmosphere with the scale and history of Chittorgarh Fort. It suits travellers who want a little more than a city break but prefer to keep the number of hotel changes low.",
    quickFacts: ["5 days / 4 nights", "Udaipur · Chittorgarh", "Private transfers and optional local guides", "From ₹34,800 per person"],
    sections: [
      { title: "Days 1-2 · Udaipur and the lake", body: "Arrive in Udaipur and begin with time to settle in. Explore City Palace and the surrounding old quarter on a guided visit, then reserve an afternoon for the lake if boat services are operating. The second day can be as active or relaxed as you prefer, with space for a craft visit or simply a slower morning.", image: photo("photo-1567157577867-05ccb1388e66"), caption: "A flexible first half keeps the lake city from feeling rushed." },
      { title: "Day 3 · Chittorgarh Fort", body: "Travel to Chittorgarh for a substantial visit to the hilltop fort complex. Its scale means a local guide and suitable transport make a real difference; agree on which areas matter most and allow for heat and walking distances. Overnight arrangements can be set in Chittorgarh or adjusted to reduce hotel changes.", image: photo("photo-1602643163983-ed0babc39797"), caption: "Chittorgarh is extensive; plan a focused visit with enough time on site." },
      { title: "Days 4-5 · Return and depart", body: "Return to Udaipur for a final evening or connect onwards according to your travel plans. Keep departure day light and confirm drive time against your flight or train. If you would rather avoid returning to the same city, we can discuss an open-jaw route and alternative departure point.", items: ["Fort guide available on request", "Private transfer between Udaipur and Chittorgarh", "Optional lake experience subject to current service"] },
      { title: "A balanced heritage break", body: "The route gives two very different kinds of heritage site their own space: a living lake city and a vast historic fort. Accommodation, guide services and the pace of each day are confirmed around your dates. Tell us whether walking distance, photography time or a quieter hotel matters most when you enquire." },
    ],
    note: "Fort access, boat services and transfer times are confirmed locally against your travel dates.",
  },
};