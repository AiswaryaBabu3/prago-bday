/**
 * ============================================================
 *  EASY-TO-EDIT BIRTHDAY DATA CONSTANTS
 * ============================================================
 *  Drop your real birthday letter, photo paths (put images in
 *  `public/photos/` and reference them like "/photos/first-meet.jpg"),
 *  or tweak any cheeky copy right here!
 */

export const PROFILE = {
  fullName: 'My shutumani',
  nickname: 'Prago',
  senderName: 'Aishu',
  birthdayDisplay: 'January 4, 2027',
  heroEyebrow: 'VIP Birthday Edition • Jan 4, 2027',
  heroSubtitle:
    'Officially celebrating my favorite chaos partner, certified reel spammer, and the best plot twist Instagram ever sent my way.',
  /** Optional hero photo — set to "/photos/hero.jpg" to show your favorite pic */
  heroPhotoUrl: '',
};

export const MUSIC = {
  trackTitle: 'Mental Manadhil',
  artist: 'A.R. Rahman, Jonita Gandhi',
  /**
   * Drop your MP3/audio file into `public/music/` (e.g. `public/music/mental-manadhil.mp3`)
   * and set `src: '/music/mental-manadhil.mp3'`.
   * If no file is found at `src` (or `src` is empty), the player automatically
   * plays a built-in romantic music-box melody!
   */
  src: '/music/mental-manadhil.mp3',
  volume: 0.65,
  loop: true,
};

export const LOCK_SCREEN = {
  badge: 'Only Prago Can Enter',
  title: 'ACCESS RESTRICTED TO MY FAVOURITE HUMAN ♡',
  subtitle: 'Enter the secret 3-digit OTP to unlock your birthday surprise.',
  otpLabel: 'Enter Secret OTP',
  secretOtp: '143',
  wrongMessages: [
    'Oops! Are you really my Prago? 👀',
    'Hare mental, think again! 😂',
    'Should I give you a kiss or a hint? 😚',
  ],
  successTitle: 'Identity verified! ❤️',
  successSubtitle: "Yes, that's my boy.",
  successWelcome: 'Welcome to a little world I made for you.',
  hintToggleLabel: 'Need a hint?',
  hints: [
    'It’s 3 magic words turned into 3 digits.',
    'I LOVE YOU',
  ],
};

/**
 * PRAGO WRAPPED 2026 — Spotify Wrapped-style story cards.
 * To add a photo to any card, drop the image into `public/photos/`
 * and set `imageUrl: '/photos/your-image.jpg'`.
 */
export const WRAPPED_CARDS = [
  {
    id: 'chapter-1',
    tag: 'Chapter 01 • Origin Story',
    dateBadge: 'DEC 2025',
    title: 'Dec 2025 — Where It All Started',
    caption:
      'Two strangers on Instagram who had no idea what chaos was coming.',
    highlightLabel: 'Plot Twist Rating',
    highlightValue: '10/10',
    accentFrom: '#7e22ce',
    accentTo: '#ec4899',
    glowColor: 'rgba(168, 85, 247, 0.35)',
    icon: 'sparkles',
    imageUrl: '',
    images: [
      {
        src: '/photos/dec-2025-1.jpeg',
        alt: 'First Instagram DM on 29 Dec 2025',
        label: '29 Dec 2025',
      },
      {
        src: '/photos/dec-2025-2.jpeg',
        alt: 'First conversation reply on 11 Jan',
        label: '11 Jan 2026',
      },
    ],
    photoPlaceholderHint: 'Drop your Dec 2025 screenshot or favorite pic in /public/photos/',
    footerNote: 'Algorithm accidentally cooked a masterpiece.',
  },
  {
    id: 'chapter-2',
    tag: 'Chapter 02 • Core Memory',
    dateBadge: 'MAR 2026',
    title: 'March 2026 — First Meet',
    caption: 'Finally met my cute sweet darkchocolate in person and survived the vibe check.',
    highlightLabel: 'Vibe Check',
    highlightValue: 'PASSED ✓',
    accentFrom: '#9333ea',
    accentTo: '#f59e0b',
    glowColor: 'rgba(245, 158, 11, 0.32)',
    icon: 'heart',
    imageUrl: '/photos/first-meet-march-27.jpeg',
    imageLabel: '27 Mar 2026',
    photoPlaceholderHint: 'Drop your First Meet photo in /public/photos/',
    footerNote: 'Zero catfishing detected. Pure serotonin confirmed.',
  },
  {
    id: 'chapter-3',
    tag: 'Chapter 03 • Top Listener? Nope.',
    dateBadge: 'TOP 0.1%',
    title: 'Most Likely to Send Reels',
    caption: 'Winner: Prago, 99.9% — Certified Reel Spammer.',
    highlightLabel: 'Prago Share',
    highlightValue: '99.9%',
    accentFrom: '#6d28d9',
    accentTo: '#fbbf24',
    glowColor: 'rgba(192, 132, 252, 0.36)',
    icon: 'film',
    imageUrl: '',
    photoPlaceholderHint: 'Add a funny reel screenshot or selfie in /public/photos/',
    footerNote: 'Unread DMs? Never heard of them. Watch it RIGHT NOW.',
    statBars: [
      { label: 'Prago', percent: 99.9, color: 'from-amber-400 to-yellow-200' },
      { label: 'Aishu', percent: 0.1, color: 'from-violet-400 to-fuchsia-400' },
    ],
  },
  {
    id: 'chapter-4',
    tag: 'Chapter 04 • Annual Report',
    dateBadge: '2026 STATS',
    title: 'Long Distance Survival Stats',
    caption:
      'Proof that distance literally has nothing on our daily nonsense.',
    highlightLabel: 'Overall Status',
    highlightValue: 'UNSTOPPABLE',
    accentFrom: '#4c1d95',
    accentTo: '#d97706',
    glowColor: 'rgba(251, 191, 36, 0.3)',
    icon: 'infinity',
    imageUrl: '',
    photoPlaceholderHint: 'Add a cute video call screenshot in /public/photos/',
    footerNote: 'Renewing this subscription for 2027 automatically.',
    stats: [
      { label: 'Fights', value: 'Plenty, but we always talk it out' },
      { label: 'Silent Video Calls', value: '100%' },
      { label: 'Love', value: 'Infinite' },
    ],
  },
];

