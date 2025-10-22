const NorthCitiesData = {
  "Jammu and Kashmir": [
    {
      name: "Srinagar",
      description:
        "Srinagar, the summer capital of Jammu and Kashmir, is known for its beautiful gardens, houseboats, and the tranquil Dal Lake.",
      images: [
        "https://images.pexels.com/photos/1525041/pexels-photo-1525041.jpeg",
        "https://images.pexels.com/photos/1586070/pexels-photo-1586070.jpeg",
        "https://images.pexels.com/photos/208805/pexels-photo-208805.jpeg",
      ],
      carouselTexts: [
        "Serene Dal Lake with floating houseboats",
        "Shikara rides through the misty waters",
        "The Mughal Gardens in full bloom",
      ],
      weatherLocation: "Srinagar,IN",
      price: { adults: 1500, children: 800 },
      highlights: [
        "Shikara rides on Dal Lake",
        "Visit Mughal Gardens",
        "Local Kashmiri cuisine",
      ],
      itinerary: [
        "Day 1: Morning – Dal Lake, Afternoon – Mughal Gardens, Evening – Local markets",
        "Day 2: Morning – Gulmarg excursion, Afternoon – Return to Srinagar",
      ],
      reviews: [
        { user: "Aarav", comment: "Peaceful and breathtaking!" },
        { user: "Meera", comment: "An unforgettable experience." },
      ],
    },
    {
      name: "Leh",
      description:
        "Leh is a high-desert city in the Himalayas, known for its Buddhist monasteries and adventure tourism.",
      images: [
        "https://images.pexels.com/photos/414171/pexels-photo-414171.jpeg",
        "https://images.pexels.com/photos/237272/pexels-photo-237272.jpeg",
      ],
      carouselTexts: ["Monasteries in the Himalayas", "Adventure and scenic beauty"],
      weatherLocation: "Leh,IN",
      price: { adults: 2000, children: 1000 },
      highlights: ["Pangong Lake", "Thiksey Monastery", "Magnetic Hill"],
      itinerary: [
        "Day 1: Visit monasteries and Leh Palace",
        "Day 2: Pangong Lake excursion",
      ],
      reviews: [
        { user: "Ravi", comment: "Adventure at its best!" },
        { user: "Anjali", comment: "Loved the monastery vibes." },
      ],
    },
  ],

  Punjab: [
    {
      name: "Amritsar",
      description:
        "Amritsar, the spiritual center of Sikhism, is home to the Golden Temple and the historic Jallianwala Bagh.",
      images: [
        "https://images.pexels.com/photos/460376/pexels-photo-460376.jpeg",
        "https://images.pexels.com/photos/466675/pexels-photo-466675.jpeg",
      ],
      carouselTexts: [
        "Golden Temple shining under lights",
        "Peaceful reflections on the sacred lake",
      ],
      weatherLocation: "Amritsar,IN",
      price: { adults: 1200, children: 600 },
      highlights: [
        "Golden Temple visit",
        "Wagah Border ceremony",
        "Jallianwala Bagh memorial",
      ],
      itinerary: [
        "Day 1: Visit Golden Temple and local food markets",
        "Day 2: Attend Wagah Border ceremony",
      ],
      reviews: [
        { user: "Harpreet", comment: "A soulful experience!" },
        { user: "Simran", comment: "Loved the energy at the Wagah Border." },
      ],
    },
    {
      name: "Chandigarh",
      description:
        "Chandigarh is a modern planned city famous for its clean architecture, gardens, and the Rock Garden.",
      images: [
        "https://images.pexels.com/photos/457937/pexels-photo-457937.jpeg",
        "https://images.pexels.com/photos/459225/pexels-photo-459225.jpeg",
      ],
      carouselTexts: [
        "Beautiful Rock Garden art",
        "Boating in Sukhna Lake at sunset",
      ],
      weatherLocation: "Chandigarh,IN",
      price: { adults: 1000, children: 500 },
      highlights: [
        "Rock Garden",
        "Sukhna Lake boating",
        "Sector 17 shopping",
      ],
      itinerary: [
        "Day 1: Visit Rock Garden & Sukhna Lake",
        "Day 2: Explore shopping centers and museums",
      ],
      reviews: [
        { user: "Rajesh", comment: "Clean, green, and peaceful!" },
        { user: "Neha", comment: "Perfect weekend getaway." },
      ],
    },
  ],
};

export default NorthCitiesData;
