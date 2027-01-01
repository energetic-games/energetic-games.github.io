export type GameCategory = "Simulation" | "Puzzle" | "Educational";

export type AdProvider = "Unity LevelPlay" | "Unity Ads" | "None";

export interface GameFeature {
  title: string;
  description: string;
  tag: string;
}

export interface GameStep {
  step: number;
  title: string;
  description: string;
}

export interface GameGalleryItem {
  src: string;
  alt: string;
  caption: string;
}

export interface GameSdkConfig {
  hasPlayGames: boolean;
  hasFacebookLogin: boolean;
  hasUnityCloudSave: boolean;
  adProvider: AdProvider;
  mediatedAdNetworks: string[];
  hasInAppPurchases: boolean;
  effectiveDate: string;
}

export interface GameSeoMeta {
  title: string;
  description: string;
  keywords: string[];
  applicationCategory: string;
  operatingSystem: string;
}

export interface GameEntry {
  slug: string;
  title: string;
  shortTitle: string;
  packageId?: string;
  genre: string;
  category: GameCategory;
  status: "featured" | "live";
  comingSoon: boolean;
  /** Paste the live Google Play Store URL here to switch the button to "Download on Google Play". */
  playStoreUrl: string;
  accent: {
    primary: string;
    secondary: string;
    primaryRgb: string;
    secondaryRgb: string;
    gradientClass: string;
    textClass: string;
  };
  tagline: string;
  overview: string;
  specs: string[];
  quickSpecs: {
    genre: string;
    platform: string;
    playMode: string;
    price: string;
  };
  assets: {
    icon: string;
    hero: string;
    cover: string;
    gallery: GameGalleryItem[];
  };
  features: GameFeature[];
  howToPlay: GameStep[];
  sdk: GameSdkConfig;
  seo: GameSeoMeta;
}

export const STUDIO = {
  name: "EnergeticGames",
  displayName: "Energetic Games",
  siteUrl: "https://energetic-games.github.io",
  email: "real.elementstore@gmail.com",
  playStoreDeveloperUrl:
    "https://play.google.com/store/apps/dev?id=7918701498462053188",
  youtubeUrl: "https://www.youtube.com/@energeticGames",
  tagline:
    "Crafting fast, addictive, mobile-first games built for smooth performance.",
  keywords: [
    "Energetic Games",
    "EnergeticGames",
    "mobile game studio",
    "Android games",
    "indie game developer",
    "free mobile games",
    "idle tycoon games",
    "offline puzzle games",
    "mental math games",
    "brain training apps",
    "Google Play games",
  ],
  logo: "/image/logo.svg",
  foundedYear: 2024,
} as const;

