
import type { JaisalmerPlace } from "@/lib/jaisalmer-places";

export type JaisalmerArticleSection = {
  heading: string;
  paragraphs?: string[];
  points?: string[];
  sources?: { title: string; url: string }[];
};


export const jaisalmerPlaceArticles: Record<
  JaisalmerPlace["slug"],
  JaisalmerArticleSection[]
> = {
  "jaisalmer-fort": [
    {
      heading: "The Golden Gateway of Ancient Trade",
      paragraphs: [
        "Jaisalmer Fort, also known as Sonar Quila or the Golden Fort, is one of Rajasthan's most remarkable historical landmarks. Built in 1156 AD by Rawal Jaisal, the fort rises above the golden sandstone city. Its yellow sandstone walls glow in the sunlight, giving Jaisalmer its distinctive golden appearance.",
        "Unlike many forts that stand empty today, Jaisalmer Fort is a living fort where people continue to reside. Inside its massive walls, visitors can explore narrow winding streets, traditional houses, Jain temples, small shops and local cafés. Its architecture reflects the region's history and generations of local craftsmanship.",
      ],
    },
    {
      heading: "Jaisalmer: A historic crossroads of trade",
      paragraphs: [
        "Before modern transport transformed commerce, Jaisalmer connected overland trading networks between the Indian subcontinent and regions to its west. Camel caravans carrying silk, spices, textiles, precious goods and other merchandise crossed the desert. Through wider networks of merchants and trading centres, goods moved between India, Persia and Central Asia, with connections extending towards the Middle East and, through other routes, China.",
        "Jaisalmer's position in the Thar Desert made it strategically valuable to merchants crossing difficult landscapes. The city's prosperity was closely associated with trade, and wealthy merchants helped shape its distinctive architectural heritage.",
      ],
    },
    {
      heading: "Why the fort was built in the desert",
      paragraphs: [
        "The fort's location was not simply a matter of building a royal residence in the desert. Its elevated position offered defensive advantages, while Jaisalmer's strategic location helped the ruling state maintain control over an important settlement and the movement of people and goods.",
        "Trade routes were valuable sources of revenue for regional rulers. Duties could be collected on merchandise moving through their territories, helping support the administration and protection of the kingdom. Fortifications and controlled access points helped rulers maintain authority. The exact role of individual checkpoints and specific taxes should be established from historical records rather than assumed.",
      ],
    },
    {
      heading: "The camel: a lifeline of desert trade",
      paragraphs: [
        "Before motor vehicles and modern roads, camels were essential to transport across the arid landscapes of Rajasthan. Their ability to travel long distances in dry conditions made them especially useful for carrying merchandise between settlements.",
        "Merchant caravans connected trading centres across the desert, linking local markets with larger commercial networks. This movement of goods also brought people, ideas, cultural influences and traditions into contact. The legacy of this trading past remains visible in Jaisalmer's historic streets, grand merchant havelis and sandstone architecture.",
      ],
    },
    {
      heading: "Explore a living heritage",
      paragraphs: [
        "Today, visitors can walk through the fort's narrow lanes, admire its golden sandstone buildings, explore historic temples and discover the old city that grew around this stronghold. Jaisalmer Fort represents the story of a desert kingdom whose location, trading connections and strategic importance shaped its identity over centuries.",
        "Visitors can spend several hours exploring the fort, admiring its architecture, shopping for local handicrafts and enjoying views of Jaisalmer. The surrounding old city offers opportunities to discover local food and Rajasthani culture.",
      ],
    },
    {
      heading: "Plan your visit",
      points: [
        "October to March is popular for sightseeing. Early mornings and late afternoons are often more comfortable for walking.",
        "Wear comfortable shoes for narrow lanes and uneven surfaces.",
        "Residents still live inside the fort. Respect private homes and follow local guidance before taking photographs.",
        "Check current temple access, visiting hours, entry arrangements and photography rules locally.",
      ],
    },
  ],
  "bada-bagh": [
    {
      heading: "A royal garden and cenotaph complex",
      paragraphs: [
        "Bada Bagh, also called Barabagh, means 'grand garden'. The complex lies about six kilometres north of Jaisalmer. Above the surrounding landscape stands a group of royal chhatri cenotaphs built by rulers of the former Jaisalmer State during the 18th, 19th and early 20th centuries.",
        "The site's history is connected with water and cultivation in the desert. In the 16th century, Jait Singh II commissioned a dam to create a water tank. After his death, his son Lunkaran developed a garden beside the lake and built a memorial chhatri on a hill overlooking it. Later generations added cenotaphs for Lunkaran and other Bhatti rulers. A chhatri intended for Maharawal Jawahir Singh in the 20th century remained unfinished after Indian independence.",
      ],
    },
    {
      heading: "The chhatris",
      paragraphs: [
        "Bada Bagh stands on a small hill. Its cenotaphs are carved from sandstone and come in different sizes associated with kings, queens, princes and other members of the royal family. Cenotaphs include inscribed marble slabs recording the deceased and symbolic equestrian imagery.",
        "The complex brings together memorial architecture, a garden landscape and the history of efforts to make water and cultivation possible in a dry region.",
      ],
    },
    {
      heading: "What to look for",
      points: [
        "Compare the sizes, domes and carved details of the royal chhatris.",
        "Look for inscriptions and symbolic designs on the memorial slabs.",
        "Take in the hilltop setting and the landscape around the former garden and water tank.",
        "Late-day light can bring out the warm tones of the sandstone.",
      ],
    },
    {
      heading: "Visitor information",
      points: [
        "Plan for the drive north of Jaisalmer and confirm current opening and entry arrangements before setting out.",
        "Carry drinking water, sun protection and shoes suitable for uneven ground.",
        "Treat the cenotaphs as memorials and avoid climbing on or touching fragile stonework.",
        "October to March is generally more comfortable for outdoor sightseeing.",
      ],
    },
  ],
  kuldhara: [
    {
      heading: "An abandoned village in the Thar",
      paragraphs: [
        "Kuldhara is an abandoned village in Jaisalmer district. Established around the 13th century, it was once a prosperous settlement inhabited by Paliwal Brahmins. The village was abandoned by the early 19th century, but the exact reason is unknown. Possible explanations include dwindling water supply or an earthquake; stories about a minister's oppression and a curse belong to local legend, not established historical fact.",
        "The village is now a visitor site known for its ruined sandstone houses, historic layout and quiet desert setting. The remains give visitors a glimpse of a community that lived in a challenging environment.",
      ],
    },
    {
      heading: "History, memory and local stories",
      paragraphs: [
        "A popular story says that villagers left overnight to escape the oppressive rule of a minister who wanted to marry a village girl, and that they placed a curse on anyone who tried to settle there. The story is part of local folklore. It should not be presented as a verified explanation for the village's abandonment.",
        "Over time, Kuldhara acquired a reputation as a haunted place and was developed as a tourist attraction. Visitors can appreciate the stories while keeping folklore distinct from documented history.",
      ],
    },
    {
      heading: "Explore the village remains",
      points: [
        "Walk through the remains of old homes and observe the layout of the settlement.",
        "Look at the sandstone construction and consider how people adapted buildings to desert conditions.",
        "Notice the quiet landscape and weathered details that make the village a popular subject for photography.",
        "Kuldhara is about 18 kilometres from Jaisalmer city and is often combined with a trip towards Sam Sand Dunes, depending on the route.",
      ],
    },
    {
      heading: "Visitor information",
      points: [
        "Best for: history enthusiasts, photographers, cultural travellers and visitors interested in local legends.",
        "Visit during daylight and check current entry arrangements before travelling.",
        "Carry drinking water and sun protection; do not enter unstable ruins or remove objects.",
        "October to March is generally more comfortable for exploring the open site.",
      ],
    },
  ],
  "gadisar-lake": [
    {
      heading: "A historic reservoir in a desert city",
      paragraphs: [
        "Gadisar Lake is one of Jaisalmer's most peaceful places. Golden sandstone temples, carved chhatris and historic gateways surround the water, offering a different perspective from the busy lanes of the Golden Fort.",
        "The reservoir was developed during the reign of Maharawal Gadsi Singh in the 14th century. In a region where rainfall is scarce and water has always been precious, reservoirs like Gadisar played an important role in supporting local life. The lake reflects traditional water conservation and careful management of limited natural resources in the Thar Desert.",
      ],
    },
    {
      heading: "Gateway, temples and architecture",
      paragraphs: [
        "One of the lake's distinctive features is Tilon Ki Pol, an ornate gateway associated with local legends and the area's history. Around the water, visitors can admire sandstone structures and temples that reflect the architectural style of historic Jaisalmer.",
        "The lake is a good addition to an itinerary that includes Jaisalmer Fort and the city's havelis. Its combination of architecture, history and quiet surroundings makes it appealing to photographers, families, couples and visitors interested in Rajasthan's heritage.",
      ],
    },
    {
      heading: "A quieter lakeside visit",
      paragraphs: [
        "Early morning is a particularly pleasant time to visit. The surroundings may be quieter, and the buildings can be reflected in still water. In suitable conditions, visitors may be able to go boating, subject to local availability and operating arrangements.",
      ],
    },
    {
      heading: "Visitor information",
      points: [
        "October to March is generally popular for sightseeing; early morning and late afternoon can offer pleasant light.",
        "Carry drinking water and respect religious sites around the shore.",
        "Check whether boating is operating before planning an activity.",
        "Location: Gadisar Lake, Jaisalmer, Rajasthan, India.",
      ],
    },
  ],
  "tanot-mata-temple": [
    {
      heading: "Tanot and the western desert",
      paragraphs: [
        "The border region near Jaisalmer reveals the geography and strategic importance of Rajasthan's Thar Desert. Tanot Mata Temple is in the far-western desert region of Jaisalmer district and holds an important place in local religious traditions.",
        "The temple is associated with stories from the 1965 and 1971 India–Pakistan wars, particularly the Battle of Longewala in 1971. These connections make it a destination of interest to both pilgrims and visitors exploring military history. The surrounding open landscape creates a very different experience from the city's forts, havelis and markets.",
      ],
    },
    {
      heading: "Plan a border-region excursion",
      paragraphs: [
        "Tanot is a long excursion from Jaisalmer city. A pre-arranged vehicle is generally useful, and visitors should plan their route, travel time and return journey in advance. Temple access, memorial timings, road conditions and security arrangements can change.",
      ],
    },
    {
      heading: "Important security guidance",
      points: [
        "The international border is a restricted security area. Visitors must not assume that they can approach or cross it.",
        "Carry valid identification, follow instructions from authorities and check current access rules before travelling.",
        "Photography and movement may be restricted in designated areas.",
        "October to March is generally more comfortable for desert travel. Confirm same-day conditions and transport before departure.",
      ],
    },
  ],
  "longewala-war-memorial": [
    {
      heading: "Remembering the Battle of Longewala",
      paragraphs: [
        "The Longewala War Memorial commemorates the Battle of Longewala, fought during the 1971 India–Pakistan War. The battle is remembered for the defence mounted by Indian forces against an armoured advance in the desert.",
        "The memorial gives visitors an opportunity to learn about the events of the battle and the soldiers who took part. It is a meaningful stop for travellers interested in India's military history and the role of the desert frontier during wartime.",
      ],
    },
    {
      heading: "Explore the border-region landscape",
      paragraphs: [
        "The desert landscapes around western Jaisalmer are vast and sparsely populated. Travelling through this region offers a very different experience from exploring the city's forts, havelis and markets. The memorial is often considered as part of a longer trip that may also include Tanot Mata Temple, subject to current access and road conditions.",
      ],
    },
    {
      heading: "Travel information and security",
      points: [
        "Plan a full-day excursion from Jaisalmer and arrange transport in advance.",
        "Check current road conditions, memorial timings, visitor access and security restrictions before departure.",
        "The international border is a restricted security area. Do not assume visitors can approach or cross it.",
        "Carry valid identification, follow authority instructions and observe photography or movement restrictions.",
        "October to March is generally more comfortable for desert travel.",
      ],
    },
  ],
  "patwon-ki-haveli": [
    {
      heading: "A merchant's landmark in the Golden City",
      paragraphs: [
        "Patwon Ki Haveli is one of the finest examples of traditional architecture in Jaisalmer. Located in the historic part of the city, this remarkable group of havelis is known for intricate sandstone carvings, ornate balconies and detailed façades. Its golden exterior reflects the artistry and prosperity of merchants who once lived in the desert city.",
        "The complex of five interconnected havelis was commissioned by wealthy merchant Guman Chand Patwa for his sons. Construction began in the early 19th century and continued over several decades. The merchant community's fortunes were connected to historic trade networks and contributed to Jaisalmer's growth.",
      ],
    },
    {
      heading: "Sandstone craftsmanship",
      paragraphs: [
        "Narrow windows, decorative balconies, carved pillars and finely detailed façades show how sandstone was transformed into intricate works of art. Each section reveals details worth observing, from the patterns around windows to the craftsmanship of the balconies.",
      ],
    },
    {
      heading: "What can you see?",
      paragraphs: [
        "Visitors can admire the exterior carvings, explore sections open to visitors and learn about the lifestyle of wealthy merchant families in historic Jaisalmer. Depending on current access, interiors may offer a closer look at traditional rooms, decorative features and historical displays. Photography enthusiasts will find many architectural details to capture, and the surrounding lanes offer a glimpse of the old city.",
      ],
    },
    {
      heading: "Why the haveli matters",
      paragraphs: [
        "Patwon Ki Haveli tells a story about commerce, craftsmanship and prosperity in a desert trading city. Its elaborate design shows how successful merchant families invested in homes that reflected their social position and appreciation of artistic detail. For visitors interested in history, architecture and local culture, it offers a deeper understanding of Jaisalmer beyond its famous fort.",
      ],
    },
    {
      heading: "Visitor information",
      points: [
        "Location: Patwon Ki Haveli, Jaisalmer, Rajasthan, India.",
        "October to March is generally popular for sightseeing.",
        "Allow around 45–90 minutes, depending on your interest and access to interior displays.",
        "Wear comfortable shoes and check current opening hours, entry fees and photography rules before visiting.",
        "You can combine the haveli with Jaisalmer Fort and other nearby heritage attractions.",
      ],
    },
  ],
  "nathmal-ki-haveli": [
    {
      heading: "A distinctive 19th-century haveli",
      paragraphs: [
        "Nathmal Ki Haveli is one of Jaisalmer's most distinctive architectural landmarks, admired for detailed sandstone carvings, ornate balconies and an unusual blend of artistic styles. Located in the heart of the Golden City, the historic haveli offers a glimpse into the craftsmanship and prosperity of Jaisalmer during the 19th century.",
        "It was commissioned by Maharawal Berisal as a residence for Diwan Mohata Nathmal, the state's prime minister. The building reflects the wealth, artistic traditions and political history of historic Jaisalmer, when merchants, officials and influential families commissioned elaborate sandstone buildings.",
      ],
    },
    {
      heading: "Two sides, two artisans",
      paragraphs: [
        "The haveli is traditionally associated with artisan brothers Hathi and Lulu, who worked on opposite sides of the building. Popular accounts say they created their sections independently, contributing to the subtle differences visible in the decorative details. The story is part of local tradition.",
        "Look for carved flowers, decorative patterns, balconies, sculpted figures and elephant carvings at the entrance. Its design combines traditional Rajput elements with influences reflecting the region's wider cultural connections.",
      ],
    },
    {
      heading: "What can you experience here?",
      paragraphs: [
        "Visitors can admire the façade, study the sandstone craftsmanship and explore the surrounding streets of Jaisalmer's historic centre. The haveli is a convenient stop with Jaisalmer Fort and Patwon Ki Haveli, helping visitors understand the city's architectural heritage and its historic merchant and administrative communities.",
        "Visitor access to private or occupied sections may be limited. Check current access arrangements before planning to enter.",
      ],
    },
    {
      heading: "Visitor information",
      points: [
        "Location: Nathmal Ki Haveli, Jaisalmer, Rajasthan, India.",
        "October to March is generally popular for sightseeing.",
        "Allow around 20–45 minutes for the exterior and nearby streets; allow more time if additional areas are open.",
        "Observe the carvings closely, respect residents and property boundaries, and check visitor access before entering.",
      ],
    },
  ],
  "khaba-fort": [
    {
      heading: "A forgotten fort in the Thar Desert",
      paragraphs: [
        "Khaba Fort is a historic stone fort in the Thar Desert, around 35–40 kilometres from Jaisalmer. Surrounded by rugged desert and the remains of an abandoned settlement, it offers a glimpse into the region's past and the traditional life of its former inhabitants.",
        "Unlike the lively streets of Jaisalmer Fort, Khaba has a quiet, remote atmosphere. Weathered stone walls, ruins and wide desert views make it appealing to travellers interested in history, architecture and lesser-known places around Jaisalmer.",
      ],
    },
    {
      heading: "Paliwal settlements and local stories",
      paragraphs: [
        "Khaba Fort is closely associated with Paliwal Brahmin settlements in the region. Nearby village remains reflect a community that lived in a demanding desert environment, where water management, agriculture and local trade were important to everyday life.",
        "The exact circumstances behind the settlement's abandonment are not fully established. Local stories and legends form part of the area's cultural heritage, but should be distinguished from verified historical records. The fort's elevated position also offers a broad view of the surrounding landscape.",
      ],
    },
    {
      heading: "What can you see?",
      points: [
        "Historic stone architecture: explore old walls, openings and surviving structures.",
        "Abandoned village remains: observe the ruins around the fort and its settlement.",
        "Desert panoramas: take in the wide, dry landscape of the Thar.",
        "Photography opportunities: notice stone textures, quiet surroundings and desert scenery.",
        "Local stories: learn about Paliwal communities while distinguishing folklore from established history.",
      ],
    },
    {
      heading: "Travel tips",
      points: [
        "Carry drinking water, sunscreen, sunglasses and a hat, especially in warmer months.",
        "Wear comfortable walking shoes because the ground around the ruins may be uneven.",
        "Check current opening hours, entry fees and access conditions before travelling.",
        "Respect historic structures and avoid climbing on fragile walls.",
        "Consider combining Khaba with other nearby attractions on a Jaisalmer sightseeing trip.",
      ],
    },
  ],
  "jain-temples": [
    {
      heading: "Sacred temples within Sonar Quila",
      paragraphs: [
        "Hidden within the golden sandstone walls of Jaisalmer Fort, the Jain Temples are among the city's most remarkable historical and religious attractions. Intricate stone carvings, decorated pillars and detailed ceilings showcase the artistic excellence and spiritual traditions of Jainism in Rajasthan.",
        "Located inside historic Sonar Quila, the temples offer a peaceful contrast to the fort's busy lanes, traditional homes and shops. For visitors interested in architecture, religion and Indian heritage, they are an essential part of exploring Jaisalmer.",
      ],
    },
    {
      heading: "History and craftsmanship",
      paragraphs: [
        "The Jain Temples of Jaisalmer Fort were built over several centuries, with important structures dating mainly from the 12th to 16th centuries. Their development reflects the long-standing presence of Jain communities and the prosperity that grew through regional and long-distance trade.",
        "Jain merchants played an important role in the economic and cultural life of the region. Their patronage supported religious institutions and remarkable architecture. Dedicated to different Jain Tirthankaras, the temples remain important places of worship and heritage. Their architecture reflects elements of the Dilwara temple tradition while retaining a distinctive character shaped by local sandstone craftsmanship.",
      ],
    },
    {
      heading: "What makes the temples special?",
      points: [
        "Intricate stone carvings: look closely at patterns, floral designs, figures and decorative elements.",
        "Beautiful pillars and ceilings: admire the precision of the finely worked interiors.",
        "Jain religious heritage: learn about the Tirthankaras and the principles of Jainism.",
        "Historic setting: the temples are part of a living fort with lanes, residences and shops.",
        "A peaceful atmosphere: experience a quieter side of the fort while appreciating its religious and artistic significance.",
      ],
    },
    {
      heading: "Important tips before visiting",
      points: [
        "Dress modestly and maintain a respectful atmosphere inside the temples.",
        "Follow temple rules about footwear, photography and access to worship areas.",
        "Visiting hours may vary on religious occasions; check locally before planning.",
        "Some areas may be restricted during prayers or religious activities.",
        "Wear comfortable footwear for the fort's narrow streets.",
      ],
    },
  ],
  "jaisalmer-war-museum": [
    {
      heading: "A tribute to the courage of Indian soldiers",
      paragraphs: [
        "The Jaisalmer War Museum is a significant attraction for visitors interested in India's military history, the courage of its armed forces and the stories behind the country's border defence. Located on the Jaisalmer–Jodhpur Highway, the museum preserves memories of the Indian Army's service, with a particular focus on the 1965 and 1971 India–Pakistan wars.",
        "Set against the desert landscape of western Rajasthan, it offers an educational experience for families, history enthusiasts and travellers exploring beyond Jaisalmer's forts and havelis.",
      ],
    },
    {
      heading: "History of the museum",
      paragraphs: [
        "The Indian Army established the Jaisalmer War Museum to honour the bravery, sacrifice and achievements of Indian soldiers. It was inaugurated in 2015, marking the golden jubilee of the 1965 India–Pakistan War.",
        "The exhibits help visitors understand the role of the Indian Army in defending the western frontier and the challenges of operations in desert terrain, where extreme temperatures, difficult landscapes and long distances affect military work. The museum also presents the history of the 1971 war and the Battle of Longewala.",
      ],
    },
    {
      heading: "What can you see?",
      points: [
        "Military equipment: displays of tanks, artillery and other equipment associated with India's defence history.",
        "War exhibits and photographs: information about important military events.",
        "The story of Longewala: an introduction to the 1971 battle and the desert campaign.",
        "A tribute to soldiers: exhibits recognising the courage, dedication and sacrifice of the armed forces.",
        "An educational visit for students, families and visitors interested in military history.",
      ],
    },
    {
      heading: "Travel tips",
      points: [
        "Check current opening hours, entry fees and visitor restrictions before travelling.",
        "Carry water and sun protection when exploring outdoor displays, especially in warmer weather.",
        "Follow instructions about photography and access to exhibits.",
        "A visit can be combined with a separately planned trip to the Longewala War Memorial, subject to current access and road conditions.",
      ],
    },
  ],
  "ramdevra-temple": [
    {
      heading: "A pilgrimage of faith and devotion",
      paragraphs: [
        "Ramdevra is one of Rajasthan's important pilgrimage destinations. Near Pokhran in the Jaisalmer region, the village is known for the temple dedicated to Baba Ramdevji, a revered folk deity worshipped by people from different communities.",
        "Baba Ramdevji is remembered for a message of equality, compassion and service. The temple is especially lively during the annual Ramdevra fair, when large numbers of pilgrims arrive to offer prayers and seek blessings. For travellers exploring western Rajasthan, Ramdevra offers a view of the region's spiritual heritage alongside its historic towns and desert landscapes.",
      ],
    },
    {
      heading: "History and legend of Baba Ramdevji",
      paragraphs: [
        "Tradition holds that Baba Ramdevji lived in the 14th century. He is remembered for devotion, charitable work and concern for people from all social backgrounds. Popular traditions describe him as a spiritual figure who challenged divisions and encouraged equality and humanity.",
        "The shrine at Ramdevra is associated with his samadhi, making it an important place of pilgrimage. His followers include Hindus and people from other communities, and his teachings continue to influence folk religious traditions in Rajasthan and neighbouring regions.",
        "Many stories about Baba Ramdevji have been passed down through oral tradition and devotional literature. These stories form an important part of local faith and cultural identity.",
      ],
    },
    {
      heading: "What can you experience?",
      points: [
        "Darshan at the temple: visit the shrine dedicated to Baba Ramdevji and experience the devotional atmosphere.",
        "Cultural traditions: learn about songs, beliefs and folk traditions connected with Baba Ramdevji.",
        "Ramdevra Fair: if your trip coincides with the annual fair, expect pilgrims, devotional activities and local vendors.",
        "Local heritage: discover spiritual traditions that have shaped communities across western Rajasthan.",
        "A meaningful pilgrimage for devotees and travellers interested in Rajasthan's living culture.",
      ],
    },
    {
      heading: "Travel tips",
      points: [
        "Check current temple timings and local arrangements before travelling.",
        "During the annual fair, expect heavy crowds and allow extra time for transport and darshan.",
        "Dress respectfully and follow temple instructions regarding footwear, photography and entry.",
        "Carry drinking water, particularly during warmer months.",
        "If travelling from Jaisalmer, plan transport in advance, especially during festival periods.",
      ],
    },
  ],
  "pokhran-fort": [
    {
      heading: "A historic desert town of forts and culture",
      paragraphs: [
        "Pokhran is a historic town in western Rajasthan, located between Jaisalmer and Jodhpur. Known for its impressive fort, traditional Rajasthani culture and place in modern Indian history, it offers a different experience from the busy tourist streets of Jaisalmer.",
        "The town is internationally known for India's nuclear tests conducted in the nearby desert region in 1974 and 1998. Alongside this modern history, Pokhran preserves the architecture and traditions of a historic Rajput settlement.",
      ],
    },
    {
      heading: "History of Pokhran",
      paragraphs: [
        "Pokhran Fort is traditionally associated with the Rathore rulers of the region. Built using local sandstone, it reflects the architectural style of Rajasthan's desert strongholds, with courtyards, decorated halls and traditional design features.",
        "India conducted its first nuclear test in 1974, followed by a series of tests in May 1998 at the Pokhran Test Range. These events made the town an important location in the history of modern India.",
      ],
    },
    {
      heading: "What can you see in Pokhran?",
      points: [
        "Pokhran Fort: explore the town's best-known historic landmark, where visitor access permits.",
        "Historic architecture: discover courtyards, carved details and features reflecting Rajasthan's forts.",
        "Local culture: experience the atmosphere of a small town in western Rajasthan.",
        "Desert landscape: enjoy the dry terrain characteristic of the Thar region.",
        "Modern Indian history: learn about the 1974 and 1998 tests through reliable historical sources.",
      ],
    },
    {
      heading: "Travel tips",
      points: [
        "Check the fort's current opening hours, entry fees and visitor arrangements before travelling.",
        "Pokhran Test Range is a restricted military area. Do not enter restricted locations or approach test facilities without official authorisation.",
        "Carry water and sun protection, particularly in warmer weather.",
        "Pokhran can be considered as a heritage stop when travelling between Jaisalmer and Jodhpur.",
      ],
    },
  ],
  "jaisalmer-city-markets": [
    {
      heading: "Explore the colours of Rajasthan",
      paragraphs: [
        "Jaisalmer's city markets offer a way to experience the colours, craftsmanship and everyday life of Rajasthan. Set among golden sandstone buildings and narrow historic lanes, shops sell textiles, handmade jewellery, leather goods, decorative items and souvenirs inspired by the Thar Desert.",
        "Whether you are looking for a gift, a piece of Rajasthani handicraft or simply want to explore the local atmosphere, shopping is an enjoyable part of discovering the Golden City.",
      ],
    },
    {
      heading: "What makes the markets special?",
      paragraphs: [
        "Jaisalmer's historic position along traditional trade routes connected the region with merchants, travellers and craftspeople. Local markets developed around the needs of residents and visitors, with goods reflecting the desert environment and cultural traditions.",
        "Today, traditional craftsmanship sits alongside modern tourist shopping. Shops may sell colourful embroidered fabrics, mirror-work items, camel-leather products, silver-style jewellery, puppets and decorative pieces inspired by Rajasthani folk art. Market streets are also a place to observe local life and discover the city beyond its major monuments.",
      ],
    },
    {
      heading: "What can you shop for?",
      points: [
        "Rajasthani textiles: colourful fabrics, embroidered bags, scarves, cushion covers and mirror-work decorations.",
        "Traditional jewellery: silver-style ornaments, earrings, bangles and locally inspired accessories.",
        "Handicrafts and souvenirs: decorative pieces, puppets, miniature camels and handmade objects.",
        "Leather goods: traditional footwear, bags and other locally sold products.",
        "Home décor: wall hangings, textiles and decorative objects.",
        "Local food and refreshments: nearby cafés and food shops offer a break while exploring.",
      ],
    },
    {
      heading: "Popular shopping areas",
      points: [
        "Sadar Bazaar: handicrafts, textiles, jewellery and souvenirs in the old city.",
        "Manak Chowk: a historic market area near Jaisalmer Fort.",
        "Bhatia Bazaar: a well-known shopping area for traditional goods, everyday items and souvenirs.",
      ],
    },
    {
      heading: "Visitor information",
      points: [
        "Market areas are spread across the old city, particularly around the fort.",
        "October to March is generally the most comfortable season for exploring.",
        "Allow around 1–2 hours for browsing and walking through market streets.",
        "Compare prices and ask about materials and craftsmanship before higher-value purchases.",
        "Some lanes are narrow and busy. Wear comfortable shoes; individual shop timings vary.",
      ],
    },
  ],
  lodrawa: [
    {
      heading: "Lodhruva: a historic Jain settlement",
      paragraphs: [
        "Lodrawa, also written Lodurva or Lodhruva, is a historic settlement west of Jaisalmer. Local historical accounts remember it as a Bhati capital before Jaisalmer was founded, though that account is not consistently confirmed in authoritative sources. Today the settlement is best known for its ancient Jain temple, ornate gateway and stone carvings.",
        "The temple and its craftsmanship offer a way to explore the region's religious and architectural heritage beyond the city. Treat it as a place of worship as well as a heritage site.",
      ],
      sources: [
        {
          title: "Lodhruva — Incredible India",
          url: "https://www.incredibleindia.gov.in/en/rajasthan/jaisalmer",
        },
        {
          title: "Lodhruva — historical background",
          url: "https://en.wikipedia.org/wiki/Lodhruva",
        },
      ],
    },
    {
      heading: "The Jain temple and its carvings",
      paragraphs: [
        "The temple is noted for its carved stonework and ornamental torana at the entrance. Look closely at the details and craftsmanship, while remembering that this is a place of worship as well as a heritage site.",
      ],
      points: [
        "Study the ornamental entrance and the carved details across the temple.",
        "Learn about the Jain traditions associated with the site.",
        "Enjoy a slower heritage stop outside the city centre.",
      ],
    },
    {
      heading: "Visitor information",
      points: [
        "Allow 45–90 minutes at the site, in addition to travel time from Jaisalmer.",
        "Check current temple opening and photography rules before setting out.",
        "Dress respectfully and avoid disturbing worshippers.",
        "Plan the road journey in daylight where possible.",
      ],
    },
  ],
  "vyas-chhatri": [
    {
      heading: "Sandstone memorial pavilions above the city",
      paragraphs: [
        "Vyas Chhatri is a group of sandstone cenotaphs near Jaisalmer, traditionally associated with sage Veda Vyasa. Its carved pillars and domed pavilions are set on higher ground, with views towards Jaisalmer Fort.",
        "Chhatris are memorial structures whose domes and columns form a distinctive part of Rajasthan's architectural heritage. The site is a stop for travellers interested in sandstone craftsmanship and city views.",
      ],
      sources: [
        {
          title: "Vyas Chhatri — Rajasthan Yatra",
          url: "https://rajasthanyatra.in/blog/vyas-chhatri-jaisalmer/",
        },
        {
          title: "Jaisalmer destination guide — Incredible India",
          url: "https://www.incredibleindia.gov.in/en/rajasthan/jaisalmer",
        },
      ],
    },
    {
      heading: "What to notice",
      points: [
        "Look at the columns, domes and carved details of the sandstone pavilions.",
        "Take in the view back towards Jaisalmer and the surrounding landscape.",
        "Notice how the open hilltop setting differs from the dense lanes inside the fort.",
      ],
    },
    {
      heading: "Visitor information",
      points: [
        "Allow 30–45 minutes, depending on how long you spend at the viewpoint.",
        "Late afternoon is a popular time for changing light over the city.",
        "Check current visitor access and take care on uneven ground.",
        "Avoid climbing on or touching fragile historic stonework.",
      ],
    },
  ],
  "mandir-palace": [
    {
      heading: "A palace landmark in the Golden City",
      paragraphs: [
        "Mandir Palace is a prominent landmark in Jaisalmer's royal heritage, recognised for its sandstone architecture and the distinctive five-storey form of Tazia Tower. A secondary travel source describes a carved balcony on each level; the decorative stonework reflects the craftsmanship associated with the city.",
        "The palace is a useful stop on an old-city heritage walk, where it can be considered alongside Jaisalmer Fort and the merchant havelis. Visitor access to different parts of the complex may vary because some areas have separate uses.",
      ],
      sources: [
        {
          title: "Jaisalmer destination guide — Incredible India",
          url: "https://www.incredibleindia.gov.in/en/rajasthan/jaisalmer",
        },
        {
          title: "Tazia Tower — Rajasthan Tour Planner",
          url: "https://www.rajasthantourplanner.com/Monuments-Citywise/tazia-tower-jaisalmer.html",
        },
      ],
    },
    {
      heading: "What to look out for",
      points: [
        "See the tiered Tazia Tower and its finely worked sandstone details.",
        "Compare the palace's architecture with nearby havelis and traditional buildings.",
        "Take time to observe the decorative elements rather than viewing the palace only from a distance.",
      ],
    },
    {
      heading: "Visitor information",
      points: [
        "Allow 30–60 minutes, depending on current visitor access.",
        "Check access, opening times and photography rules before planning an interior visit.",
        "October to March is generally popular for walking around Jaisalmer's heritage landmarks.",
      ],
    },
  ],
  "amar-sagar": [
    {
      heading: "A reservoir and temple complex beyond the city",
      paragraphs: [
        "Amar Sagar is a reservoir and temple complex outside central Jaisalmer. A Jain shrine at the site is identified by a secondary travel source as Adeshwar Nath Temple. The lake and carved sandstone details offer another way to explore the relationship between architecture and life in the desert.",
        "As with other historic water sites in the region, the reservoir provides context for the importance of collecting and managing water in an arid landscape. Confirm access and local conditions before travelling.",
      ],
      sources: [
        {
          title: "Amar Sagar Jain Temple — Maps of India",
          url: "https://www.mapsofindia.com/my-india/travel/amar-sagar-jain-temple",
        },
      ],
    },
    {
      heading: "What to see",
      points: [
        "Explore the historic reservoir and the sandstone structures around it.",
        "Notice the carved details in the temple complex and pavilions.",
        "Explore a heritage site outside the central old city.",
        "Consider combining the visit with nearby sights after checking the route and access.",
      ],
    },
    {
      heading: "Visitor information",
      points: [
        "Allow 30–60 minutes at the site, plus travel time from Jaisalmer.",
        "Check current access and water conditions before setting out.",
        "Carry water and respect religious spaces.",
        "October to March is generally more comfortable for outdoor sightseeing.",
      ],
    },
  ],
  "sam-sand-dunes": [
    {
      heading: "Sunset over the Thar Desert",
      paragraphs: [
        "Sam Sand Dunes are among the best-known places to experience the Thar near Jaisalmer. Visitors come for open dune horizons, sunset views and optional activities arranged by local operators.",
        "A short visit can focus on the landscape and changing evening light. Travellers who want to stay longer can ask about camel rides, jeep safaris, cultural programmes, dinner or overnight arrangements. These are separate activities whose availability and inclusions depend on the operator and season.",
      ],
    },
    {
      heading: "Choose your desert experience",
      points: [
        "Watch the dunes in the softer light around sunset.",
        "Ask about a camel ride if you prefer a slower-paced desert outing.",
        "Ask about an authorised jeep safari if you want a motorised excursion.",
        "Consider dinner or an overnight stay only after confirming the arrangements and inclusions.",
      ],
    },
    {
      heading: "Visitor information",
      points: [
        "Allow an evening for a sunset visit; overnight experiences take longer.",
        "November to March is generally the milder season for visiting Jaisalmer. Summer afternoons can be very hot.",
        "Confirm transport, route, activity duration, safety arrangements and inclusions before booking.",
        "Carry water, follow local weather advice and take litter back with you.",
      ],
      sources: [
        {
          title: "Jaisalmer destination guide — Incredible India",
          url: "https://www.incredibleindia.gov.in/en/rajasthan/jaisalmer",
        },
      ],
    },
  ],
  "khuri-sand-dunes": [
    {
      heading: "A village setting near the desert",
      paragraphs: [
        "Khuri combines a village setting with access to desert scenery. It can suit travellers seeking a countryside experience or an overnight stay outside the city, depending on accommodation and local arrangements.",
        "Visitors can explore the open landscape, ask local hosts about village life and learn which activities are available during their visit. Experiences, meals and cultural activities vary and should be agreed with the host in advance.",
      ],
      sources: [
        {
          title: "Jaisalmer destination guide — Incredible India",
          url: "https://www.incredibleindia.gov.in/en/rajasthan/jaisalmer",
        },
      ],
    },
    {
      heading: "What to experience",
      points: [
        "Enjoy the open desert landscape around the village and nearby dunes.",
        "Ask about locally available walks, camel rides or cultural activities.",
        "Consider an overnight stay to experience the area after day visitors leave.",
        "Arrange meals with a local host if they are available and included in your booking.",
      ],
    },
    {
      heading: "Visitor information",
      points: [
        "Allow an evening or overnight stay, plus road travel from Jaisalmer.",
        "Arrange your return transport and accommodation in advance.",
        "Ask permission before photographing residents, homes or community activities.",
        "October to March is generally comfortable for outdoor desert activities; confirm current conditions with your host.",
      ],
    },
  ],
};
