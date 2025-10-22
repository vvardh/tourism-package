const SouthCitiesData = {
  "Kerala": [
    {
      name: "Munnar",
      description:
        "Munnar is a hill station in Kerala famous for its tea plantations, lush valleys, and cool climate.",
      images: [
        "https://images.pexels.com/photos/167706/pexels-photo-167706.jpeg",
        "https://images.pexels.com/photos/604324/pexels-photo-604324.jpeg",
      ],
      carouselTexts: ["Rolling tea estates", "Morning mist over the hills"],
      weatherLocation: "Munnar,IN",
      price: { adults: 1400, children: 700 },
      highlights: ["Tea plantations", "Mattupetty Dam", "Eravikulam National Park"],
      itinerary: [
        "Day 1: Visit tea estates and museum",
        "Day 2: Explore Mattupetty Dam & park",
      ],
      reviews: [
        { user: "Suresh", comment: "Breathtaking scenery!" },
        { user: "Divya", comment: "Perfect romantic destination." },
      ],
    },
    {
      name: "Alleppey",
      description:
        "Known as the Venice of the East, Alleppey is famous for its houseboats, lagoons, and backwaters.",
      images: [
        "https://images.pexels.com/photos/167684/pexels-photo-167684.jpeg",
        "https://images.pexels.com/photos/417173/pexels-photo-417173.jpeg",
      ],
      carouselTexts: [
        "Houseboats floating on tranquil waters",
        "Sunset views from the backwaters",
      ],
      weatherLocation: "Alleppey,IN",
      price: { adults: 1800, children: 900 },
      highlights: ["Backwater cruise", "Local seafood", "Beaches"],
      itinerary: [
        "Day 1: Cruise on houseboat with lunch",
        "Day 2: Visit beaches and markets",
      ],
      reviews: [
        { user: "Kiran", comment: "Mesmerizing and peaceful!" },
        { user: "Lakshmi", comment: "Loved the backwater experience!" },
      ],
    },
  ],

  "Tamil Nadu": [
    {
      name: "Chennai",
      description:
        "Chennai, the capital of Tamil Nadu, is known for its beaches, temples, and vibrant culture.",
      images: [
        "https://images.pexels.com/photos/33283/pexels-photo.jpg",
        "https://images.pexels.com/photos/145939/pexels-photo-145939.jpeg",
      ],
      carouselTexts: ["Marina Beach waves", "Historic Kapaleeshwarar Temple"],
      weatherLocation: "Chennai,IN",
      price: { adults: 1300, children: 650 },
      highlights: [
        "Marina Beach sunrise",
        "Kapaleeshwarar Temple visit",
        "Local South Indian cuisine",
      ],
      itinerary: [
        "Day 1: Marina Beach and city exploration",
        "Day 2: Cultural and temple tour",
      ],
      reviews: [
        { user: "Anita", comment: "Warm and welcoming people!" },
        { user: "Ravi", comment: "Loved the beach vibes." },
      ],
    },
    {
      name: "Madurai",
      description:
        "Madurai, one of the oldest cities in India, is renowned for the Meenakshi Temple and its rich heritage.",
      images: [
        "https://images.pexels.com/photos/175772/pexels-photo-175772.jpeg",
        "https://images.pexels.com/photos/235999/pexels-photo-235999.jpeg",
      ],
      carouselTexts: ["Majestic Meenakshi Temple", "Night view of temple towers"],
      weatherLocation: "Madurai,IN",
      price: { adults: 1200, children: 600 },
      highlights: ["Meenakshi Temple", "Thirumalai Nayakar Mahal", "Local cuisine"],
      itinerary: [
        "Day 1: Visit Meenakshi Temple and local bazaar",
        "Day 2: Explore historical monuments",
      ],
      reviews: [
        { user: "Sathish", comment: "Spiritual and historical experience." },
        { user: "Priya", comment: "The temple architecture is magnificent!" },
      ],
    },
  ],
};

export default SouthCitiesData;