export const GAMES: GameEntry[] = [
  {
    slug: "tech-factory",
    title: "Tech Factory: Idle Tycoon",
    shortTitle: "Tech Factory",
    genre: "Arcade Idle · Tycoon Simulation",
    category: "Simulation",
    status: "featured",
    comingSoon: false,
    // Paste the live Play Store listing URL once published to activate the Download button automatically.
    playStoreUrl:
      "https://play.google.com/store/apps/details?id=com.energeticgames.techfactory",
    accent: {
      primary: "#06B6D4",
      secondary: "#F59E0B",
      primaryRgb: "6, 182, 212",
      secondaryRgb: "245, 158, 11",
      gradientClass: "from-cyan-500 to-amber-500",
      textClass: "text-cyan-300",
    },
    tagline:
      "Build PC parts, gadgets & robots! Upgrade machines in this 3D idle factory tycoon.",
    overview:
      "Step onto the factory floor in a hands-on 3D arcade-idle simulator. Start with a PC components workshop and expand across high-tech production lines—crafting processors, smart gadgets, drones, and robotics while automating staff, racks, and conveyor speed. Sign in anytime with Google Play Games or Facebook via Unity Cloud Save to protect your empire across devices.",
    specs: ["3D Arcade Idle", "Free to Play", "Cloud Save", "Android"],
    quickSpecs: {
      genre: "Arcade Idle · Tycoon",
      platform: "Android",
      playMode: "Online Cloud Save",
      price: "Free to Play",
    },
    assets: {
      icon: "/images/games/tech-factory/logo.jpg",
      hero: "/images/games/tech-factory/cover.jpeg",
      cover: "/images/games/tech-factory/cover.jpeg",
      gallery: [
        {
          src: "/images/games/tech-factory/cover.jpeg",
          alt: "Tech Factory 3D PC components factory floor with GPU, RAM, CPU, and Memory stations",
          caption:
            "Manage GPU, RAM, CPU & Memory production lines with busy automated workers.",
        },
        {
          src: "/images/games/tech-factory/teleport.png",
          alt: "Tech Factory Teleport linking Smart Gadget Factory, Robot & Drone Hangar, and AI & Quantum Future Lab",
          caption:
            "Step onto the Factory Teleport to jump between Smart Gadgets, Robotics & Drones, and Future Labs.",
        },
        {
          src: "/images/games/tech-factory/features2.png",
          alt: "Tech Factory gameplay showing the Memory press, raw material excavator, checkout counter, and customer entry/exit",
          caption:
            "Drill raw ore, press Memory drives, and fulfill live customer orders at the checkout counter.",
        },
      ],
    },
    features: [
      {
        title: "PC Components Factory",
        description:
          "Craft high-demand CPUs, RAM sticks, memory drives, batteries, and dual-fan GPUs on expanding assembly lines.",
        tag: "Production Line 1",
      },
      {
        title: "Smart Gadget Assembly",
        description:
          "Level up your facility to manufacture smartphones, smartwatches, tablets, laptops, and next-gen VR headsets.",
        tag: "Production Line 2",
      },
      {
        title: "Robotics & Drone Hangar",
        description:
          "Unlock the flagship hangar to build quadcopter drones, cleaning robots, robo-dogs, and articulated cyber arms.",
        tag: "Production Line 3",
      },
      {
        title: "Upgrade & Automate",
        description:
          "Boost machine speeds, expand storage racks, hire helper staff, and upgrade your character's carry capacity.",
        tag: "Tycoon Progression",
      },
      {
        title: "Cross-Device Cloud Save",
        description:
          "Sign in with Google Play Games or Facebook via Unity Cloud Save so your factories stay synced across phones.",
        tag: "Unity Cloud Save",
      },
    ],
    howToPlay: [
      {
        step: 1,
        title: "Launch Your First Line",
        description:
          "Collect raw parts on the PC workshop floor and feed machines producing CPUs, RAM, and storage drives.",
      },
      {
        step: 2,
        title: "Stock Racks & Earn Cash",
        description:
          "Carry finished hardware to display racks and fulfill high-value customer orders to grow your revenue.",
      },
      {
        step: 3,
        title: "Upgrade Machines & Hire Staff",
        description:
          "Reinvest profits into faster conveyors, larger carry stacks, and automated workers that keep lines humming.",
      },
      {
        step: 4,
        title: "Unlock Gadgets & Robotics",
        description:
          "Open new wings to assemble smartphones, VR headsets, drones, and cyber arms while syncing progress to the cloud.",
      },
    ],
    sdk: {
      hasPlayGames: true,
      hasFacebookLogin: true,
      hasUnityCloudSave: true,
      adProvider: "Unity LevelPlay",
      mediatedAdNetworks: ["Unity Ads"],
      hasInAppPurchases: false,
      effectiveDate: "December 25, 2026",
    },
    seo: {
      title:
        "Tech Factory: Idle Tycoon — 3D Factory Simulation Game for Android",
      description:
        "Build PC components, smart gadgets, drones & robots in Tech Factory: Idle Tycoon. Upgrade machines, automate assembly lines, and sync progress with Unity Cloud Save.",
      keywords: [
        "Tech Factory Idle Tycoon",
        "idle factory game Android",
        "3D arcade idle tycoon",
        "PC building tycoon game",
        "robotics factory simulator",
        "drone assembly game",
        "free tycoon game Android",
        "Unity Cloud Save game",
        "Energetic Games",
      ],
      applicationCategory: "GameApplication",
      operatingSystem: "Android",
    },
  },
  {
    slug: "image-puzzle",
    title: "Image Puzzle - Hard Riddles",
    shortTitle: "Image Puzzle",
    packageId: "com.elementstore.imazepuzzle",
    genre: "Puzzle · Offline Brain Teaser",
    category: "Puzzle",
    status: "live",
    comingSoon: false,
    playStoreUrl:
      "https://play.google.com/store/apps/details?id=com.elementstore.imazepuzzle",
    accent: {
      primary: "#8B5CF6",
      secondary: "#EC4899",
      primaryRgb: "139, 92, 246",
      secondaryRgb: "236, 72, 153",
      gradientClass: "from-violet-500 to-pink-500",
      textClass: "text-violet-300",
    },
    tagline:
      "Solve challenging sliding picture puzzles offline—or turn your own gallery photos into custom riddles.",
    overview:
      "Image Puzzle - Hard Riddles puts a tactile, modern spin on the classic sliding tile challenge. Conquer 50 curated picture puzzles across 3×3, 4×4, and 5×5 grids, or import favorite photos straight from your phone gallery to craft personalized brain teasers—all playable 100% offline whenever you want a sharp mental workout.",
    specs: ["Offline Puzzle", "3×3 to 5×5 Grids", "Custom Photos", "Android"],
    quickSpecs: {
      genre: "Puzzle · Brain Teaser",
      platform: "Android",
      playMode: "100% Offline",
      price: "Free (Optional IAP)",
    },
    assets: {
      icon: "/image/imagePuzzleIcon.jpg",
      hero: "/images/games/image-puzzle/hero.jpg",
      cover: "/images/games/image-puzzle/cover.jpg",
      gallery: [
        {
          src: "/images/games/image-puzzle/hero.jpg",
          alt: "Image Puzzle glowing violet and pink sliding tile mosaic",
          caption:
            "Classic sliding tile mechanics with vibrant visual clarity.",
        },
        {
          src: "/images/games/image-puzzle/feature-1.jpg",
          alt: "4x4 sliding picture grid showing a vivid mountain aurora landscape",
          caption:
            "Scale up from approachable 3×3 boards to demanding 5×5 grids.",
        },
        {
          src: "/images/games/image-puzzle/feature-2.jpg",
          alt: "Colorful photographic mosaic puzzle tiles with smooth glow",
          caption:
            "50 built-in riddles plus instant custom gallery photo imports.",
        },
      ],
    },
    features: [
      {
        title: "Multiple Grid Sizes",
        description:
          "Switch seamlessly between 3×3 warm-up puzzles, balanced 4×4 challenges, and intricate 5×5 expert boards.",
        tag: "Difficulty Tiers",
      },
      {
        title: "50 Built-In Puzzles + Custom Photos",
        description:
          "Solve 50 curated images right out of the box or import any photo straight from your phone gallery.",
        tag: "Custom Riddles",
      },
      {
        title: "Missions, Lives & Extra Time",
        description:
          "Beat timed puzzle missions, earn extra lives, and chase faster personal high scores on every stage.",
        tag: "Rewards & Goals",
      },
      {
        title: "Smooth Controls & Customization",
        description:
          "Enjoy responsive swipe or keyboard sliding, quick zoom preview, randomized starts, and custom sliding box colors.",
        tag: "Player Controls",
      },
      {
        title: "100% Playable Offline",
        description:
          "No account registration or constant internet required—play seamlessly on flights, commutes, or anywhere.",
        tag: "Offline Ready",
      },
    ],
    howToPlay: [
      {
        step: 1,
        title: "Pick an Image or Import a Photo",
        description:
          "Choose from 50 built-in puzzles or select a personal photo directly from your Android gallery.",
      },
      {
        step: 2,
        title: "Select Your Grid Size",
        description:
          "Start on a 3×3 grid to warm up or step up to 4×4 and 5×5 for a true hard-riddle test.",
      },
      {
        step: 3,
        title: "Slide Tiles Into Place",
        description:
          "Use fluid swipes or keyboard arrows to shift pieces around the empty space, peeking at the preview anytime.",
      },
      {
        step: 4,
        title: "Beat the Clock & Set Records",
        description:
          "Finish before time runs out, manage lives across missions, and push for your best completion time.",
      },
    ],
    // Toggle any SDK flag below in one line to update privacy policies and deletion notices automatically.
    sdk: {
      hasPlayGames: false,
      hasFacebookLogin: false,
      hasUnityCloudSave: false,
      adProvider: "Unity Ads", // Switch to "Unity LevelPlay" or "None" anytime
      mediatedAdNetworks: [],
      hasInAppPurchases: true,
      effectiveDate: "December 25, 2026",
    },
    seo: {
      title: "Image Puzzle - Hard Riddles — Offline Sliding Picture Puzzle",
      description:
        "Solve 50 built-in sliding picture puzzles or import your own gallery photos in Image Puzzle - Hard Riddles. 3×3, 4×4, and 5×5 offline brain teasers for Android.",
      keywords: [
        "Image Puzzle Hard Riddles",
        "sliding picture puzzle offline",
        "photo puzzle game Android",
        "custom photo sliding puzzle",
        "3x3 4x4 5x5 tile puzzle",
        "offline brain teaser game",
        "hard riddle puzzle game",
        "com.elementstore.imazepuzzle",
        "Energetic Games",
      ],
      applicationCategory: "GameApplication",
      operatingSystem: "Android",
    },
  },
  {
    slug: "multi-math",
    title: "Multi Math - Math Games",
    shortTitle: "Multi Math",
    packageId: "com.elementstore.multimath",
    genre: "Educational · Mental Math",
    category: "Educational",
    status: "live",
    comingSoon: false,
    playStoreUrl:
      "https://play.google.com/store/apps/details?id=com.elementstore.multimath",
    accent: {
      primary: "#10B981",
      secondary: "#14B8A6",
      primaryRgb: "16, 185, 129",
      secondaryRgb: "20, 184, 166",
      gradientClass: "from-emerald-500 to-teal-500",
      textClass: "text-emerald-300",
    },
    tagline:
      "Sharpen your mental math speed with fast-paced addition challenges, true/false quizzes, and timed brain workouts.",
    overview:
      "Multi Math turns daily arithmetic practice into an energetic, bite-sized workout. Switch between rapid addition drills, split-second True/False speed checks, and Find-the-Correct-Answer rounds. With custom timer presets, progressive difficulty tiers, and coin rewards for accurate streaks, it is built for students and adults alike.",
    specs: ["Educational", "All Ages", "Timed Drills", "Android"],
    quickSpecs: {
      genre: "Educational · Mental Math",
      platform: "Android",
      playMode: "Offline Friendly",
      price: "Free to Play",
    },
    assets: {
      icon: "/image/multiMathIcon.jpg",
      hero: "/images/games/multi-math/hero.jpg",
      cover: "/images/games/multi-math/cover.jpg",
      gallery: [
        {
          src: "/images/games/multi-math/hero.jpg",
          alt: "Multi Math glowing emerald and teal geometric math artwork",
          caption:
            "Clean, high-contrast visual energy built for focused mental math.",
        },
        {
          src: "/images/games/multi-math/feature-1.jpg",
          alt: "Futuristic speed-quiz timer rings and arithmetic prisms",
          caption:
            "Timed quiz rounds engineered to boost rapid calculation accuracy.",
        },
        {
          src: "/images/games/multi-math/feature-2.jpg",
          alt: "Crystalline teal geometric brain-training prism",
          caption:
            "Quick daily brain-training sessions suited for all age groups.",
        },
      ],
    },
    features: [
      {
        title: "Multiple Quiz Modes",
        description:
          "Switch between rapid addition drills, split-second True/False speed checks, and Find-the-Correct-Answer rounds.",
        tag: "3+ Modes",
      },
      {
        title: "Custom Timers & Difficulty Tiers",
        description:
          "Race against the clock across flexible timer presets and difficulty levels tuned for students and adults.",
        tag: "Adaptive Pace",
      },
      {
        title: "Coin Rewards & Progress Tracking",
        description:
          "Earn coins for accurate streaks and watch your calculation speed and consistency climb every day.",
        tag: "Streak Rewards",
      },
      {
        title: "Clean, Distraction-Free Interface",
        description:
          "Zero clutter—designed for crisp readability and quick daily brain-training sessions on any Android device.",
        tag: "Lightweight UI",
      },
    ],
    howToPlay: [
      {
        step: 1,
        title: "Choose a Quiz Mode",
        description:
          "Select Addition drills, True/False checks, or Find-the-Correct-Answer challenges to match your mood.",
      },
      {
        step: 2,
        title: "Pick Your Timer & Tier",
        description:
          "Set a comfortable countdown preset and difficulty tier before diving into the round.",
      },
      {
        step: 3,
        title: "Answer Fast & Build Streaks",
        description:
          "Solve equations rapidly before time runs out to chain accurate streaks and collect bonus coins.",
      },
      {
        step: 4,
        title: "Track Your Speed Gains",
        description:
          "Replay short daily sessions and challenge yourself to beat prior high scores with sharper mental math.",
      },
    ],
    // Toggle any SDK flag below in one line to update privacy policies and deletion notices automatically.
    sdk: {
      hasPlayGames: false,
      hasFacebookLogin: false,
      hasUnityCloudSave: false,
      adProvider: "Unity Ads", // Switch to "Unity LevelPlay" or "None" anytime
      mediatedAdNetworks: [],
      hasInAppPurchases: false,
      effectiveDate: "December 25, 2026",
    },
    seo: {
      title: "Multi Math - Math Games — Fast Mental Math & Quiz Trainer",
      description:
        "Boost calculation speed with Multi Math - Math Games. Rapid addition drills, True/False speed quizzes, custom timers, and coin rewards for students and adults on Android.",
      keywords: [
        "Multi Math Math Games",
        "mental math games Android",
        "fast addition practice app",
        "timed math quiz game",
        "true false math quiz",
        "educational brain training game",
        "math speed workout",
        "com.elementstore.multimath",
        "Energetic Games",
      ],
      applicationCategory: "GameApplication",
      operatingSystem: "Android",
    },
  },
  {
    slug: "eleven-plus",
    title: "Eleven Plus - Minus Plus Game",
    shortTitle: "Eleven Plus",
    packageId: "com.elementstore.elevenplus",
    genre: "Puzzle · Math Logic",
    category: "Puzzle",
    status: "live",
    comingSoon: false,
    playStoreUrl:
      "https://play.google.com/store/apps/details?id=com.elementstore.elevenplus",
    accent: {
      primary: "#F97316",
      secondary: "#F43F5E",
      primaryRgb: "249, 115, 22",
      secondaryRgb: "244, 63, 94",
      gradientClass: "from-orange-500 to-rose-500",
      textClass: "text-orange-300",
    },
    tagline:
      "Master math sign multiplication (Minus × Minus = Plus) in a snappy, addictive score-chasing puzzle.",
    overview:
      "Eleven Plus transforms one of math's most essential sign rules into a reflex-driven arcade puzzle. Rapidly combine positive and negative signs before the timer runs out, stack huge score streaks, and build intuitive fluency with integer sign multiplication in crisp, instant-play rounds.",
    specs: ["Math Puzzle", "Fast Reflexes", "All Ages", "Android"],
    quickSpecs: {
      genre: "Puzzle · Math Logic",
      platform: "Android",
      playMode: "100% Offline",
      price: "Free to Play",
    },
    assets: {
      icon: "/image/elevenPlusIcon.jpg",
      hero: "/images/games/eleven-plus/hero.jpg",
      cover: "/images/games/eleven-plus/cover.jpg",
      gallery: [
        {
          src: "/images/games/eleven-plus/hero.jpg",
          alt: "Eleven Plus glowing orange plus and rose minus neon arcade blocks",
          caption:
            "Snap positive and negative signs together with arcade speed.",
        },
        {
          src: "/images/games/eleven-plus/feature-1.jpg",
          alt: "Interlocking glowing plus and minus puzzle blocks",
          caption: "Build instinctive mastery of (− × − = +) and (+ × − = −).",
        },
        {
          src: "/images/games/eleven-plus/feature-2.jpg",
          alt: "Warm orange and rose neon streak rings accelerating into horizon",
          caption:
            "Chain quick decisions for blazing high-score multiplier streaks.",
        },
      ],
    },
    features: [
      {
        title: "Sign-Matching Gameplay",
        description:
          "Rapidly combine positive and negative signs (− × − = +, + × − = −) before the countdown clock hits zero.",
        tag: "Core Mechanic",
      },
      {
        title: "High-Score Streak Chasing",
        description:
          "Chain consecutive correct matches to multiply your score and sharpen your decision reflexes.",
        tag: "Arcade Scoring",
      },
      {
        title: "Great for Students & Puzzle Fans",
        description:
          "Reinforces essential arithmetic sign rules through upbeat, bite-sized arcade repetition.",
        tag: "Learn by Playing",
      },
      {
        title: "Lightweight & Instant Play",
        description:
          "No login required and ultra-fast launch times make it ideal for quick breaks and daily practice.",
        tag: "Instant Sessions",
      },
    ],
    howToPlay: [
      {
        step: 1,
        title: "Read the Sign Pair",
        description:
          "Spot the incoming positive (+) and negative (−) signs displayed on the active board.",
      },
      {
        step: 2,
        title: "Apply the Multiplication Rule",
        description:
          "Remember: matching signs make Plus (+ × + = +, − × − = +) and opposite signs make Minus (+ × − = −).",
      },
      {
        step: 3,
        title: "Tap Fast to Keep the Streak",
        description:
          "React before the round timer expires to keep your multiplier climbing and unlock higher scores.",
      },
      {
        step: 4,
        title: "Beat Your Personal Best",
        description:
          "Jump right back into another fast round to push your accuracy and top score even further.",
      },
    ],
    // Switch adProvider to "Unity Ads" or "Unity LevelPlay" anytime to update privacy disclosures automatically.
    sdk: {
      hasPlayGames: false,
      hasFacebookLogin: false,
      hasUnityCloudSave: false,
      adProvider: "None",
      mediatedAdNetworks: [],
      hasInAppPurchases: false,
      effectiveDate: "December 25, 2026",
    },
    seo: {
      title: "Eleven Plus - Minus Plus Game — Math Sign Multiplication Puzzle",
      description:
        "Master minus times minus equals plus in Eleven Plus - Minus Plus Game. Fast-paced math sign multiplication puzzle built to sharpen reflexes and score streaks on Android.",
      keywords: [
        "Eleven Plus Minus Plus Game",
        "minus times minus equals plus game",
        "math sign multiplication puzzle",
        "integer sign math game",
        "fast reflex math puzzle Android",
        "offline math logic game",
        "plus minus arcade game",
        "com.elementstore.elevenplus",
        "Energetic Games",
      ],
      applicationCategory: "GameApplication",
      operatingSystem: "Android",
    },
  },
];

