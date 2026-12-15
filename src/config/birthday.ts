export type TulipColorKey = "pink" | "purple" | "white" | "red";

export interface TulipMessage {
  id: string;
  color: TulipColorKey;
  label: string;
  message: string;
  petalHex: string;
  accentHex: string;
  stemHeight: number;
  xPercent: number;
  swayDelay: number;
  scale: number;
}

export interface LootReward {
  id: string;
  label: string;
  value: string;
  rarity: "mythic" | "legendary" | "epic";
  icon: "heart" | "sparkles" | "clover" | "trophy";
}

export interface Poem {
  id: string;
  numberLabel: string;
  title: string;
  subtitle: string;
  lines: string[];
}

export interface AudioConfig {
  birthdaySong: string;
  ambientBackground?: string;
  giftOpen?: string;
  sparkle?: string;
  crateOpen?: string;
}

export interface BirthdayConfig {
  recipientName: string;
  creatorName: string;
  age: number;
  siteTitle: string;
  siteDescription: string;
  footerCredit?: string;
  scene1: {
    teaser: string;
    cta: string;
    hint: string;
  };
  scene2: {
    wishPrompt: string;
    blowButton: string;
    heading: string;
    subheading: string;
    playMusicPrompt: string;
    continueButton: string;
  };
  scene3: {
    eyebrow: string;
    heading: string;
    subheading: string;
    tulips: TulipMessage[];
    continueButton: string;
  };
  scene4: {
    badge: string;
    heading: string;
    subheading: string;
    openCrateButton: string;
    rewardTitle: string;
    rewardSubtitle: string;
    rewards: LootReward[];
    claimButton: string;
    claimedLabel: string;
    continueButton: string;
  };
  scene5: {
    eyebrow: string;
    heading: string;
    poems: Poem[];
    continueButton: string;
  };
  scene6: {
    eyebrow: string;
    heading: string;
    envelopeHint: string;
    waxSealText: string;
    letterParagraphs: string[];
    continueButton: string;
  };
  scene7: {
    eyebrow: string;
    heading: string;
    subheading: string;
    replayButton: string;
    creatorSignature?: string;
  };
  audio: AudioConfig;
}