/**
 * WHO'S MOST LIKELY TO? — 7-question rapid-fire quiz card stack.
 */
export const QUIZ_QUESTIONS = [
  {
    id: 'q1',
    number: '01',
    question: 'Who spends way too much money on random food?',
    options: ['Prago', 'Aishu'],
    answer: 'Aishu',
    revealEmoji: '🍜',
    correctNote: 'Guilty as charged! Cravings always win over the bank balance.',
    wrongNote: 'Nice try! That food-delivery addiction belongs 100% to Aishu.',
  },
  {
    id: 'q2',
    number: '02',
    question: 'Who is more likely to accidentally spill a secret?',
    options: ['Prago', 'Aishu'],
    answer: 'Aishu',
    revealEmoji: '🤭',
    correctNote: 'Zero poker face, zero filter — pure accidental honesty!',
    wrongNote: 'Nope! We both know Aishu cannot keep a secret to save her life.',
  },
  {
    id: 'q3',
    number: '03',
    question: 'Who remembers the exact dates and tiny details better?',
    options: ['Prago', 'Aishu'],
    answer: 'Aishu',
    revealEmoji: '📅',
    correctNote: 'Human calendar unlocked! Every single memory archived in HD.',
    wrongNote: 'Definitely Aishu — she remembers what you wore and the exact time!',
  },
  {
    id: 'q4',
    number: '04',
    question: "Who is more likely to say 'I miss you' first?",
    options: ['Prago', 'Aishu'],
    answer: 'Prago',
    revealEmoji: '🥺',
    correctNote: 'Certified softie! Always melting my heart first.',
    wrongNote: 'Give credit where it is due — it is always Prago!',
  },
  {
    id: 'q5',
    number: '05',
    question: 'Who is more likely to plan a whole trip in their head at 3 AM?',
    options: ['Prago', 'Aishu'],
    answer: 'Prago',
    revealEmoji: '🌙',
    correctNote: '3 AM itinerary, playlist, and imaginary budget all ready!',
    wrongNote: 'Definitely Prago — full world tour mapped out before sunrise.',
  },
  {
    id: 'q6',
    number: '06',
    question: 'Who gets secretly jealous?',
    options: ['Prago', 'Aishu', 'Both of us!'],
    answer: 'Both of us!',
    revealEmoji: '😌',
    correctNote: 'Finally some mutual accountability!',
    wrongNote: 'Plot twist: it is Both of us! Do not even try to deny it.',
  },
  {
    id: 'q7',
    number: '07',
    question: "Who stalks the other's Instagram the most?",
    options: ['Prago', 'Aishu'],
    answer: 'Prago',
    revealEmoji: '🕵️‍♂️',
    correctNote: 'Caught in 4K! You know my archive better than I do.',
    wrongNote: 'Be serious bro... it is definitely Prago.',
  },
];

export const QUIZ_RESULT = {
  badge: 'Certified Chaotic Duo.',
  subtitle:
    'No matter the score, we are officially stuck with each other’s energy, reels, and terrible sense of timing.',
};

/**
 * THE BIRTHDAY LETTER — Replace the placeholder below with your real letter!
 * Blank lines (\n\n) automatically become clean handwritten paragraphs.
 */
