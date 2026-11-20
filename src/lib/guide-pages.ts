import { localPhoto } from "@/lib/local-images";

export type GuidePage = {
  slug: string;
  title: string;
  eyebrow: string;
  description: string;
  image: string;
  intro: string;
  quickFacts: string[];
  sections: { title: string; body: string; image?: string; caption?: string; items?: string[] }[];
  note: string;
};

const photo = (id: string) => localPhoto(id);

export const guidePages: GuidePage[] = [
  {
    slug: "car-rental-in-rajasthan",
    title: "Car On Rent In Rajasthan",
    eyebrow: "Travel at your own pace",
    description: "Connect Rajasthan's forts, desert towns and lake cities with a private car and a local driver who knows the roads between them.",
    image: photo("photo-1477587458883-47145ed94245"),
    intro: "A road journey is one of the best ways to understand Rajasthan's scale. Leave the city walls behind and the scenery shifts from farmland and old stepwells to the open Thar, with small towns and roadside tea stalls along the way. A car with a local driver gives you room to pause, adjust the day and travel between places without managing several separate transfers.",
    quickFacts: ["Private sedan, SUV and larger vehicles", "City transfers and multi-day routes", "Best arranged before peak-season travel"],
    sections: [
      { title: "Choose a vehicle for the whole journey", body: "A sedan is often a comfortable fit for one or two travellers with light luggage. Families and small groups may prefer an SUV for extra space, while a tempo traveller can make sense for a larger party travelling together. Share passenger numbers, luggage size, child-seat needs and accessibility requirements before confirming the vehicle. The right choice is the one that makes several hours on the road feel relaxed, not crowded.", items: ["Match seating to your group size", "Allow space for everyone's luggage", "Share child-seat and accessibility needs in advance"] },
      { title: "Build a route that leaves room to stop", body: "Jaipur, Jodhpur, Jaisalmer and Udaipur make a classic circuit, but trying to cover every city in a few days can turn the trip into a string of check-ins. A more comfortable plan gives each place time on foot and keeps long drives from taking over the day. Your driver can help with practical stops, while sightseeing and monument guides can be arranged separately when needed.\n\nFor a first visit, consider entering through Jaipur and leaving from Udaipur, or reverse the direction to suit your flights. This avoids repeating the same road simply to return to your arrival city.", items: ["Jaipur to Jodhpur: allow most of a day, with breaks", "Jodhpur to Jaisalmer: plan for a long westbound drive", "Udaipur to Jaipur: start early and keep the evening light"] },
      { title: "What a quoted rate should explain", body: "Before you book, ask for the inclusions in writing. A clear quote should explain the vehicle category, daily distance or duty hours, fuel, tolls, parking, driver allowance, applicable taxes and any overnight charges. Check how waiting time and itinerary changes are handled, and whether transfers outside the agreed route are charged separately. These details make it easier to compare offers on the same basis.", image: photo("photo-1464822759023-fed622ff2c3b"), caption: "Confirm route, inclusions and overnight stops before travel day." },
      { title: "A simple booking checklist", body: "Send your arrival and departure points, hotel locations, preferred stops and approximate luggage count before the vehicle is assigned. Keep the driver's contact details and pickup time together with your travel documents. On the day, allow time for traffic leaving larger cities and keep water and any regular medication close at hand rather than packed in the boot.", items: ["Confirm pickup name, time and meeting point", "Share flight or train details for arrival transfers", "Agree on meal breaks and any sightseeing detours", "Keep emergency contacts and hotel details accessible"] },
      { title: "Travel comfortably and responsibly", body: "For old-city lanes and protected monuments, use designated parking and continue on foot where local access is restricted. Take breaks on long drives, wear a seat belt in every seat and avoid asking drivers to exceed safe hours. During the monsoon, leave a little flexibility in the schedule; rural roads and journey times can change with weather." },
    ],
    note: "For a tailored quote, include your dates, route, group size and luggage needs. Vehicle availability and journey times vary by season and location.",
  },
  {
    slug: "how-to-reach-rajasthan",
    title: "How to Reach Rajasthan",
    eyebrow: "Plan your arrival",
    description: "Rajasthan is connected to India's major cities by air, rail and road. Choose an entry city around your itinerary to keep transfers simple.",
    image: photo("photo-1599661046827-dacff0c0f09a"),
    intro: "Rajasthan is a large state, so the most useful arrival point depends on where you want to spend your time. Jaipur is a practical gateway for a first visit, while Udaipur and Jodhpur can shorten the journey for routes focused on the south or west. Compare the whole trip, including the onward transfer from the station or airport, before choosing the cheapest ticket.",
    quickFacts: ["Jaipur is the main gateway for many first visits", "Rail links connect major cities across the state", "Allow time for long intercity transfers"],
    sections: [
      { title: "Arriving by air", body: "Jaipur International Airport is a convenient starting point for Jaipur, Ajmer and the eastern side of the state. Udaipur's Maharana Pratap Airport and Jodhpur Airport can work well when the itinerary begins in the south or west. Direct routes and flight frequencies vary, so check current schedules before settling hotel dates.\n\nWhen comparing flights, include the airport transfer and likely arrival time. A late landing may make an overnight near the airport or a short city transfer more comfortable than beginning a long drive immediately.", image: photo("photo-1436491865332-7a61a109cc05"), caption: "Choose an airport that follows your route rather than crossing the state twice." },
      { title: "Arriving by train", body: "Rail is a useful way to reach Jaipur, Ajmer, Jodhpur, Bikaner, Udaipur and other regional centres. The station can be busy at peak times; arrange a pickup and confirm the exit gate or meeting point in advance. For overnight trains, keep essentials close and build a little flexibility into connecting plans.\n\nPopular routes and festival-period trains can fill early. Use the official booking system for live availability and check the station name carefully when a city has more than one rail stop.", items: ["Reserve long-distance and overnight services early", "Confirm the exact station and arrival time", "Allow a buffer before any onward connection"] },
      { title: "Arriving by road", body: "Highways link Rajasthan with Delhi, Gujarat, Uttar Pradesh, Madhya Pradesh and neighbouring states. State and private buses serve many routes, while a pre-arranged car is more flexible for hotel drop-offs, family travel or stops along the way. Journey times depend on traffic, road conditions and rest breaks; avoid planning a tight evening commitment after a long drive.", image: photo("photo-1464822759023-fed622ff2c3b"), caption: "Long road transfers are easier with planned rest stops and a realistic arrival time." },
      { title: "Pick an entry city around your itinerary", body: "For a first Rajasthan circuit, Jaipur is often a straightforward start because it has frequent connections and sits on a natural route towards Ajmer, Jodhpur and Udaipur. If your priority is the Thar, compare flying into Jodhpur with arriving in Jaipur and travelling west. For a lake-and-hill itinerary, Udaipur can save backtracking. Open-jaw tickets, arriving in one city and departing from another, can make a multi-city trip more efficient." },
      { title: "Arrival-day essentials", body: "Keep your first day light, especially after an international flight or overnight train. Save hotel details offline, carry the address in a format your driver can use and check local transfer options before arrival. If you are connecting onward, make sure the ticket allows enough time for delays, luggage collection and changing stations or terminals." },
    ],
    note: "Schedules and routes change. Verify flights, trains, station details and airport transfers with the operator shortly before travel.",
  },
  {
    slug: "tribes-of-rajasthan",
    title: "Tribes of Rajasthan",
    eyebrow: "Living traditions",
    description: "Rajasthan's communities carry distinct languages, crafts, music and relationships with the land. Meet them with curiosity and respect.",
    image: photo("photo-1577083552431-6e5fd01aa342"),
    intro: "Rajasthan's cultural life is shaped by many communities, each with its own histories, languages, livelihoods and creative traditions. Bhil, Meena, Garasia and Sahariya people are among the state's Adivasi communities. Their experiences are not a single story, and traditions differ between regions and from one family to another. The most meaningful encounters begin with listening rather than expecting a performance.",
    quickFacts: ["Community traditions vary by region", "Choose locally led experiences", "Ask permission before photographing people"],
    sections: [
      { title: "Different regions, distinct histories", body: "Bhil communities live across a wide region that includes southern Rajasthan; Meena communities have deep roots in eastern Rajasthan; Garasia communities are associated with parts of the southern Aravalli belt; and Sahariya communities have historic ties to the state's southeastern districts. These broad regional associations are only a starting point, not a description of every person's identity or life today.\n\nMigration, education, work and contemporary cultural life are part of these stories too. A responsible guide will make room for that complexity instead of presenting people as unchanged figures from the past.", image: photo("photo-1511632765486-a01980e01a18"), caption: "Cultural visits should be led by the people who choose to welcome guests." },
      { title: "Craft, music and knowledge", body: "Textile work, embroidery, painting, instruments, oral histories and seasonal gatherings carry knowledge shared across generations. The materials and styles can be specific to a place and a maker. When you buy directly from an artisan or cooperative, ask about the process and allow the maker to explain what they want visitors to know.\n\nNot every tradition is intended for display. Some songs, rituals and spaces belong to particular occasions or communities; a respectful visit accepts when something is private.", items: ["Buy from named makers or community-led cooperatives", "Ask about the time and skill behind a piece", "Do not bargain aggressively over handmade work"] },
      { title: "How to arrange a respectful visit", body: "Look for an experience organised with a local host or community partner, with clear consent and fair payment. Ask what the visit includes, who will guide it and whether photography is welcome. Follow the host's direction around homes, places of worship and ceremonies; if a moment is not open to visitors, do not press for access.", image: photo("photo-1529156069898-49953e39b3ac"), caption: "A small group and a locally led visit create space for a real exchange." },
      { title: "Photography, dress and conversation", body: "Always ask before photographing a person, their home, children, artwork or a ceremony. A smile or a camera-ready pose is not a substitute for permission. Dress modestly in villages and religious settings, keep your voice low and avoid questions that reduce a person to a stereotype. If someone declines a photograph or conversation, thank them and move on." },
      { title: "Travel that supports local livelihoods", body: "Choose guides, workshops and stays that explain how visitor spending reaches local people. Pay agreed prices, follow cancellation terms and avoid experiences involving staged distress or captive wildlife. Thoughtful travel is not about collecting access; it is about meeting people on terms they set and leaving their community with its dignity intact." },
    ],
    note: "Arrange visits through trusted local hosts. Consent, privacy and fair compensation come before photographs or an itinerary.",
  },
  {
    slug: "temples-of-rajasthan",
    title: "Temples of Rajasthan",
    eyebrow: "Sacred architecture",
    description: "From intricately carved marble to living neighbourhood shrines, Rajasthan's temples invite a slower look at faith, craft and place.",
    image: photo("photo-1602643163983-ed0babc39797"),
    intro: "Temples in Rajasthan are places of worship first and architectural landmarks second. A visit can reveal centuries of stone carving, living ritual and the way faith is woven into daily city life. Plan enough time to understand the setting, check current visitor rules and remember that access can change around ceremonies and religious dates.",
    quickFacts: ["Modest dress is appreciated at sacred sites", "Photography rules differ from temple to temple", "Remove footwear wherever requested"],
    sections: [
      { title: "Dilwara: detail in marble", body: "Near Mount Abu, the Dilwara Jain temples are admired for the precision of their marble columns, ceilings and sculpted details. Take time to notice how the decoration changes from one surface to the next, and follow the site's current instructions about bags, phones and photography. Quiet observation is part of the experience; the temple is not simply an indoor gallery.", image: photo("photo-1602643163983-ed0babc39797"), caption: "Allow time to observe the fine detail without disturbing worshippers." },
      { title: "Ranakpur and the Aravalli landscape", body: "Ranakpur's Adinath Temple sits among the Aravalli hills and is known for its intricately carved marble interiors. Its setting makes it a natural stop between Udaipur and Jodhpur, but journey times and entry arrangements should be checked in advance. A local guide can help explain the symbolism and architectural details while keeping the visit respectful." },
      { title: "Living temples around Jaipur and Udaipur", body: "Govind Dev Ji Temple in Jaipur and the Eklingji temple complex near Udaipur are active devotional places. Visit timing can shape what you see: a quiet interval, aarti or a festival day each brings a different rhythm. Check the current schedule locally, be prepared for crowds and remember that some areas may have separate access rules for visitors.", image: photo("photo-1599661046827-dacff0c0f09a"), caption: "Temple timings and access can change on festival and prayer days." },
      { title: "A simple temple etiquette guide", body: "Dress modestly, remove footwear where instructed and keep your phone on silent. Follow signs about photography, bags and restricted areas; never photograph people in prayer without permission. If a ceremony is underway, watch from the area indicated by staff and avoid blocking entrances. Donations should be voluntary and made through clearly designated channels.", items: ["Carry footwear that is easy to remove", "Bring a light scarf or clothing layer", "Ask before photographing people or rituals", "Follow instructions from temple staff"] },
      { title: "Build a considerate temple route", body: "Avoid packing several major temples into a single rushed day. Pair a visit with nearby landscape or a town walk, and leave enough time for the drive back. During summer, start early and carry water for the journey; inside sacred spaces, follow local guidance on food and drink. If you are unsure whether a site is open to non-worshippers, ask before making the trip." },
    ],
    note: "Opening hours, visitor access, dress expectations and photography rules differ by temple; confirm them locally before visiting.",
  },
  {
    slug: "wildlife-in-rajasthan",
    title: "Wildlife in Rajasthan",
    eyebrow: "Desert, forest and wetlands",
    description: "Look beyond the palaces to tiger country, bird-filled wetlands and desert habitats shaped by Rajasthan's varied landscapes.",
    image: photo("photo-1561731216-c3a4d99437d5"),
    intro: "Rajasthan's wildlife is as varied as its scenery: dry forest and scrub, seasonal wetlands, rocky hills and open desert all support different species. A visit to a national park is not only about spotting a tiger. The patient details—a bird call, tracks in the dust or the light changing across a lake—often become the moments that stay with you.",
    quickFacts: ["Permits and park zones are limited", "Wildlife sightings are never guaranteed", "Use official operators and follow naturalists"],
    sections: [
      { title: "Ranthambore and Sariska", body: "Ranthambore National Park is known for its tiger habitat, dry deciduous forest and the historic fort within the reserve landscape. Sariska Tiger Reserve, set in the Aravalli hills, offers a different mix of woodland, rocky terrain and wildlife. Both require advance planning: safari permits are tied to specific dates and zones, and a sighting can never be promised.", image: photo("photo-1561731216-c3a4d99437d5"), caption: "A quiet, patient safari is rewarding even when large mammals stay hidden." },
      { title: "Wetlands and desert habitats", body: "Keoladeo National Park near Bharatpur is an important wetland for resident and migratory birds; the species present change with water levels and season. In the west, Desert National Park protects a fragile arid ecosystem where birds, reptiles and desert-adapted wildlife share a landscape of dunes and scrub. A knowledgeable naturalist can make both habitats legible without disturbing them." },
      { title: "Permits, zones and timing", body: "Park entry is regulated and availability is limited, particularly during popular travel months. Book through official channels or a trusted operator, carry the identification required for the permit and check the meeting point carefully. Park schedules and seasonal closures vary, so confirm current information before arranging non-refundable travel around a safari.", image: photo("photo-1500530855697-b586d89ba3ee"), caption: "Check park operations and permit details before locking in connecting travel." },
      { title: "What to expect on safari", body: "Safaris begin early or later in the day, depending on the park and season. Bring a light layer for cool mornings, sun protection and a camera lens suited to the distance, but keep equipment manageable. Stay seated unless your guide says otherwise, speak quietly and let the naturalist set the pace. The landscape and smaller species are part of the encounter, not a consolation prize.", items: ["Arrive at the reporting point before departure", "Wear neutral, comfortable clothing", "Carry water and protect yourself from sun and dust", "Keep phones and voices quiet around wildlife"] },
      { title: "Put wildlife first", body: "Never ask a driver to chase, crowd or bait an animal for a photograph. Do not feed wildlife, play calls or leave waste in the reserve. Responsible operators respect distance and local rules even when a close sighting would make a more dramatic image. Choose that slower standard; it protects both the animals and the quality of the experience." },
    ],
    note: "Park zones, permits and seasonal access change. Confirm the latest official guidance and never treat a wildlife sighting as guaranteed.",
  },
  {
    slug: "festivals-of-rajasthan",
    title: "Festivals of Rajasthan",
    eyebrow: "A calendar of celebration",
    description: "Music, devotion, fairs and changing seasons bring Rajasthan's cities and desert towns together throughout the year.",
    image: photo("photo-1577083552431-6e5fd01aa342"),
    intro: "A festival can change the feeling of a place: a familiar street becomes a procession route, a quiet lake fills with pilgrims, or a desert town welcomes visitors for several days of performances and trade. Rajasthan's calendar follows both the seasons and the lunar calendar, so dates and programmes vary. Come ready to observe, join in where invited and leave room for the unexpected.",
    quickFacts: ["Dates can shift each year", "Book stays and transport early", "Ask permission before taking photographs"],
    sections: [
      { title: "Teej and Gangaur in the cities", body: "Teej is associated with the monsoon season and is celebrated with local observances and processions, especially in Jaipur. Gangaur honours Gauri and is marked in Jaipur, Udaipur and other communities with rituals and public celebrations. The exact dates follow the Hindu calendar, and local programmes can differ from year to year.\n\nArrive early if you hope to view a procession, follow crowd-control directions and keep doorways and routes clear. A local host can help you understand what is open for visitors and what is a private devotional moment.", image: photo("photo-1599661046827-dacff0c0f09a"), caption: "Festival routes and viewing areas are managed locally; follow current guidance." },
      { title: "Pushkar: fair and pilgrimage", body: "The Pushkar Camel Fair brings together livestock trading, pilgrimage, markets and cultural events around the sacred lake. It is a working fair as well as a visitor attraction, so the most respectful way to experience it is to give animals and traders space and avoid treating every interaction as a staged photo opportunity. Accommodation in and around Pushkar becomes scarce during the busiest period.", image: photo("photo-1577083552431-6e5fd01aa342"), caption: "The fair is a living gathering; observe trading and worship respectfully." },
      { title: "Jaisalmer's Desert Festival", body: "Jaisalmer's Desert Festival celebrates regional performance and craft against the backdrop of the Thar. Events and locations can change between editions, so check the official programme before planning a specific day around a performance. February weather can be pleasant during the day and cool after sunset; carry a warm layer if you will be outside in the evening." },
      { title: "Plan the practical details", body: "Reserve accommodation and intercity transport early for the most popular dates. Expect slower movement around procession routes and build extra time into airport or rail transfers. Confirm the event calendar through current local sources rather than relying on an old poster or a previous year's schedule.", items: ["Check dates against the current lunar calendar", "Choose accommodation with a realistic route to events", "Carry cash for small purchases and keep valuables secure", "Agree on a meeting point if travelling in a group"] },
      { title: "Be a considerate guest", body: "Ask before photographing people, especially children, performers at close range and anyone taking part in a religious ceremony. Follow local dress guidance at temples and ghats, avoid blocking processions and use marked waste points. If an event is crowded, take a step back rather than pushing for a better view. The people celebrating should remain at the centre of the day." },
    ],
    note: "Festival dates and programmes are subject to change. Check current local schedules before booking non-refundable travel.",
  },
];

export function getGuidePage(slug: string): GuidePage {
  const page = guidePages.find((guidePage) => guidePage.slug === slug);
  if (!page) throw new Error(`Missing Rajasthan guide content for: ${slug}`);
  return page;
}