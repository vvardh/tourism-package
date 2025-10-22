const destinationsData = [
  // 🌄 Adventure
  {
    id: "adventure-rishikesh",
    category: "Adventure",
    city: "Rishikesh",
    description:
      "Experience white-water rafting, bungee jumping, and trekking in the scenic Ganges Valley.",
    images: [
      {
        url: "https://images.unsplash.com/photo-1571047399553-0e8de4c6e7f5?auto=format&fit=crop&w=800&q=80",
        text: "Rafting on the Ganges",
      },
      {
        url: "https://images.unsplash.com/photo-1595526114031-c5d66f7de5a2?auto=format&fit=crop&w=800&q=80",
        text: "Bungee Jumping",
      },
    ],
    price: {
      adult: 12000,
      child: 8000,
    },
    schedule: [
      "Day 1: Arrival and Ganga Aarti",
      "Day 2: Rafting and local sightseeing",
      "Day 3: Trekking and adventure sports",
    ],
    highlights: ["Rafting", "Bungee Jumping", "Yoga on the banks of Ganges"],
  },
  {
    id: "adventure-ladakh",
    category: "Adventure",
    city: "Ladakh",
    description:
      "Ride through high mountain passes, camp under stars, and explore Pangong Lake and Nubra Valley.",
    images: [
      {
        url: "https://images.unsplash.com/photo-1627556704302-624fc8d0b81f?auto=format&fit=crop&w=800&q=80",
        text: "Pangong Lake",
      },
      {
        url: "https://images.unsplash.com/photo-1588436706487-9d55d73a39e3?auto=format&fit=crop&w=800&q=80",
        text: "Mountain pass adventure",
      },
    ],
    price: {
      adult: 25000,
      child: 17000,
    },
    schedule: [
      "Day 1: Arrival in Leh",
      "Day 2: Local sightseeing in Leh",
      "Day 3: Pangong Lake tour",
      "Day 4: Nubra Valley adventure",
    ],
    highlights: ["Pangong Lake", "Nubra Valley", "High-altitude trekking"],
  },

  // 🌴 Leisure
  {
    id: "leisure-goa",
    category: "Leisure",
    city: "Goa",
    description:
      "Relax on sun-kissed beaches, enjoy seafood, and experience vibrant nightlife.",
    images: [
      {
        url: "https://images.unsplash.com/photo-1589308078059-be1415eab4c3?auto=format&fit=crop&w=800&q=80",
        text: "Goa Beach Sunset",
      },
      {
        url: "https://images.unsplash.com/photo-1590432863303-17c7ce83d6a3?auto=format&fit=crop&w=800&q=80",
        text: "Beachside shacks",
      },
    ],
    price: {
      adult: 15000,
      child: 10000,
    },
    schedule: [
      "Day 1: Arrival and beach relaxation",
      "Day 2: Explore North Goa beaches and nightlife",
      "Day 3: South Goa leisure and departure",
    ],
    highlights: ["Beaches", "Nightlife", "Seafood"],
  },
  {
    id: "leisure-munnar",
    category: "Leisure",
    city: "Munnar",
    description:
      "Sip tea in lush plantations and enjoy misty mornings in Kerala’s serene hill station.",
    images: [
      {
        url: "https://images.unsplash.com/photo-1604933835317-3d50cc2b9b64?auto=format&fit=crop&w=800&q=80",
        text: "Tea plantations",
      },
      {
        url: "https://images.unsplash.com/photo-1603627671004-0a3e0d5e9d08?auto=format&fit=crop&w=800&q=80",
        text: "Misty hills",
      },
    ],
    price: {
      adult: 14000,
      child: 9000,
    },
    schedule: [
      "Day 1: Arrival and local sightseeing",
      "Day 2: Tea plantation tour and nature walks",
      "Day 3: Leisure and departure",
    ],
    highlights: ["Tea plantations", "Nature walks", "Scenic viewpoints"],
  },

  // 💞 Honeymoon
  {
    id: "honeymoon-udaipur",
    category: "Honeymoon",
    city: "Udaipur",
    description:
      "Sail on Lake Pichola and explore royal palaces and romantic gardens in the City of Lakes.",
    images: [
      {
        url: "https://images.unsplash.com/photo-1601944177325-f77b3b50b9a2?auto=format&fit=crop&w=800&q=80",
        text: "Lake Pichola",
      },
      {
        url: "https://images.unsplash.com/photo-1606788075768-04a4a3d4c0fb?auto=format&fit=crop&w=800&q=80",
        text: "City Palace",
      },
    ],
    price: {
      adult: 18000,
      child: 12000,
    },
    schedule: [
      "Day 1: Arrival and sunset boat ride",
      "Day 2: City Palace and local sightseeing",
      "Day 3: Leisure and departure",
    ],
    highlights: ["Lake Pichola", "City Palace", "Romantic sunsets"],
  },
  {
    id: "honeymoon-kerala",
    category: "Honeymoon",
    city: "Kerala Backwaters",
    description:
      "Cruise through tranquil backwaters on luxury houseboats surrounded by coconut palms.",
    images: [
      {
        url: "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=800&q=80",
        text: "Houseboat cruise",
      },
      {
        url: "https://images.unsplash.com/photo-1603720708375-b9ebfb59b38b?auto=format&fit=crop&w=800&q=80",
        text: "Backwater views",
      },
    ],
    price: {
      adult: 20000,
      child: 13000,
    },
    schedule: [
      "Day 1: Arrival and backwater cruise",
      "Day 2: Explore local villages",
      "Day 3: Leisure and departure",
    ],
    highlights: ["Houseboats", "Backwaters", "Village visits"],
  },

  // 🕉 Religious
  {
    id: "religious-varanasi",
    category: "Religious",
    city: "Varanasi",
    description:
      "Witness Ganga Aarti and experience the spiritual aura of one of the oldest cities in the world.",
    images: [
      {
        url: "https://images.unsplash.com/photo-1629057438709-6b7b9ce7cc73?auto=format&fit=crop&w=800&q=80",
        text: "Ganga Aarti",
      },
      {
        url: "https://images.unsplash.com/photo-1593245513824-c8f1cb61f856?auto=format&fit=crop&w=800&q=80",
        text: "Ghats at sunrise",
      },
    ],
    price: {
      adult: 13000,
      child: 8500,
    },
    schedule: [
      "Day 1: Arrival and evening Ganga Aarti",
      "Day 2: Local sightseeing and boat ride",
      "Day 3: Temple visits and departure",
    ],
    highlights: ["Ganga Aarti", "Temple visits", "Spiritual walk"],
  },
  {
    id: "religious-amritsar",
    category: "Religious",
    city: "Amritsar",
    description:
      "Visit the Golden Temple and experience the serene devotion at its sacred corridors.",
    images: [
      {
        url: "https://images.unsplash.com/photo-1626885779855-c4c9b7f3a81f?auto=format&fit=crop&w=800&q=80",
        text: "Golden Temple",
      },
      {
        url: "https://images.unsplash.com/photo-1626902011483-fd0c6f9fa0df?auto=format&fit=crop&w=800&q=80",
        text: "Evening view",
      },
    ],
    price: {
      adult: 14000,
      child: 9500,
    },
    schedule: [
      "Day 1: Arrival and Golden Temple visit",
      "Day 2: Jallianwala Bagh and local market",
      "Day 3: Departure",
    ],
    highlights: ["Golden Temple", "Historical sites", "Local culture"],
  },

  // 💼 Corporate
  {
    id: "corporate-bengaluru",
    category: "Corporate",
    city: "Bengaluru",
    description:
      "Team retreats and corporate meetings in modern resorts combined with city exploration.",
    images: [
      {
        url: "https://images.unsplash.com/photo-1596217820773-8b6b9da5199b?auto=format&fit=crop&w=800&q=80",
        text: "City view",
      },
      {
        url: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=800&q=80",
        text: "Resort meeting",
      },
    ],
    price: {
      adult: 22000,
      child: 15000,
    },
    schedule: [
      "Day 1: Arrival and welcome session",
      "Day 2: Team-building activities",
      "Day 3: Corporate workshops and departure",
    ],
    highlights: ["Workshops", "Team activities", "Modern resorts"],
  },
  {
    id: "corporate-coorg",
    category: "Corporate",
    city: "Coorg",
    description:
      "Relax with your team in lush coffee estates and serene resorts while working remotely.",
    images: [
      {
        url: "https://images.unsplash.com/photo-1614676473111-3b1e3b77a714?auto=format&fit=crop&w=800&q=80",
        text: "Coffee estate",
      },
      {
        url: "https://images.unsplash.com/photo-1614676460004-07c81f6d1481?auto=format&fit=crop&w=800&q=80",
        text: "Resort retreat",
      },
    ],
    price: {
      adult: 21000,
      child: 14500,
    },
    schedule: [
      "Day 1: Arrival and coffee plantation tour",
      "Day 2: Team bonding activities",
      "Day 3: Departure",
    ],
    highlights: ["Coffee estates", "Team bonding", "Serene resorts"],
  },
];

export default destinationsData;