export const BIRTHDAY_LETTER = {
  sectionEyebrow: 'Sealed With Love',
  sectionTitle: 'The Birthday Letter',
  sectionSubtitle: 'Tap the wax seal to open your letter from Aishu.',
  salutation: 'Hey Shuttu,',
  body: `Happiest birthday my Kunju! ❤️

Idhu unakku paper-la pen vechu cute-ah oru handwritten letter maadhiri ezhudhanum nu dhaan nenachen. But en handwriting paatha unakku puriyaama BP dhaan varum nu theriyum, adhaan type panren. Still, idhula irukura ovvoru line-um straight from my heart.

Nammal connect aagi first time meet pannadhu laam nenachu paatha, time evlo fast-ah pogudhu nu irukku. Romba short time-la nee en life-la evlo important aaita nu unakke theriyadhu. It honestly feels like I’ve known you for ages.

First-ah unkitta naan onnu confess pannanum. Enakku nallave theriyum, naan unna neraiya hurt pannirukken. Initial-ah "hope vekkadha" nu sonnadhukku approm, ipo paatha en whole world-laye un mela vecha hope mattum dhaan irukku.

And idhu unkitta neraiya time sollanum nu nenachirukken, aana sonnadhey illa—you literally feel like my dad. Neraiya places-la un care and protective nature paakkum bodhu, en dad-ah dhaan nee represent panra maadhiri irukkum. En life-la idhukku munnaadiyum relationships irundhurukku, but you are seriously a God's gift for me. Literally like my guardian angel.

Namma kulla andha possessiveness, chinna chinna fights ellaame irundhaalum, end of the day enakku nee dhaan, unakku naan mattum dhaan—adhai eppozhum marandhuraadha. Un mind-la irukura endha silly thought aanaalum enkitta share panna hesitate pannadha, naan eppovume unakku listen panna inga iruppen. Nee pesu, naan kettuட்டே iruppen. Actually, sometimes naan unkooda sanda podradhey oru chinna bayathula dhaan... enge nee enna vittu poiduviyo nu oru inner fear. Because honestly, nee illama naan enna pannuven nu enakke theriyadhu. I really don't want to lose you at all.

Oru time-la en dream boyfriend-na nalla fit-ah, muscles-oda, konjam height-ah irukkanum nu laam nenachen. But nee apdi illa. And you taught me that outer appearance is nothing. You proved that inside, you are a pure gem. En kannukku nee evlo azhaga theriyura nu theriyuma? Such a cute, handsome dark chocolate for me! You are my most handsome man, always.

Bangalore-la un routine-la nee busy-ah irundhaalum, remember that inga unna daily miss panra oru aal irukken. Un kooda irukura time-la mattum clock-ah pause panna mudinja evlo nalla irukkum nu thonum.

I am truly so lucky to have you in my life. Wishing you the happiest year ahead, da! Always your Aishu loves you a lot, a lot, a loootttt! ✨`,
  closing: 'Forever yours,',
  signature: 'KANMANI, KUNJU and your Little Girl',
  postscript: 'P.S. Keep scrolling... there is one last thing waiting for you.',
  stampText: 'JAN 4 • 2027',
};

/**
 * THE CLIMAX FAKE-OUT — Secret Gift Vault modal copy.
 */
export const GIFT_VAULT = {
  eyebrow: 'Final Level Unlocked',
  heading: 'One Last Thing...',
  subtext:
    'Ready to unlock the official birthday gift you have been waiting for?',
  buttonLabel: 'Click to Claim Your Real Birthday Gift',
  modalBadge: 'GOTCHA! 😌',
  modalTitle: 'Secret Gift Vault',
  modalMessage:
    'Intha yr intha gift vechuko: a virtual hug, this website specially made for you, and me — the biggest gift God gave to you. Love you soo soo soo muchh... smoochhhh💋',
  hugButtonLabel: 'Claim Virtual Hug',
  hugReplies: [
    'Virtual hug delivered! Tight squeeze incoming.',
    'Bonus hug unlocked! (Still no spoilers.)',
    'Okay fine, unlimited hugs for the birthday boy.',
  ],
  teaserBadge: 'Classified Parcel • No Spoilers',
  teaserTitle: 'Secret Gift Teaser',
  teaserLine: 'Something is on its way to make the little boy in you smile.',
  teaserSubline: 'Good things come to those who wait. ♡',
};

export const FOOTER = {
  line: 'Made with chaotic love & neon stardust for My shutumani',
  date: 'Happy Birthday • January 4, 2027',
};

/**
 * Floating romantic words & scrolling love ribbons scattered across the site.
 * Edit or add any pet names you like right here!
 */
export const LOVE_WORDS = [
  'my world',
  'my everything',
  'my shuttu',
  'my kunju',
  'always mine',
  'forever',
  'my safe place',
  'my guardian angel',
  'my favorite person',
  'my home',
  'only yours',
  'my handsome man',
  'my shutumani',
  'forever yours',
];
