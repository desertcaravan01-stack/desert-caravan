import { localPhoto } from "@/lib/local-images";
import { packageImageGalleries, type PackagePhoto } from "@/lib/package-image-galleries";

export type RajasthanPackage = {
  title: string;
  location: string;
  description: string;
  image: string;
  alt: string;
  badge: string;
  price: string;
  highlighted?: boolean;
  href?: string;
  budgetNote?: string;
  keyPoints?: string[];
  gallery?: PackagePhoto[];
  tiers?: PackageTier[];
};

export type PackageTier = {
  name: "Premium" | "Economy" | "Standard";
  price: string;
  details: string;
  keyPoints: string[];
};

export type PackageSection = {
  id: string;
  navLabel: string;
  eyebrow: string;
  title: string;
  description: string;
  gallery?: PackagePhoto[];
  packages: RajasthanPackage[];
};

const photo = (id: string) => localPhoto(id);

export const jaisalmerPackageSection: PackageSection = {
  id: "jaisalmer-experiences",
  navLabel: "Jaisalmer packages",
  eyebrow: "Packages from the Jaisalmer brochure",
  title: "Jaisalmer experiences for every kind of traveller",
  description: "Choose a Jaisalmer package to suit your occasion, group and pace. Ask us for dates, availability and a personalised quote.",
  packages: [
    {
      title: "Destination Wedding",
      location: "Jaisalmer",
      description: "Plan a Jaisalmer celebration with pre-wedding and wedding photography, 20+ catering options, city transport and venue support.",
      keyPoints: [
        "Pre-wedding and wedding photography",
        "20+ catering options",
        "City transport coordination",
        "Venue support for your celebration",
      ],
      gallery: packageImageGalleries.destinationWedding,
      image: photo("photo-1599661046827-dacff0c0f09a"),
      alt: "Golden sandstone heritage setting in Jaisalmer",
      badge: "Destination wedding",
      price: "Request a quote",
      highlighted: true,
      href: "/tours/jaisalmer/experiences/destination-wedding",
      budgetNote: "Estimated event budget: ₹50–60 lakh",
      tiers: [
        {
          name: "Premium",
          price: "Custom quote",
          details: "Discuss a bespoke celebration plan shaped around your event and preferred services.",
          keyPoints: [
            "Pre-wedding and wedding photography",
            "Choose from 20+ catering options",
            "Venue and city transport coordination",
            "Tailor event services to your celebration",
          ],
        },
        {
          name: "Economy",
          price: "Custom quote",
          details: "Prioritise the essentials with a celebration plan shaped around your budget.",
          keyPoints: [
            "Set a budget and prioritise event essentials",
            "Choose catering from 20+ options",
            "Discuss photography coverage",
            "Plan venue support and city transport",
          ],
        },
        {
          name: "Standard",
          price: "Custom quote",
          details: "Balance your venue and service choices around your guest list and event.",
          keyPoints: [
            "Balance venue and service choices",
            "Pre-wedding and wedding photography",
            "Choose from 20+ catering options",
            "Coordinate city transport around your event",
          ],
        },
      ],
    },
    {
      title: "Local Life Explore",
      location: "Jaisalmer · Thar villages",
      description: "Discover village life, local crafts, customs and traditional food with a respectful, locally guided visit.",
      keyPoints: [
        "Locally guided village visit",
        "Discover local crafts and customs",
        "Learn about village life",
        "Ask about traditional food options",
      ],
      gallery: packageImageGalleries.localLife,
      image: photo("photo-1602643163983-ed0babc39797"),
      alt: "Traditional village architecture in Rajasthan",
      badge: "Local experience",
      price: "Request a quote",
      href: "/tours/jaisalmer/experiences/desert-rural-life",
      tiers: [
        {
          name: "Premium",
          price: "Custom quote",
          details: "Plan a deeper local visit around the village life and interests you want to explore.",
          keyPoints: [
            "Locally guided village visit",
            "Explore local crafts and customs",
            "Discuss traditional food options",
          ],
        },
        {
          name: "Economy",
          price: "Custom quote",
          details: "Focus your visit on the local experiences that matter most to you.",
          keyPoints: [
            "Choose a focused village visit",
            "Discover local customs",
            "Ask about craft and food experiences",
          ],
        },
        {
          name: "Standard",
          price: "Custom quote",
          details: "Balance time for village life, local crafts and traditional food.",
          keyPoints: [
            "Locally guided experience",
            "Time to explore crafts and customs",
            "Discuss traditional food arrangements",
          ],
        },
      ],
    },
    {
      title: "Stranger Group Trip",
      location: "Jaisalmer · Sam Dunes",
      description: "Share a two-day, one-night Jaisalmer getaway with other travellers and discover the Golden City and desert together.",
      keyPoints: [
        "Two-day, one-night shared trip",
        "Explore the Golden City",
        "Experience the Sam Dunes",
        "Stay and activities depend on selected tier",
      ],
      gallery: packageImageGalleries.bookingGroup,
      image: photo("photo-1511632765486-a01980e01a18"),
      alt: "A group sharing an outdoor travel experience",
      badge: "Group journey",
      price: "Request a quote",
      highlighted: true,
      href: "/packages#enquire",
      tiers: [
        {
          name: "Premium",
          price: "₹12,999",
          details: "4–5 star stay, meals, camel and jeep safari, pickup and drop.",
          keyPoints: [
            "4–5 star accommodation",
            "Meals included",
            "Camel and jeep safari",
            "Pickup and drop",
          ],
        },
        {
          name: "Economy",
          price: "₹6,499",
          details: "Stay, dinner and four meals, camel and jeep safari.",
          keyPoints: [
            "Stay with dinner and four meals",
            "Camel safari",
            "Jeep safari",
            "A shared two-day, one-night trip",
          ],
        },
        {
          name: "Standard",
          price: "₹8,999",
          details: "2–3 star stay, meals, camel and jeep safari, pickup and drop.",
          keyPoints: [
            "2–3 star accommodation",
            "Meals included",
            "Camel and jeep safari",
            "Pickup and drop",
          ],
        },
      ],
    },
    {
      title: "Stranger Trekking Group",
      location: "Jaisalmer · Thar Desert",
      description: "Join a guided desert trek with four meals, camp and other equipment, and energy support based on your selected tier.",
      keyPoints: [
        "Guided trek through the Thar Desert",
        "Four meals during the trek",
        "Camp and trekking equipment",
        "Energy support varies by selected tier",
      ],
      gallery: packageImageGalleries.strangerTrekking,
      image: photo("photo-1509316785289-025f5b846b35"),
      alt: "Walking trails through the Thar Desert",
      badge: "Trekking group",
      price: "Request a quote",
      highlighted: true,
      href: "/tours/jaisalmer/experiences/desert-trekking",
      tiers: [
        {
          name: "Premium",
          price: "₹14,999",
          details: "Complete energy support, hydration and premium snacks.",
          keyPoints: [
            "Guided Thar Desert trek",
            "Four meals, camp and equipment",
            "Complete energy support",
            "Hydration and premium snacks",
          ],
        },
        {
          name: "Economy",
          price: "₹7,999",
          details: "Hydration and basic snacks.",
          keyPoints: [
            "Guided Thar Desert trek",
            "Four meals, camp and equipment",
            "Hydration support",
            "Basic snacks",
          ],
        },
        {
          name: "Standard",
          price: "₹12,999",
          details: "Hydration, snacks and energy support.",
          keyPoints: [
            "Guided Thar Desert trek",
            "Four meals, camp and equipment",
            "Hydration and snacks",
            "Energy support",
          ],
        },
      ],
    },
    {
      title: "Booking Group",
      location: "Jaisalmer",
      description: "Bring your group together for a Jaisalmer stay, with travel arrangements tailored to your dates and interests.",
      keyPoints: [
        "Plan a Jaisalmer stay for your group",
        "Tailor arrangements to your dates",
        "Shape travel around group interests",
        "Confirm available services when enquiring",
      ],
      gallery: packageImageGalleries.bookingGroup,
      image: photo("photo-1577083552431-6e5fd01aa342"),
      alt: "A lively group gathering in Rajasthan",
      badge: "Group booking",
      price: "Request a quote",
      href: "/packages#enquire",
      tiers: [
        {
          name: "Premium",
          price: "Custom quote",
          details: "Discuss a tailored Jaisalmer stay and travel plan for your group.",
          keyPoints: [
            "Plan around your group size and dates",
            "Discuss stay and transport arrangements",
            "Shape activities around group interests",
          ],
        },
        {
          name: "Economy",
          price: "Custom quote",
          details: "Prioritise the essentials for a group stay that fits your budget.",
          keyPoints: [
            "Set priorities for your group",
            "Discuss essential stay arrangements",
            "Request a quote for your dates",
          ],
        },
        {
          name: "Standard",
          price: "Custom quote",
          details: "Balance your group's stay and travel arrangements around your plans.",
          keyPoints: [
            "Coordinate plans for your group",
            "Discuss travel and stay options",
            "Tailor the itinerary to your interests",
          ],
        },
      ],
    },
    {
      title: "Film & Movies Sport Team",
      location: "Jaisalmer",
      description: "Custom support for film crews and sports teams, including accommodation, desert camps, camel arrangements, vehicles, transport and local artists.",
      keyPoints: [
        "Accommodation and desert camp arrangements",
        "Camel and vehicle coordination",
        "Transport support",
        "Local artist arrangements for your crew or team",
      ],
      gallery: packageImageGalleries.filmCrew,
      image: photo("photo-1511632765486-a01980e01a18"),
      alt: "A team enjoying an outdoor group trip",
      badge: "Team journey",
      price: "Request a quote",
      highlighted: true,
      href: "/packages#enquire",
      tiers: [
        {
          name: "Premium",
          price: "Custom quote",
          details: "Plan expanded crew or team requirements with services tailored to your schedule.",
          keyPoints: [
            "Discuss accommodation and desert camp needs",
            "Coordinate vehicles, camel arrangements and transport",
            "Plan local artist arrangements",
            "Shape services around your crew schedule",
          ],
        },
        {
          name: "Economy",
          price: "Custom quote",
          details: "Focus on essential crew or team arrangements to suit your production budget.",
          keyPoints: [
            "Prioritise essential accommodation needs",
            "Discuss camp and transport requirements",
            "Plan vehicle or camel arrangements if needed",
            "Set services around your production budget",
          ],
        },
        {
          name: "Standard",
          price: "Custom quote",
          details: "Arrange a balanced set of crew or team services around your itinerary.",
          keyPoints: [
            "Plan accommodation and camp arrangements",
            "Coordinate vehicles and local transport",
            "Discuss camel and local artist arrangements",
            "Balance services with your itinerary",
          ],
        },
      ],
    },
    {
      title: "Desert Caravan",
      location: "Jaisalmer · Thar Desert",
      description: "Travel at a slower pace through the Thar by camel caravan, with desert exploration and local experiences.",
      keyPoints: [
        "Travel through the Thar by camel caravan",
        "Explore the desert at a slower pace",
        "Discover local experiences",
        "Confirm route and arrangements before booking",
      ],
      gallery: packageImageGalleries.camelCaravan,
      image: photo("photo-1509316785289-025f5b846b35"),
      alt: "Camel caravan crossing the Thar Desert",
      badge: "Desert journey",
      price: "Request a quote",
      href: "/tours/jaisalmer/experiences/desert-caravan",
      tiers: [
        {
          name: "Premium",
          price: "Custom quote",
          details: "Discuss a more immersive camel-caravan journey through the Thar.",
          keyPoints: [
            "Travel by camel caravan",
            "Explore the Thar at a slower pace",
            "Ask about local experiences along the way",
          ],
        },
        {
          name: "Economy",
          price: "Custom quote",
          details: "Plan a focused desert journey around your time and priorities.",
          keyPoints: [
            "Discuss camel-caravan arrangements",
            "Choose a route to suit your visit",
            "Confirm available local experiences",
          ],
        },
        {
          name: "Standard",
          price: "Custom quote",
          details: "Balance camel travel, desert exploration and local experiences.",
          keyPoints: [
            "Camel journey through the Thar",
            "Time for desert exploration",
            "Plan local experiences to match your interests",
          ],
        },
      ],
    },
    {
      title: "Family Group",
      location: "Jaisalmer",
      description: "A family-friendly Jaisalmer visit with room to explore the fort, old lanes and desert at your own pace.",
      keyPoints: [
        "Family-friendly Jaisalmer visit",
        "Explore the fort and old lanes",
        "Make time for the desert",
        "Set a comfortable pace for your family",
      ],
      gallery: packageImageGalleries.family,
      image: photo("photo-1477587458883-47145ed94245"),
      alt: "Golden sandstone rooftops in Jaisalmer",
      badge: "Family escape",
      price: "Request a quote",
      href: "/packages#enquire",
      tiers: [
        {
          name: "Premium",
          price: "Custom quote",
          details: "Shape a flexible family visit around the places everyone wants to see.",
          keyPoints: [
            "Explore the fort and old lanes",
            "Plan desert time at your family's pace",
            "Discuss an itinerary for all ages",
          ],
        },
        {
          name: "Economy",
          price: "Custom quote",
          details: "Focus on the family highlights that fit your schedule and budget.",
          keyPoints: [
            "Prioritise the sights your family prefers",
            "Choose a pace that works for your group",
            "Ask about desert visit options",
          ],
        },
        {
          name: "Standard",
          price: "Custom quote",
          details: "Balance city sights and desert scenery with time to explore together.",
          keyPoints: [
            "Jaisalmer fort and historic lanes",
            "Flexible time for family interests",
            "Discuss desert arrangements",
          ],
        },
      ],
    },
    {
      title: "Solo Traveler",
      location: "Jaisalmer",
      description: "Shape a solo trip around Jaisalmer's historic streets, local culture and the open Thar landscape.",
      keyPoints: [
        "Plan a trip around your interests",
        "Explore Jaisalmer's historic streets",
        "Discover local culture",
        "Spend time in the Thar landscape",
      ],
      gallery: packageImageGalleries.solo,
      image: photo("photo-1599661046827-dacff0c0f09a"),
      alt: "Historic architecture in Jaisalmer",
      badge: "Solo journey",
      price: "Request a quote",
      href: "/packages#enquire",
      tiers: [
        {
          name: "Premium",
          price: "Custom quote",
          details: "Build a personal Jaisalmer itinerary around your interests and preferred pace.",
          keyPoints: [
            "Explore historic streets",
            "Discover local culture",
            "Plan time in the open Thar landscape",
          ],
        },
        {
          name: "Economy",
          price: "Custom quote",
          details: "Choose the solo-trip essentials that suit your plans and budget.",
          keyPoints: [
            "Prioritise the places you want to visit",
            "Shape a route around your available time",
            "Ask about local travel arrangements",
          ],
        },
        {
          name: "Standard",
          price: "Custom quote",
          details: "Balance Jaisalmer's city sights, culture and desert scenery.",
          keyPoints: [
            "Time for the historic city",
            "Explore local culture at your own pace",
            "Discuss a visit to the Thar",
          ],
        },
      ],
    },
    {
      title: "Honeymoon",
      location: "Jaisalmer · Thar Desert",
      description: "Plan a private escape with heritage, desert scenery and time together under Jaisalmer's wide-open skies.",
      keyPoints: [
        "Private Jaisalmer escape",
        "Explore local heritage",
        "Enjoy the desert scenery",
        "Plan unhurried time together",
      ],
      gallery: packageImageGalleries.honeymoon,
      image: photo("photo-1509316785289-025f5b846b35"),
      alt: "Sunset over the Thar Desert",
      badge: "Honeymoon",
      price: "Request a quote",
      href: "/packages#enquire",
      tiers: [
        {
          name: "Premium",
          price: "Custom quote",
          details: "Plan a private escape around the heritage and desert experiences you prefer.",
          keyPoints: [
            "Time together in Jaisalmer",
            "Explore heritage at your own pace",
            "Discuss desert experiences for two",
          ],
        },
        {
          name: "Economy",
          price: "Custom quote",
          details: "Prioritise the moments and places that matter most to you both.",
          keyPoints: [
            "Choose your preferred city and desert stops",
            "Plan around your dates and budget",
            "Ask about available private arrangements",
          ],
        },
        {
          name: "Standard",
          price: "Custom quote",
          details: "Balance heritage, desert scenery and unhurried time together.",
          keyPoints: [
            "Explore Jaisalmer's heritage",
            "Take in the Thar landscape",
            "Shape a private itinerary together",
          ],
        },
      ],
    },
    {
      title: "14+ Tourist Points",
      location: "Jaisalmer",
      description: "Explore Jaisalmer's landmarks and attractions with a route tailored to the time you have.",
      keyPoints: [
        "Explore Jaisalmer landmarks and attractions",
        "Choose stops to suit your interests",
        "Tailor the route to your available time",
        "Confirm the final itinerary when enquiring",
      ],
      image: photo("photo-1567157577867-05ccb1388e66"),
      alt: "Historic water reservoir and architecture in Jaisalmer",
      badge: "City highlights",
      price: "Request a quote",
      href: "/tours/jaisalmer",
      tiers: [
        {
          name: "Premium",
          price: "Custom quote",
          details: "Discuss a wider city route based on the time you have available.",
          keyPoints: [
            "Explore Jaisalmer landmarks and attractions",
            "Plan a route around your interests",
            "Confirm stops and timing when enquiring",
          ],
        },
        {
          name: "Economy",
          price: "Custom quote",
          details: "Focus on the city sights you most want to see.",
          keyPoints: [
            "Prioritise selected tourist points",
            "Fit the route to your available time",
            "Ask about local transport arrangements",
          ],
        },
        {
          name: "Standard",
          price: "Custom quote",
          details: "Balance Jaisalmer's main attractions with a comfortable pace.",
          keyPoints: [
            "Discover historic landmarks",
            "Choose stops to suit your visit",
            "Confirm the final route before booking",
          ],
        },
      ],
    },
    {
      title: "Stargazing",
      location: "Jaisalmer · Thar Desert",
      description: "Enjoy a quiet desert evening beneath the stars, on its own or paired with dinner or a safari.",
      keyPoints: [
        "Spend an evening beneath the desert sky",
        "Plan stargazing as a standalone experience",
        "Ask about pairing with dinner or a safari",
        "Confirm conditions and availability",
      ],
      gallery: packageImageGalleries.dinnerOnDunes,
      image: photo("photo-1519681393784-d120267933ba"),
      alt: "Night sky over a desert landscape",
      badge: "Night under the stars",
      price: "Request a quote",
      href: "/tours/jaisalmer/experiences/stargazing",
      tiers: [
        {
          name: "Premium",
          price: "Custom quote",
          details: "Plan a quiet desert evening and discuss optional experiences to pair with it.",
          keyPoints: [
            "Spend an evening beneath the desert sky",
            "Ask about pairing with dinner",
            "Confirm location and conditions",
          ],
        },
        {
          name: "Economy",
          price: "Custom quote",
          details: "Enquire about a simple stargazing visit on its own.",
          keyPoints: [
            "Stargazing in a desert setting",
            "Choose a date that suits your trip",
            "Check weather and visibility in advance",
          ],
        },
        {
          name: "Standard",
          price: "Custom quote",
          details: "Discuss combining stargazing with dinner or a safari, subject to availability.",
          keyPoints: [
            "Plan an evening beneath the stars",
            "Ask about dinner or safari combinations",
            "Confirm available timings and conditions",
          ],
        },
      ],
    },
    {
      title: "Dinner on Dunes",
      location: "Jaisalmer · Thar Desert",
      description: "Make an evening of dinner in a desert setting; confirm the venue, menu and transport when you enquire.",
      keyPoints: [
        "Dinner in a desert setting",
        "Confirm the venue and menu",
        "Ask about transport arrangements",
        "Availability depends on your dates",
      ],
      gallery: packageImageGalleries.dinnerOnDunes,
      image: photo("photo-1509316785289-025f5b846b35"),
      alt: "Evening light over the Thar Desert",
      badge: "Desert dining",
      price: "Request a quote",
      href: "/tours/jaisalmer/experiences/stargazing",
      tiers: [
        {
          name: "Premium",
          price: "Custom quote",
          details: "Discuss a private desert-dining plan and confirm the available arrangements.",
          keyPoints: [
            "Dinner in a desert setting",
            "Ask about venue and menu choices",
            "Confirm transport and availability",
          ],
        },
        {
          name: "Economy",
          price: "Custom quote",
          details: "Enquire about a simple dinner plan based on available venues and transport.",
          keyPoints: [
            "Plan an evening meal on the dunes",
            "Confirm the menu before booking",
            "Ask about transport options",
          ],
        },
        {
          name: "Standard",
          price: "Custom quote",
          details: "Balance dining preferences, venue options and travel arrangements.",
          keyPoints: [
            "Discuss suitable desert venues",
            "Choose from available menu options",
            "Confirm timings and transport",
          ],
        },
      ],
    },
    {
      title: "Desert Safari",
      location: "Jaisalmer · Sam Dunes",
      description: "Explore the dunes by jeep or camel, with route, activity duration and desert arrangements tailored to your visit.",
      keyPoints: [
        "Explore the dunes by jeep or camel",
        "Choose a route for your visit",
        "Confirm safari duration",
        "Check arrangements and availability",
      ],
      gallery: packageImageGalleries.camelCaravan,
      image: photo("photo-1509316785289-025f5b846b35"),
      alt: "Jeep and camel safari across the Thar Desert",
      badge: "Safari",
      price: "Request a quote",
      href: "/tours/jaisalmer/experiences/desert-safari",
      tiers: [
        {
          name: "Premium",
          price: "Custom quote",
          details: "Discuss a longer desert safari and tailor the route to your visit.",
          keyPoints: [
            "Explore by jeep or camel",
            "Discuss route and activity duration",
            "Confirm desert arrangements before booking",
          ],
        },
        {
          name: "Economy",
          price: "Custom quote",
          details: "Choose a focused safari option based on your available time.",
          keyPoints: [
            "Select jeep or camel safari options",
            "Ask about available routes",
            "Confirm duration and arrangements",
          ],
        },
        {
          name: "Standard",
          price: "Custom quote",
          details: "Balance safari time and desert exploration around your plans.",
          keyPoints: [
            "Plan a jeep or camel experience",
            "Shape the route around your visit",
            "Check inclusions and availability",
          ],
        },
      ],
    },
    {
      title: "Desert Camping",
      location: "Jaisalmer · Thar Desert",
      description: "Stay close to the dunes with an overnight camp, traditional meals and an evening under the desert sky.",
      keyPoints: [
        "Overnight camp close to the dunes",
        "Ask about traditional meal options",
        "Spend an evening under the desert sky",
        "Confirm facilities and inclusions",
      ],
      gallery: packageImageGalleries.camelCaravan,
      image: photo("photo-1519681393784-d120267933ba"),
      alt: "A desert camp beneath the night sky",
      badge: "Overnight camp",
      price: "Request a quote",
      href: "/tours/jaisalmer/experiences/desert-trekking",
      tiers: [
        {
          name: "Premium",
          price: "Custom quote",
          details: "Discuss an overnight desert camp with the meal and stay arrangements you prefer.",
          keyPoints: [
            "Overnight stay close to the dunes",
            "Ask about traditional meal options",
            "Confirm camp facilities and availability",
          ],
        },
        {
          name: "Economy",
          price: "Custom quote",
          details: "Enquire about essential overnight camping arrangements for your dates.",
          keyPoints: [
            "Plan an overnight desert stay",
            "Confirm meal arrangements",
            "Ask which facilities are included",
          ],
        },
        {
          name: "Standard",
          price: "Custom quote",
          details: "Balance camp arrangements, traditional meals and an evening in the desert.",
          keyPoints: [
            "Stay beneath the desert sky",
            "Discuss traditional meal options",
            "Confirm the itinerary and inclusions",
          ],
        },
      ],
    },
  ],
};

