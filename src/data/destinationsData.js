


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
        url: "https://www.ragaontheganges.com/assets/img/rafting-big.jpg",
        text: "Rafting on the Ganges",
      },
      {
        url: "https://media1.thrillophilia.com/filestore/1uooquhrf3i4xstntlwmv7uuxxxt_HimalayanBungee7.jpg?w=400&dpr=2",
        text: "Bungee Jumping",
      },
    ],
    cardImage: "https://images.pexels.com/photos/32513198/pexels-photo-32513198.jpeg",
    price: { adult: 12000, child: 8000 },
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
        url: "https://www.tourmyindia.com/states/ladakh/imagess/pangong-lake-ladakh3.jpg",
        text: "Pangong Lake",
      },
      {
        url: "https://www.lehladakhindia.com/wp-content/uploads/2019/01/pangong-lake-2-1.jpg",
        text: "Mountain pass adventure",
      },
    ],
    cardImage:"https://img.freepik.com/free-photo/confluence-indus-zanskar-rivers-leh-ladakh-india_1150-11112.jpg?semt=ais_hybrid&w=740&q=80",
    price: { adult: 25000, child: 17000 },
    schedule: [
      "Day 1: Arrival in Leh",
      "Day 2: Local sightseeing in Leh",
      "Day 3: Pangong Lake tour",
      "Day 4: Nubra Valley adventure",
    ],
    highlights: ["Pangong Lake", "Nubra Valley", "High-altitude trekking"],
  },
  {
    id: "adventure-manali",
    category: "Adventure",
    city: "Manali",
    description:
      "Thrilling paragliding, snow adventures, and majestic Himalayan viewpoints.",
    images: [
      {
        url: "https://media2.thrillophilia.com/images/photos/000/083/061/original/1464338041_183128172_80e060c6cf_o.jpg?w=753&h=450&dpr=1.5",
        text: "Paragliding in Solang Valley",
      },
      {
        url: "https://www.tripsavvy.com/thmb/ZDRQXV-PiFDTFZu4x22mZkYuw9s=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/GettyImages-930881934-5ae56fe48023b90036464e72.jpg",
        text: "Snow mountains",
      },
    ],
   cardImage: "https://images.pexels.com/photos/5205555/pexels-photo-5205555.jpeg",
    price: { adult: 16000, child: 11000 },
    schedule: [
      "Day 1: Arrival and mall road",
      "Day 2: Solang Valley adventures",
      "Day 3: Snow activities in Rohtang",
    ],
    highlights: ["Paragliding", "Snow skiing", "Himalayan views"],
  },
  {
    id: "adventure-andaman",
    category: "Adventure",
    city: "Andaman",
    description:
      "Dive underwater and swim with colorful marine life in tropical waters.",
    images: [
      {
        url: "https://cdn.experienceandamans.com/images/best-reef-in-andaman-for-scuba-diving.jpg",
        text: "Scuba diving",
      },
      {
        url: "https://www.andamantourism.org/wp-content/uploads/2024/06/coral-reefs-of-andaman.jpg",
        text: "Coral reefs",
      },
    ],
   cardImage: "https://images.pexels.com/photos/10671403/pexels-photo-10671403.jpeg",
    price: { adult: 27000, child: 19500 },
    schedule: [
      "Day 1: Arrival",
      "Day 2: Scuba diving and marine walk",
      "Day 3: Beach adventure and departure",
    ],
    highlights: ["Scuba Diving", "Snorkeling", "Marine life"],
  },
  {
    id: "adventure-auli",
    category: "Adventure",
    city: "Auli",
    description:
      "Ski through snow-filled slopes and soak in jaw-dropping Himalayan views.",
    images: [
      {
        url: "https://www.auliskiing.in/Auli-Skiing-Snowboarding/auli-ski/Auliski/skiinghimalayaauli.jpg",
        text: "Skiing slopes",
      },
      {
        url: "https://natureholidaystravel.com/wp-content/uploads/2022/02/auli.jpg",
        text: "Himalayan ski resort",
      },
    ],
   cardImage:  "https://images.pexels.com/photos/9963746/pexels-photo-9963746.jpeg",
    price: { adult: 19000, child: 13000 },
    schedule: [
      "Day 1: Arrival and skiing lessons",
      "Day 2: Mountain cable ride",
      "Day 3: Explore snow valleys and departure",
    ],
    highlights: ["Skiing", "Cable car", "Snow trekking"],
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
        url: "https://t4.ftcdn.net/jpg/03/20/00/21/360_F_320002102_Mtgit9EEEutS4yq3A7kl2pGb4VKO6IQI.jpg",
        text: "Goa Beach Sunset",
      },
      {
        url: "https://images.indianexpress.com/2025/03/beach-shacks.png",
        text: "Beachside shacks",
      },
    ],
    cardImage:  "https://images.squarespace-cdn.com/content/v1/58727f33b3db2b7cc845c62a/899d06d0-2be2-452f-9b8c-881f4674eae3/is+goa+india+worth+visiting",
    price: { adult: 15000, child: 10000 },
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
        url: "https://media01.stockfood.com/largepreviews/MjE4MzU5MTcwMg==/70438442-Tea-plantation-Munnar-Kerala-India.jpg",
        text: "Tea plantations",
      },
      {
        url: "https://img.etimg.com/thumb/msid-120760781,width-640,height-480,imgsize-2174751,resizemode-4/munnar-misty-hills-and-endless-tea-gardens.jpg",
        text: "Misty hills",
      },
    ],
      cardImage:  "https://images.pexels.com/photos/770635/pexels-photo-770635.jpeg",
    price: { adult: 14000, child: 9000 },
    schedule: [
      "Day 1: Arrival and local sightseeing",
      "Day 2: Tea plantation tour and nature walks",
      "Day 3: Leisure and departure",
    ],
    highlights: ["Tea plantations", "Nature walks", "Scenic viewpoints"],
  },
  {
    id: "leisure-jaipur",
    category: "Leisure",
    city: "Jaipur",
    description:
      "Explore majestic forts, traditional shopping, and Rajasthani flavors in the Pink City.",
    images: [
      {
        url: "https://s7ap1.scene7.com/is/image/incredibleindia/amber-fort-jaipur-rajasthan-2-attr-hero?qlt=82&ts=1742167219628",
        text: "Amber Fort",
      },
      {
        url: "https://s7ap1.scene7.com/is/image/incredibleindia/city-palace-jaipur-rajasthan-1?qlt=82&ts=1742164664970",
        text: "City Palace",
      },
    ],
      cardImage:  "https://images.pexels.com/photos/34452432/pexels-photo-34452432.jpeg",
    price: { adult: 13500, child: 9500 },
    schedule: [
      "Day 1: Arrival and Hawa Mahal",
      "Day 2: Forts and traditional shopping",
      "Day 3: Food tour and departure",
    ],
    highlights: ["Forts", "Shopping", "Culture"],
  },
  {
    id: "leisure-ooty",
    category: "Leisure",
    city: "Ooty",
    description:
      "Cruise on lakes and get lost in gardens of the Queen of Hill Stations.",
    images: [
      {
        url: "https://d2rdhxfof4qmbb.cloudfront.net/wp-content/uploads/2024/05/ooty-lake.jpg",
        text: "Ooty Lake",
      },
      {
        url: "https://s7ap1.scene7.com/is/image/incredibleindia/rose-garden-ooty-tamil-nadu-2-attr-hero?qlt=82&ts=1751459183431",
        text: "Botanical Gardens",
      },
    ],
      cardImage:  "https://images.pexels.com/photos/5330349/pexels-photo-5330349.jpeg",
    price: { adult: 13000, child: 8500 },
    schedule: [
      "Day 1: Arrival and boathouse visit",
      "Day 2: Tea garden and train ride",
      "Day 3: Local sightseeing and departure",
    ],
    highlights: ["Boating", "Gardens", "Toy train"],
  },
  {
    id: "leisure-pondicherry",
    category: "Leisure",
    city: "Pondicherry",
    description:
      "Calm beaches and French architecture in a Mediterranean-flavored Indian town.",
    images: [
      {
        url: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/15/f6/80/ec/img-20181109-114211-hdr.jpg?w=900&h=-1&s=1",
        text: "Rock Beach",
      },
      {
        url: "https://travelmax.in/wp-content/uploads/2023/09/Feature_Image_French_Colony.jpg",
        text: "French Town",
      },
    ],
    cardImage: "https://images.pexels.com/photos/31297190/pexels-photo-31297190.jpeg",
    price: { adult: 12500, child: 8500 },
    schedule: [
      "Day 1: Arrival and beaches",
      "Day 2: Auroville and French colony visit",
      "Day 3: Leisure and departure",
    ],
    highlights: ["Beaches", "French colony", "Cafes"],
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
        url: "https://s7ap1.scene7.com/is/image/incredibleindia/lake-pichola-udaipur-rajasthan-2-attr-hero?qlt=82&ts=1742161994371",
        text: "Lake Pichola",
      },
      {
        url: "https://s7ap1.scene7.com/is/image/incredibleindia/city-palace-udaipur-rajasthan-7-musthead-hero?qlt=82&ts=1742177518944",
        text: "City Palace",
      },
    ],
    cardImage: "https://images.pexels.com/photos/34440007/pexels-photo-34440007.jpeg",
    price: { adult: 18000, child: 12000 },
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
        url: "https://www.pembrokestays.com/assets/images/villa/kerala-boat-house-india-vacationz.webp",
        text: "Houseboat cruise",
      },
      {
        url: "https://www.summitsafari.com/assets/img/tour-gal/best-of-kerala-backwaters-hill-stations-and-beach-tour-india/best-of-kerala-backwater-hill-stations-and-beach-tour-india-1.jpg",
        text: "Backwater views",
      },
    ],
    cardImage: "https://images.pexels.com/photos/33249971/pexels-photo-33249971.jpeg",
    price: { adult: 20000, child: 13000 },
    schedule: [
      "Day 1: Arrival and backwater cruise",
      "Day 2: Explore local villages",
      "Day 3: Leisure and departure",
    ],
    highlights: ["Houseboats", "Backwaters", "Village visits"],
  },
  {
    id: "honeymoon-shimla",
    category: "Honeymoon",
    city: "Shimla",
    description:
      "Snowy romance, mall walks, and dreamy viewpoints in Himachal’s capital.",
    images: [
      {
        url: "https://clubmahindra.gumlet.io/blog/media/section_images/shuttersto-1a47b83e6a03271.jpg?w=376&dpr=2.6",
        text: "Snowy hill romance",
      },
      {
        url: "https://s7ap1.scene7.com/is/image/incredibleindia/the-mall-road-shimla-himachal-pradesh-3-attr-hero?qlt=82&ts=1742177571287",
        text: "Mall Road sunset",
      },
    ],
     cardImage: "https://images.pexels.com/photos/1178525/pexels-photo-1178525.jpeg",
    price: { adult: 17500, child: 11500 },
    schedule: [
      "Day 1: Arrival and Ridge walk",
      "Day 2: Kufri and adventure park",
      "Day 3: Local sightseeing and departure",
    ],
    highlights: ["Snow views", "Mall Road", "Colonial charm"],
  },
  {
    id: "honeymoon-andaman",
    category: "Honeymoon",
    city: "Andaman Islands",
    description:
      "Experience candle-lit beach dinners and romantic walks by turquoise waters.",
    images: [
      {
        url: "https://www.andamanislands.com/uploads/andamanislands/blog/main/605db0a47b553199_andaman-and-nicobar-islands.jpg",
        text: "Couple on the beach",
      },
      {
        url: "https://static2.tripoto.com/media/filter/tst/img/563652/TripDocument/1541121041_chidya_sunset3.jpg",
        text: "Tropical sunset",
      },
    ],
     cardImage: "https://images.pexels.com/photos/30658207/pexels-photo-30658207.jpeg",
    price: { adult: 26000, child: 18500 },
    schedule: [
      "Day 1: Arrival and private dinner",
      "Day 2: Coral beach walk",
      "Day 3: Leisure and departure",
    ],
    highlights: ["Private dinner", "Coral beaches", "Sunsets"],
  },
  {
    id: "honeymoon-gangtok",
    category: "Honeymoon",
    city: "Gangtok",
    description:
      "Romantic lakes, Kanchenjunga peaks, and dreamy monasteries in Sikkim’s paradise.",
    images: [
      {
        url: "https://s7ap1.scene7.com/is/image/incredibleindia/tsomgo-lake-gangtok-sikkim-1-attr-hero?qlt=82&ts=1742160335690",
        text: "Tsomgo Lake",
      },
      {
        url: "https://s7ap1.scene7.com/is/image/incredibleindia/tsomgo-lake-gangtok-sikkim-3-attr-hero?qlt=82&ts=1742159961340",
        text: "Mountain romance",
      },
    ],
     cardImage: "https://images.pexels.com/photos/2324780/pexels-photo-2324780.jpeg",
    price: { adult: 22000, child: 15000 },
    schedule: [
      "Day 1: Arrival and MG Road",
      "Day 2: Tsomgo Lake and Baba Mandir",
      "Day 3: Monastery visit and departure",
    ],
    highlights: ["Tsomgo Lake", "Monasteries", "Kanchenjunga views"],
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
        url: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/15/91/a5/36/ronish-baxter-ganga-aarti.jpg?w=1200&h=-1&s=1",
        text: "Ganga Aarti",
      },
      {
        url: "https://remotetraveler.com/wp-content/uploads/2014/01/Varanasi-ghats-on-the-Ganga.jpg",
        text: "Ghats at sunrise",
      },
    ],
     cardImage: "https://images.pexels.com/photos/8112519/pexels-photo-8112519.jpeg",
    price: { adult: 13000, child: 8500 },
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
        url: "https://plus.unsplash.com/premium_photo-1697730324062-c012bc98eb13?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8Z29sZGVuJTIwdGVtcGxlJTIwYW1yaXRzYXJ8ZW58MHx8MHx8fDA%3D&fm=jpg&q=60&w=3000",
        text: "Golden Temple",
      },
      {
        url: "https://s7ap1.scene7.com/is/image/incredibleindia/1-sri-harmandir-sahib-(golden-temple)-amritsar-punjab-attr-hero?qlt=82&ts=1726662069037",
        text: "Evening view",
      },
    ],
     cardImage: "https://images.pexels.com/photos/574313/pexels-photo-574313.jpeg",
    price: { adult: 14000, child: 9500 },
    schedule: [
      "Day 1: Arrival and Golden Temple visit",
      "Day 2: Jallianwala Bagh and local market",
      "Day 3: Departure",
    ],
    highlights: ["Golden Temple", "Historical sites", "Local culture"],
  },
  {
    id: "religious-tirupati",
    category: "Religious",
    city: "Tirupati",
    description:
      "Seek divine blessings at Lord Venkateswara Temple in the sacred Tirumala hills.",
    images: [
      {
        url: "https://www.citybit.in/wp-content/uploads/2023/08/Tirupati-Balaji-Temple.jpg",
        text: "Tirumala Temple",
      },
      {
        url: "https://images.travelandleisureasia.com/wp-content/uploads/sites/2/2025/04/07124934/EvergreenFeatured-84.jpg",
        text: "Spiritual hills",
      },
    ],
     cardImage: "https://images.pexels.com/photos/11282396/pexels-photo-11282396.jpeg",
    price: { adult: 11000, child: 7500 },
    schedule: [
      "Day 1: Arrival and Temple Darshan",
      "Day 2: Local religious sites",
      "Day 3: Departure",
    ],
    highlights: ["Darshan", "Sacred hills", "Pilgrimage"],
  },
  {
    id: "religious-haridwar",
    category: "Religious",
    city: "Haridwar",
    description:
      "Feel divinity at Har Ki Pauri and experience the riverfront spiritual heritage.",
    images: [
      {
        url: "https://s7ap1.scene7.com/is/image/incredibleindia/har-ki-pauri-haridwar1-attr-hero?qlt=82&ts=1726645968653",
        text: "Har Ki Pauri",
      },
      {
        url: "https://www.easeindiatrip.com/blog/wp-content/uploads/2024/12/Ganga-Aarti-Haridwar.jpeg",
        text: "Spiritual rituals",
      },
    ],
     cardImage: "https://images.pexels.com/photos/31770953/pexels-photo-31770953.jpeg",
    price: { adult: 12000, child: 8000 },
    schedule: [
      "Day 1: Arrival and Ganga Aarti",
      "Day 2: Temple visits",
      "Day 3: Departure",
    ],
    highlights: ["Aarti", "Ghats", "Pilgrimage"],
  },
  {
    id: "religious-madurai",
    category: "Religious",
    city: "Madurai",
    description:
      "Visit the grand Meenakshi Amman Temple and admire Dravidian architecture.",
    images: [
      {
        url: "https://www.poojn.in/wp-content/uploads/2025/03/Meenakshi-Amman-Temple-Visit-Planning-Timings-Dress-Code-and-Darshan-Guide.jpeg.jpg",
        text: "Meenakshi Temple",
      },
      {
        url: "https://i.natgeofe.com/n/3e86c799-9f42-4b0c-8881-c1f543296312/detail-meenakshi-amman-temple-india.jpg",
        text: "Sculpture designs",
      },
    ],
     cardImage: "https://images.pexels.com/photos/5690494/pexels-photo-5690494.jpeg",
    price: { adult: 14000, child: 9000 },
    schedule: [
      "Day 1: Arrival and Temple visit",
      "Day 2: Local heritage spots",
      "Day 3: Departure",
    ],
    highlights: ["Meenakshi Temple", "Architecture", "Pilgrimage"],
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
        url: "https://img.freepik.com/free-photo/indian-city-buildings-scene_23-2151823023.jpg?semt=ais_hybrid&w=740&q=80",
        text: "City view",
      },
      {
        url: "https://www.thelalit.com/wp-content/uploads/2017/02/Board-Room-Optimized.jpg",
        text: "Resort meeting",
      },
    ],
  cardImage:   "https://images.pexels.com/photos/739987/pexels-photo-739987.jpeg",
    price: { adult: 22000, child: 15000 },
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
        url: "https://www.clubmahindra.com/blog/media/section_images/shuttersto-d45c7a2ae29b1af.jpg",
        text: "Coffee estate",
      },
      {
        url: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/19/50/cb/65/photo8jpg.jpg?w=900&h=500&s=1",
        text: "Resort retreat",
      },
    ],
    cardImage: "https://www.himalayadestination.com/blog/wp-content/uploads/2020/01/cooorg.jpg",
    price: { adult: 21000, child: 14500 },
    schedule: [
      "Day 1: Arrival and coffee plantation tour",
      "Day 2: Team bonding activities",
      "Day 3: Departure",
    ],
    highlights: ["Coffee estates", "Team bonding", "Serene resorts"],
  },
  {
    id: "corporate-hyderabad",
    category: "Corporate",
    city: "Hyderabad",
    description:
      "Corporate events with heritage city charm alongside modern tech hubs.",
    images: [
      {
        url: "https://images.pexels.com/photos/11321242/pexels-photo-11321242.jpeg",
        text: "Charminar",
      },
      {
        url: "https://rmjm.com/wp-content/uploads/2016/10/03.-Hyderabad_Convention_Centre.jpg",
        text: "Convention center",
      },
    ],
     cardImage: "https://images.pexels.com/photos/34422578/pexels-photo-34422578.jpeg",
    price: { adult: 20000, child: 14500 },
    schedule: [
      "Day 1: Arrival and welcome lunch",
      "Day 2: Corporate workshops",
      "Day 3: Heritage tour and departure",
    ],
    highlights: ["Tech hub", "Convention spaces", "Culture"],
  },
  {
    id: "corporate-mumbai",
    category: "Corporate",
    city: "Mumbai",
    description:
      "Business meets the Arabian Sea in India’s bustling commercial capital.",
    images: [
      {
        url: "https://images.pexels.com/photos/6522114/pexels-photo-6522114.jpeg",
        text: "Gateway of India",
      },
      {
        url: "https://images.pexels.com/photos/10860316/pexels-photo-10860316.jpeg",
        text: "Skyline",
      },
    ],
     cardImage: "https://images.pexels.com/photos/10860316/pexels-photo-10860316.jpeg",
    price: { adult: 23000, child: 16000 },
    schedule: [
      "Day 1: Arrival and networking session",
      "Day 2: Corporate meeting with sea views",
      "Day 3: City exploration and departure",
    ],
    highlights: ["Business hub", "Nightlife", "Sea views"],
  },
  {
    id: "corporate-chennai",
    category: "Corporate",
    city: "Chennai",
    description:
      "Costal retreats and offsite meetings near Marina Beach with premium hospitality.",
    images: [
      {
        url: "https://s7ap1.scene7.com/is/image/incredibleindia/marina-beach-chennai-tamil-nadu-2-attr-hero?qlt=82&ts=1726655020013",
        text: "Marina Beach",
      },
      {
        url: "https://cf.bstatic.com/xdata/images/hotel/max1024x768/66673130.jpg?k=a6867ace08becf9758d0e0c9345ea74007ccb6fa5464b7d668f28e98509375e4&o=&hp=1",
        text: "Hotel conference",
      },
    ],
     cardImage: "https://images.pexels.com/photos/4191858/pexels-photo-4191858.jpeg",
    price: { adult: 21000, child: 14500 },
    schedule: [
      "Day 1: Arrival and team dinner",
      "Day 2: Corporate event and beach relaxation",
      "Day 3: Departure",
    ],
    highlights: ["Beaches", "Hospitality", "Corporate events"],
  },
];

export default destinationsData;