export function getGameBySlug(slug: string): GameEntry | undefined {
  return GAMES.find((game) => game.slug === slug);
}

export function getFeaturedGame(): GameEntry {
  return GAMES.find((game) => game.status === "featured") ?? GAMES[0];
}

export function getOtherGames(slug: string): GameEntry[] {
  return GAMES.filter((game) => game.slug !== slug);
}

export function hasCloudAccount(game: GameEntry): boolean {
  return (
    game.sdk.hasPlayGames ||
    game.sdk.hasFacebookLogin ||
    game.sdk.hasUnityCloudSave
  );
}

export function getPrivacySummaryBadges(game: GameEntry): string[] {
  const badges: string[] = [];

  if (game.sdk.hasPlayGames) badges.push("Play Games");
  if (game.sdk.hasFacebookLogin) badges.push("Facebook Login");
  if (game.sdk.hasUnityCloudSave) badges.push("Unity Cloud Save");

  if (!hasCloudAccount(game)) {
    badges.push("Offline · Local Data");
  }

  if (game.sdk.adProvider !== "None") {
    badges.push(
      game.sdk.adProvider === "Unity LevelPlay" ? "LevelPlay Ads" : "Unity Ads",
    );
  } else {
    badges.push("No Ad SDK");
  }

  if (game.sdk.hasInAppPurchases) {
    badges.push("Google Play Billing");
  }

  return badges;
}