export const featuredPackageSection: PackageSection = {
  id: "tours",
  navLabel: "Featured packages",
  eyebrow: "Find your next journey",
  title: "Rajasthan Tour Packages",
  description: "From a relaxed family escape to a wildlife adventure, discover a journey that speaks to you.",
  packages: [
    {
      title: "A Family Forts & Palaces Trail",
      location: "Jaipur · Jodhpur",
      description: "Mix grand architecture and lively old-town walks, with a comfortable pace for the whole family.",
      image: photo("photo-1477587458883-47145ed94245"),
      alt: "A golden sandstone fort in Rajasthan",
      badge: "Family escape",
      price: "Request a quote",
      gallery: packageImageGalleries.family,
      href: "/packages#family-tours",
    },
    {
      title: "Udaipur Lakeside Escape",
      location: "Udaipur",
      description: "Spend unhurried days around the lake, with historic palaces and atmospheric evenings.",
      image: photo("photo-1567157577867-05ccb1388e66"),
      alt: "Palaces reflected in Lake Pichola, Udaipur",
      badge: "Honeymoon",
      price: "Request a quote",
      gallery: packageImageGalleries.honeymoon,
      href: "/packages#honeymoon",
    },
    {
      title: "Jaisalmer Fort & Thar Desert",
      location: "Jaisalmer · Sam Dunes · Khuri",
      description: "Explore the Golden City, its historic landmarks and the wide-open landscapes of the Thar Desert.",
      image: photo("photo-1509316785289-025f5b846b35"),
      alt: "Golden sand dunes in the Thar Desert",
      badge: "Desert journey",
      price: "From ₹26,400",
      gallery: packageImageGalleries.camelCaravan,
      href: "/tours/jaisalmer",
    },
    {
      title: "Ranthambore Safari & Fort",
      location: "Sawai Madhopur · Ranthambore",
      description: "Pair the region's wildlife landscapes with the history of its dramatic hilltop fort.",
      image: photo("photo-1511497584788-876760111969"),
      alt: "Sunlight filtering through a forest canopy",
      badge: "Wildlife",
      price: "Request a quote",
      href: "/packages#wildlife",
    },
  ],
};