export const birthdayConfig: BirthdayConfig = {
  recipientName: "Liza",
  creatorName: "Rashi",
  age: 24,
  siteTitle: "A Little World for Liza ♡",
  siteDescription:
    "A personalized, interactive 24th birthday experience crafted with petals, poetry, and a little magic.",
  scene1: {
    teaser: "Someone has a little surprise for you...",
    cta: "Unwrap your surprise ♡",
    hint: "Tap the gift box to untie the ribbon",
  },
  scene2: {
    wishPrompt: "Before we begin, make a little wish...",
    blowButton: "Blow the candles",
    heading: "HAPPY 24TH BIRTHDAY, LIZA!",
    subheading:
      "May this year be filled with beautiful surprises, happiness and endless adventures.",
    playMusicPrompt: "Play Birthday Music",
    continueButton: "Step into your garden ♡",
  },
  scene3: {
    eyebrow: "Liza's Tulip Garden",
    heading: "Pick a bloom, read a wish",
    subheading: "Tap each tulip swaying in the evening breeze",
    tulips: [
      {
        id: "tulip-pink",
        color: "pink",
        label: "Pink Tulip",
        message: "A little reminder that you're beautiful, inside and out.",
        petalHex: "#F49CB8",
        accentHex: "#FAD4E2",
        stemHeight: 165,
        xPercent: 18,
        swayDelay: 0,
        scale: 1,
      },
      {
        id: "tulip-purple",
        color: "purple",
        label: "Purple Tulip",
        message: "For all the unique things that make you, YOU.",
        petalHex: "#B79CE0",
        accentHex: "#E3D6F7",
        stemHeight: 192,
        xPercent: 40,
        swayDelay: 0.7,
        scale: 1.06,
      },
      {
        id: "tulip-white",
        color: "white",
        label: "White Tulip",
        message: "Wishing you endless peace and happiness.",
        petalHex: "#FFFDF7",
        accentHex: "#F5ECD8",
        stemHeight: 175,
        xPercent: 62,
        swayDelay: 1.3,
        scale: 0.98,
      },
      {
        id: "tulip-red",
        color: "red",
        label: "Red Tulip",
        message: "A little flower for all the warmth you bring.",
        petalHex: "#B8425B",
        accentHex: "#E58A9D",
        stemHeight: 160,
        xPercent: 83,
        swayDelay: 0.35,
        scale: 1.02,
      },
    ],
    continueButton: "Something is dropping in... ♡",
  },
  scene4: {
    badge: "PRIORITY SUPPLY DROP • SECTOR 24",
    heading: "YOUR BIRTHDAY AIRDROP HAS ARRIVED!",
    subheading: "Incoming care package detected at coordinates 24°N • LIZA-HQ",
    openCrateButton: "OPEN YOUR CRATE",
    rewardTitle: "LEVEL 24 UNLOCKED!",
    rewardSubtitle: "Rare Seasonal Birthday Loadout",
    rewards: [
      {
        id: "reward-happiness",
        label: "Happiness",
        value: "+100 Happiness",
        rarity: "mythic",
        icon: "heart",
      },
      {
        id: "reward-memories",
        label: "Beautiful Memories",
        value: "+100 Beautiful Memories",
        rarity: "legendary",
        icon: "sparkles",
      },
      {
        id: "reward-luck",
        label: "Luck",
        value: "+100 Luck",
        rarity: "epic",
        icon: "clover",
      },
      {
        id: "reward-dinners",
        label: "Victory Streak",
        value: "+ Unlimited Chicken Dinners",
        rarity: "mythic",
        icon: "trophy",
      },
    ],
    claimButton: "CLAIM YOUR REWARD",
    claimedLabel: "LOADOUT EQUIPPED FOR YEAR 24",
    continueButton: "Read something written for you ♡",
  },
  scene5: {
    eyebrow: "A Little Poetry For You",
    heading: "Words written in quiet admiration",
    poems: [
      {
        id: "poem-eyes",
        numberLabel: "Poem I",
        title: "Her Eyes",
        subtitle: "Nazron ka sukoon",
        lines: [
          "Na jaane kya baat hai un aankhon mein,",
          "Kuch toh hai jo thehar jaata hai nazron mein.",
          "Lafzon mein bayaan karna aasaan nahi,",
          "Kuch khoobsurati bas mehsoos hoti hai.",
        ],
      },
      {
        id: "poem-voice",
        numberLabel: "Poem II",
        title: "Her Voice",
        subtitle: "Khamoshiyon ki mithaas",
        lines: [
          "Kuch awaazein sirf suni nahi jaati,",
          "Dil ke kisi kone mein mehsoos hoti hain.",
          "Tumhari awaaz bhi kuch aisi hi hai,",
          "Jo khamoshiyon mein bhi sukoon ghol deti hai.",
        ],
      },
      {
        id: "poem-wish",
        numberLabel: "Poem III",
        title: "Birthday Wish",
        subtitle: "Duaein har subah ke liye",
        lines: [
          "Har subah tumhare liye ek nayi khushi laaye,",
          "Har shaam tumhare chehre par muskaan sajaaye.",
          "Zindagi ke har mod par mile tumhe khoobsurat lamhe,",
          "Aur tumhara har khwaab haqeeqat ban jaaye.",
        ],
      },
    ],
    continueButton: "Open your letter ♡",
  },
  scene6: {
    eyebrow: "The Personal Letter",
    heading: "A note sealed just for you",
    envelopeHint: "Tap the wax-sealed envelope to unfold",
    waxSealText: "24",
    letterParagraphs: [
      "Hey Liza,",
      "I wanted to make something a little different for your birthday.",
      "I hope this little corner of the internet brings a smile to your face.",
      "You're genuinely an amazing person, and I hope you never lose the things that make you uniquely you.",
      "Keep exploring, keep laughing, keep blooming and keep being unapologetically yourself.",
      "Wishing you a beautiful 24th year and countless wonderful adventures ahead.",
      "With warm wishes,\nSomeone who wanted to make your day a little more special. ♡",
    ],
    continueButton: "Into the golden hour ♡",
  },
  scene7: {
    eyebrow: "Chapter XXIV",
    heading: "Here's to 24 beautiful years, and countless more adventures ahead!",
    subheading: "Keep blooming, keep smiling and never stop being yourself.",
    replayButton: "REPLAY THE MAGIC ♡",
  },
  audio: {
    birthdaySong: "/audio/happy-birthday.mp3",
    // Optional custom local audio files (built-in Web Audio synth handles SFX if omitted):
    // ambientBackground: "/audio/ambient.mp3",
    // giftOpen: "/audio/gift-open.mp3",
    // sparkle: "/audio/sparkle.mp3",
    // crateOpen: "/audio/crate-open.mp3",
  },
};
