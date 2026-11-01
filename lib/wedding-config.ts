/**
 * Centralized wedding configuration.
 * Update these values to customize the invitation.
 * All components import from this file — no need to edit multiple files.
 */

export const weddingConfig = {
  couple: {
    bride: "Asifa",
    brideMiddle: "Mohd Yasin",
    brideSurname: "Indi",
    brideFullName: "Asifa Mohd Yasin Indi",
    brideFather: "(Late) Mohammed Yasin Indi",
    brideMother: "Rashida Banu",
    brideParentsDisplay: "Daughter of (Late) Mohammed Yasin Indi & Rashida Banu",

    groom: "Mohsin",
    groomSurname: "Khan",
    groomFullName: "Mohsin Khan",
    groomFather: "Mohammad Rafique Khan",
    groomMother: "Rizwana Khatoon",
    groomParentsDisplay: "Son of Mohammad Rafique Khan & Rizwana Khatoon",

    initials: "A & M",
    shortInitials: "A&M",
  },

  quran: {
    bismillah: {
      arabic: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ",
      translation: "In the name of Allah, the Most Gracious, the Most Merciful",
    },
    versePairs: {
      arabic: "وَخَلَقْنَاكُمْ أَزْوَاجًا",
      transliteration: "Wa khalaqnākum azwājā",
      translation: "And We created you in pairs.",
      surah: "Surah An-Naba",
      ayah: "78:8",
      reference: "Surah An-Naba • [78:8]",
    },
    verseLove: {
      arabic:
        "وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا لِّتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً ۚ إِنَّ فِي ذَٰلِكَ لَآيَاتٍ لِّقَوْمٍ يَتَفَكَّرُونَ",
      translation:
        "And among His signs is that He created for you mates from among yourselves that you may find tranquility in them, and He placed between you affection and mercy. Indeed in that are signs for a people who reflect.",
      surah: "Surah Ar-Rum",
      ayah: "30:21",
      reference: "Surah Ar-Rum • [30:21]",
    },
    weddingDua: {
      arabic: "بَارَكَ اللَّهُ لَكَ وَبَارَكَ عَلَيْكَ وَجَمَعَ بَيْنَكُمَا فِي خَيْرٍ",
      transliteration: "Bāraka Allāhu laka wa bāraka 'alayka wa jama'a baynakumā fī khayr",
      translation:
        "May Allah bless you, and shower His blessings upon you, and unite you both in goodness.",
      source: "Prophetic Sunnah Wedding Blessing (Sunan Abi Dawud)",
    },
  },

  date: {
    /** ISO 8601 date-time for the wedding ceremony start */
    iso: "2026-12-18T19:00:00",
    /** Display formats */
    display: "18 December 2026",
    short: "18.12.2026",
    dayOfWeek: "Friday",
    timeDisplay: "7:00 PM",
  },

  invitation: {
    line1: "Together with their families",
    line2: "we cordially invite you to grace the wedding of",
    honorRequest:
      "Request the honor of your presence and blessings on the auspicious occasion of their wedding",
    closing:
      "We look forward to celebrating this special day with you. Your presence and prayers are our greatest gift.",
    hashtag: "#AsifaAndMohsin",
  },

  events: [
    {
      id: "ceremony",
      name: "Wedding Ceremony",
      tag: "WEDDING CEREMONY",
      time: "7:00 PM",
      showTime: true,
      subtitle: "Solemn Nikah ceremony, exchange of vows & heartfelt blessings",
      description: "Solemn Nikah ceremony, exchange of vows & heartfelt blessings",
      icon: "church" as const,
      order: "01",
    },
    {
      id: "dinner",
      name: "Dinner",
      tag: "DINNER",
      time: "",
      showTime: false,
      subtitle: "A lavish feast of fine dining and warm conversations with loved ones",
      description: "A lavish feast of fine dining and warm conversations with loved ones",
      icon: "utensils" as const,
      order: "02",
    },
    {
      id: "celebration",
      name: "Celebration",
      tag: "CELEBRATION",
      time: "",
      showTime: false,
      subtitle: "Joyful congratulations, photography, and cherished moments together",
      description: "Joyful congratulations, photography, and cherished moments together",
      icon: "music" as const,
      order: "03",
    },
  ],

  venue: {
    name: "Merchant Banquet Hall",
    subBuilding: "1st Floor, Savera Heights, Gate No. 5",
    landmark: "(Veer Abdul Hamid Road), Above Bank of India, Near Hazrat Ali Masjid",
    area: "Malwani, Malad West",
    city: "Mumbai",
    state: "Maharashtra",
    zip: "400095",
    fullAddress:
      "1st Floor, Savera Heights, Gate No. 5, (Veer Abdul Hamid Road), Above Bank of India, Near Hazrat Ali Masjid, Malwani, Malad West, Mumbai, Maharashtra 400095",
    mapUrl: "https://maps.app.goo.gl/qpRF9u7juYqyMia87",
    /** Latitude/Longitude for embedded map */
    coordinates: {
      lat: 19.1915683,
      lng: 72.8201828,
    },
    photos: [
      {
        id: "tour-360",
        title: "360° Virtual Tour",
        subtitle: "Panoramic view of the banquet hall & dining area",
        src: "/images/venue/hall-360.jpg",
        is360: true,
      },
      {
        id: "stage",
        title: "Royal Wedding Stage",
        subtitle: "Floral backdrop, crystal chandeliers & regal gold seating",
        src: "/images/venue/hall-1.jpg",
        is360: false,
      },
      {
        id: "hall",
        title: "Grand Banquet Hall",
        subtitle: "Ornate gold jaali windows & luxury chandelier ambiance",
        src: "/images/venue/hall-2.jpg",
        is360: false,
      },
    ],
  },

  dressCode: {
    title: "Dress Code",
    code: "Traditional & Formal Elegance",
    description:
      "We warmly invite you to join us in elegant festive or formal attire.",
    colors: ["#581D2B", "#35231F", "#9BA38A", "#C7A16A", "#D8A9A5"],
  },

  rsvp: {
    deadline: "1 September 2026",
    maxGuests: 4,
  },
} as const;

export type WeddingEvent = (typeof weddingConfig.events)[number];