export const packageSections: PackageSection[] = [
  jaisalmerPackageSection,
  {
    id: "exclusives",
    navLabel: "Exclusives",
    eyebrow: "Handpicked journeys",
    title: "Thrillophilia Exclusives - Rajasthan Packages",
    description: "Memorable ways to experience Rajasthan, from storied forts to nights beneath desert skies.",
    packages: [
      { title: "The Royal Rajasthan Circuit", location: "Jaipur · Jodhpur · Udaipur", description: "Discover the character of three celebrated cities, with time to wander beyond the landmarks.", image: photo("photo-1599661046827-dacff0c0f09a"), alt: "Amber Fort and its ornate sandstone architecture", badge: "Royal cities", price: "Request a quote" },
      { title: "Desert Dusk in Jaisalmer", location: "Jaisalmer · Sam Dunes", description: "Pair the Golden City's living fort with wide-open desert horizons and a slower sunset.", image: photo("photo-1509316785289-025f5b846b35"), alt: "Golden sand dunes in the Thar Desert", badge: "Desert escape", price: "From ₹26,400", href: "/tours/jaisalmer" },
      { title: "Lakes, Palaces & Old Streets", location: "Udaipur · Jaipur", description: "A relaxed city-to-city escape shaped around lakeside views and remarkable architecture.", image: photo("photo-1567157577867-05ccb1388e66"), alt: "Udaipur's lakeside palaces at dusk", badge: "Local favourite", price: "Request a quote" },
      { title: "The Blue City & Desert Road", location: "Jodhpur · Jaisalmer", description: "Follow the changing colours of Rajasthan from Jodhpur's old lanes to the edge of the Thar.", image: photo("photo-1477587458883-47145ed94245"), alt: "Golden sandstone architecture in Rajasthan", badge: "City to desert", price: "Request a quote" },
      { title: "Colourful Rajasthan Escape", location: "Jaipur · Pushkar", description: "Combine Jaipur's grand city sights with Pushkar's relaxed streets and local atmosphere.", image: photo("photo-1577083552431-6e5fd01aa342"), alt: "A colourful cultural celebration in Rajasthan", badge: "Culture & colour", price: "Request a quote" },
    ],
  },
  {
    id: "rajasthan-packages",
    navLabel: "Tour packages",
    eyebrow: "The best of Rajasthan",
    title: "Rajasthan Tour Packages",
    description: "Find a starting point for your trip, then make the route your own.",
    packages: [
      { title: "Jaipur Heritage & Bazaars", location: "Jaipur", description: "Explore the Pink City's royal landmarks, old streets and colourful markets at your own pace.", image: photo("photo-1599661046827-dacff0c0f09a"), alt: "Historic fort architecture in Jaipur", badge: "Heritage", price: "Request a quote" },
      { title: "Jaisalmer Fort & Thar Desert", location: "Jaisalmer · Sam Dunes · Khuri", description: "Explore the Golden City, its historic landmarks and the wide-open landscapes of the Thar Desert.", image: photo("photo-1509316785289-025f5b846b35"), alt: "A sweeping view across desert dunes", badge: "4 days", price: "From ₹26,400", href: "/tours/jaisalmer" },
      { title: "Udaipur by the Lakes", location: "Udaipur", description: "Take in the lakeside setting, carved palaces and quieter corners of the City of Lakes.", image: photo("photo-1567157577867-05ccb1388e66"), alt: "Lake Pichola and Udaipur City Palace", badge: "City escape", price: "Request a quote" },
      { title: "Jodhpur Blue City Discovery", location: "Jodhpur · Mehrangarh", description: "See the blue lanes, imposing fort and characterful old quarter of Rajasthan's Blue City.", image: photo("photo-1477587458883-47145ed94245"), alt: "Rajasthan's richly detailed historic architecture", badge: "City discovery", price: "Request a quote" },
      { title: "Pushkar & Ajmer Heritage", location: "Pushkar · Ajmer", description: "Take in the historic sights and distinct local character of two neighbouring destinations.", image: photo("photo-1577083552431-6e5fd01aa342"), alt: "A colourful festival scene in Rajasthan", badge: "Heritage route", price: "Request a quote" },
    ],
  },
  {
    id: "family-tours",
    navLabel: "Family tours",
    eyebrow: "Made for every generation",
    title: "Rajasthan Family Tours",
    description: "Flexible journeys with space for shared discoveries, relaxed stops and everyone's interests.",
    gallery: packageImageGalleries.family,
    packages: [
      { title: "A Family Forts & Palaces Trail", location: "Jaipur · Jodhpur", description: "Mix grand architecture and lively old-town walks, with a comfortable pace for the whole family.", image: photo("photo-1477587458883-47145ed94245"), alt: "Jaisalmer's golden sandstone fort", badge: "Family time", price: "Request a quote" },
      { title: "Udaipur Family Getaway", location: "Udaipur", description: "Enjoy a gentle city break with time by the water, palace visits and plenty of room to pause.", image: photo("photo-1567157577867-05ccb1388e66"), alt: "Udaipur palaces beside Lake Pichola", badge: "Easy pace", price: "Request a quote" },
      { title: "Jaipur Colour & Culture", location: "Jaipur · Amber", description: "A family-friendly introduction to Jaipur's landmarks, local crafts and colourful city life.", image: photo("photo-1599661046827-dacff0c0f09a"), alt: "Amber Fort rising above Jaipur", badge: "Culture", price: "Request a quote" },
      { title: "Desert Days for the Family", location: "Jaisalmer · Thar Desert", description: "Discover the old city and desert landscapes, with a flexible itinerary shaped around your family.", image: photo("photo-1509316785289-025f5b846b35"), alt: "A wide view over Rajasthan's desert dunes", badge: "Open-air adventure", price: "Request a quote" },
      { title: "A Colourful Pushkar Visit", location: "Pushkar", description: "Explore Pushkar's inviting streets, local colour and nearby sights at an easy family pace.", image: photo("photo-1577083552431-6e5fd01aa342"), alt: "Traditional colours at a Rajasthan gathering", badge: "Local discovery", price: "Request a quote" },
    ],
  },
  {
    id: "honeymoon",
    navLabel: "Honeymoon",
    eyebrow: "A little more romance",
    title: "Rajasthan Honeymoon",
    description: "Palace-city evenings, lakeside mornings and private moments along the way.",
    gallery: packageImageGalleries.honeymoon,
    packages: [
      { title: "Udaipur Lakeside Escape", location: "Udaipur", description: "Spend unhurried days around the lake, with historic palaces and atmospheric evenings.", image: photo("photo-1567157577867-05ccb1388e66"), alt: "Romantic lakeside view in Udaipur", badge: "Lakeside", price: "Request a quote" },
      { title: "A Royal Stay in Jaipur", location: "Jaipur · Amber", description: "Celebrate together among Jaipur's grand architecture, intimate courtyards and storied streets.", image: photo("photo-1599661046827-dacff0c0f09a"), alt: "Ornate sandstone details at Amber Fort", badge: "Heritage stay", price: "Request a quote" },
      { title: "Desert Nights for Two", location: "Jaisalmer · Thar Desert", description: "Find a quieter side of the desert, with time for the old city and sunset over the dunes.", image: photo("photo-1509316785289-025f5b846b35"), alt: "Sunset light over the Thar Desert", badge: "Desert escape", price: "Request a quote" },
      { title: "Jodhpur in the Golden Hour", location: "Jodhpur", description: "Take in the Blue City's historic skyline and winding lanes at your own unhurried pace.", image: photo("photo-1477587458883-47145ed94245"), alt: "Historic sandstone architecture in evening light", badge: "City romance", price: "Request a quote" },
      { title: "A Celebration in Pushkar", location: "Pushkar · Ajmer", description: "Share a change of pace among Pushkar's historic streets and the surrounding Aravalli scenery.", image: photo("photo-1577083552431-6e5fd01aa342"), alt: "Festive colours and traditions in Rajasthan", badge: "A shared escape", price: "Request a quote" },
    ],
  },
  {
    id: "best-deals",
    navLabel: "Best deals",
    eyebrow: "Short on time, rich in stories",
    title: "Rajasthan Best Deals",
    description: "Shorter escapes and flexible itineraries to help you make the most of your time away.",
    packages: [
      { title: "Jaipur City Break", location: "Jaipur", description: "Make the most of a short stay with the Pink City's signature sights and local character.", image: photo("photo-1599661046827-dacff0c0f09a"), alt: "Jaipur's historic hilltop fort", badge: "Short break", price: "Request a quote" },
      { title: "Jaisalmer Golden Escape", location: "Jaisalmer · Sam Dunes", description: "A focused desert-city journey through Jaisalmer's historic heart and the nearby dunes.", image: photo("photo-1509316785289-025f5b846b35"), alt: "Desert dunes outside Jaisalmer", badge: "Desert break", price: "From ₹26,400", href: "/tours/jaisalmer" },
      { title: "Pushkar Weekend", location: "Pushkar · Ajmer", description: "A change of pace among Pushkar's lakeside lanes, bazaars and nearby historic sights.", image: photo("photo-1577083552431-6e5fd01aa342"), alt: "Colourful celebration in Rajasthan", badge: "Weekend", price: "Request a quote" },
      { title: "Udaipur City Escape", location: "Udaipur", description: "Enjoy a compact visit to the City of Lakes, with time for palaces and the waterfront.", image: photo("photo-1567157577867-05ccb1388e66"), alt: "Historic palaces along Udaipur's lakeside", badge: "Easy city break", price: "Request a quote" },
      { title: "Jaipur & Amber Highlights", location: "Jaipur · Amber", description: "A flexible short escape that brings together Jaipur's landmark sights and old-city atmosphere.", image: photo("photo-1477587458883-47145ed94245"), alt: "A Rajasthan fort and its surrounding landscape", badge: "City highlights", price: "Request a quote" },
    ],
  },
  {
    id: "group-tours",
    navLabel: "Group tours",
    eyebrow: "Good company, great journeys",
    title: "Rajasthan Group Tours",
    description: "Share the road through royal cities, lively markets and the landscapes in between.",
    gallery: packageImageGalleries.bookingGroup,
    packages: [
      { title: "The Rajasthan Grand Route", location: "Jaipur · Jodhpur · Udaipur", description: "A city-to-city route for groups who want to see Rajasthan's celebrated heritage together.", image: photo("photo-1599661046827-dacff0c0f09a"), alt: "Rajasthan fort framed by arched stonework", badge: "City circuit", price: "Request a quote" },
      { title: "Jaisalmer Desert Gathering", location: "Jaisalmer · Thar Desert", description: "Bring your group together for fort lanes, desert scenery and a memorable change of pace.", image: photo("photo-1509316785289-025f5b846b35"), alt: "Wide-open Thar Desert landscape", badge: "Desert group", price: "Request a quote" },
      { title: "Blue City to Lake City", location: "Jodhpur · Udaipur", description: "Travel between two distinctive cities, with time for their old quarters and local stories.", image: photo("photo-1567157577867-05ccb1388e66"), alt: "Palaces on the water in Udaipur", badge: "Shared journey", price: "Request a quote" },
      { title: "Rajasthan Heritage Together", location: "Jaipur · Pushkar · Jodhpur", description: "Build a shared itinerary around the places, heritage and experiences your group enjoys most.", image: photo("photo-1577083552431-6e5fd01aa342"), alt: "A lively gathering celebrating Rajasthan's culture", badge: "Culture trip", price: "Request a quote" },
      { title: "Fort Cities & Desert Skies", location: "Jodhpur · Jaisalmer", description: "Pair two distinctive desert-edge cities on a flexible group journey through western Rajasthan.", image: photo("photo-1477587458883-47145ed94245"), alt: "Golden fort architecture in western Rajasthan", badge: "Western Rajasthan", price: "Request a quote" },
    ],
  },
  {
    id: "wildlife",
    navLabel: "Wildlife",
    eyebrow: "Beyond the city walls",
    title: "Rajasthan Wildlife",
    description: "Explore the state's varied habitats and wildlife areas with time and care.",
    packages: [
      { title: "Ranthambore Safari & Fort", location: "Sawai Madhopur · Ranthambore", description: "Pair the region's wildlife landscapes with the history of its dramatic hilltop fort.", image: photo("photo-1511497584788-876760111969"), alt: "Sunlight filtering through a forest canopy", badge: "Safari country", price: "Request a quote" },
      { title: "Bharatpur Birding Escape", location: "Bharatpur · Keoladeo", description: "Discover a celebrated wetland landscape and its rich birdlife with a slower, nature-led visit.", image: photo("photo-1474511320723-9a56873867b5"), alt: "Wildlife in a natural habitat", badge: "Birdwatching", price: "Request a quote" },
      { title: "Sariska & Alwar Outdoors", location: "Alwar · Sariska", description: "Explore the rugged Aravalli landscape, local heritage and the protected forest region.", image: photo("photo-1448375240586-882707db888b"), alt: "A forest path through the Aravalli landscape", badge: "Nature escape", price: "Request a quote" },
      { title: "Desert Wildlife & Open Landscapes", location: "Jaisalmer · Desert National Park", description: "Discover the distinctive desert ecosystem and its open landscapes with a locally guided visit.", image: photo("photo-1509316785289-025f5b846b35"), alt: "Open desert landscape near Jaisalmer", badge: "Desert nature", price: "Request a quote" },
      { title: "Keoladeo Nature & Heritage", location: "Bharatpur · Deeg", description: "Combine a nature-focused visit around Bharatpur with the historic sights of the surrounding region.", image: photo("photo-1448375240586-882707db888b"), alt: "A quiet tree-lined nature trail", badge: "Nature & history", price: "Request a quote" },
    ],
  },
];
