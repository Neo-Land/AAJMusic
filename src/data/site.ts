// Core site content. Edit here; components read from this file.

// Images are still hotlinked from the old Wix site. Download the originals
// into src/assets/ before the Wix plan is cancelled.
const wix = (id: string, w = 1600) =>
  `https://static.wixstatic.com/media/${id}/v1/fit/w_${w},h_${w},q_85,enc_auto/image.jpg`;

export const site = {
  name: "Alex Alessandroni Jr.",
  tagline: "Pianist · Composer · Arranger · Musical Director",
  roles: ["Pianist", "Composer", "Arranger", "Musical Director"],
  description:
    "Rome-born, Berklee-trained pianist, composer and musical director. Since 1988, keyboardist and MD for Christina Aguilera, Pink, Nelly Furtado, Babyface, Bobby Brown, Natalie Cole and Paul Stanley. Now offering piano lessons.",

  lessonsUrl: "https://calendly.com/aajmusic",
  albumUrl: "https://lnk.to/Melodies_of_Life",

  images: {
    hero: wix("6713dc_9292e1bc8ef14266b31fd60b466e215d~mv2.jpg", 1800),
    heroWide: wix("6713dc_d207867fb7f146109f8dc3e4c6bb5085~mv2.jpg", 2000),
    album: wix("6713dc_ef91d147d2de441c8c2bc90ecbe5d16c~mv2.jpg", 900),
    pinkRehearsal: wix("6713dc_301dc1638146476583c744ebd145be22~mv2.png", 1200),
  },

  socials: [
    { name: "Instagram", href: "https://www.instagram.com/aajmusic" },
    { name: "YouTube", href: "https://www.youtube.com/@AlexAlessandroniJr" },
    { name: "Spotify", href: "https://open.spotify.com/artist/0eTGOMmzckCRRNXSQfP88s" },
    { name: "Apple Music", href: "https://music.apple.com/us/artist/alex-alessandroni-jr/1693127935" },
    { name: "Facebook", href: "https://www.facebook.com/alexalessandronijr" },
  ],

  spotifyArtistId: "0eTGOMmzckCRRNXSQfP88s",
} as const;

// The Rome → Boston → LA story, split from the old one-paragraph bio.
export const story = [
  {
    place: "Rome",
    era: "Early years",
    title: "Born into the music",
    body:
      "Raised in Rome, Alex began classical piano as a child in a house full of music. His father is the guitarist and whistler heard on “A Fistful of Dollars” and many of the world-famous Spaghetti Western soundtracks.",
  },
  {
    place: "Rome",
    era: "Age 18",
    title: "The Rome Symphony Orchestra",
    body:
      "By eighteen he had been chosen to perform with the Rome Symphony Orchestra, but American music was already pulling him across the ocean.",
  },
  {
    place: "Boston",
    era: "Berklee",
    title: "Berklee College of Music",
    body: "He moved to Boston to study at Berklee, immersing himself in jazz, R&B and the American songbook.",
  },
  {
    place: "Los Angeles",
    era: "1988 → today",
    title: "A career on the world's biggest stages",
    body:
      "In Los Angeles he became the keyboardist and musical director that artists call on, performing, directing and recording with Babyface, Whitney Houston, Christina Aguilera, Pink, Nelly Furtado, Natalie Cole, Paul Stanley and many more.",
  },
] as const;

// Big names for the "played with" strip.
export const playedWith = [
  "Whitney Houston",
  "Christina Aguilera",
  "Pink",
  "Babyface",
  "Nelly Furtado",
  "Natalie Cole",
  "Toni Braxton",
  "Paul Stanley",
  "Bobby Brown",
  "LeAnn Rimes",
  "Faith Evans",
  "Chaka Khan",
  "Patti LaBelle",
  "En Vogue",
  "Mike Patton",
  "Don Felder",
] as const;

export const albumVideos = [
  { id: "1NGDiTT-f28", title: "A Parent's Love", duration: "3:03" },
  { id: "pQ50Xw1v4hs", title: "Sunrise", duration: "2:43" },
  { id: "oJxaDFBNlNc", title: "Winter Turns to Spring", duration: "4:20" },
  { id: "IfOeHN4EUCI", title: "The Unknown", duration: "3:56" },
] as const;

// Performance clips. The videos themselves are hosted on Wix. Upload them to
// YouTube (unlisted is fine) and fill in youtubeId to make them playable.
const wixPoster = (id: string) => `https://static.wixstatic.com/media/${id}/v1/fill/w_1190,h_669,enc_auto/file.jpeg`;
export const performanceClips: { title: string; poster: string; duration: string; youtubeId?: string }[] = [
  { title: "With En Vogue on the Rosie O'Donnell Show", poster: wixPoster("6713dc_4d5c96badcf84754bcca44ed1d016dfaf002.jpg"), duration: "3:21" },
  { title: "With Bobby Brown & Whitney Houston in Manila", poster: wixPoster("6713dc_30e9eefef3df4ce88f7efa1cfb847dfaf002.jpg"), duration: "0:41" },
  { title: "With Christina Aguilera in Vancouver", poster: wixPoster("6713dc_f26fb3c78f6648589fb3bb72515c0fdbf002.jpg"), duration: "3:05" },
  { title: "With Babyface on Jay Leno", poster: wixPoster("6713dc_9d4d09581013425984be754ec5600819f002.jpg"), duration: "0:18" },
  { title: "In Aspen with Cheche Alara and Orchestra", poster: wixPoster("6713dc_b189e650ab2d4ab7a5fe32b6c6b9cca2f002.jpg"), duration: "0:50" },
  { title: "Conducting the big band arrangement for Jovanotti's “Tu Mi Porti Su” at Cherokee Studios", poster: wixPoster("6713dc_d289c4d99e054e6aaf84891e4355c389f002.jpg"), duration: "4:06" },
];

// TODO: confirm details with Alex.
export const lessons = {
  headline: "Learn piano from a musician who's played the world's biggest stages",
  intro:
    "Private 1:1 lessons online, or in person in Los Angeles, shaped around you, whether you're touching the keys for the first time or preparing for the gig. Classical foundations, contemporary styles, and the real-world musicianship that comes from three decades on tour and in the studio. Not sure where to start? Book a free consultation call.",
  offerings: [
    { title: "Piano & keyboard", body: "Technique, reading, chords and voicings, from classical repertoire to pop, R&B and jazz." },
    { title: "Composition & arranging", body: "Write, arrange and orchestrate your own music, from lead sheet to full band." },
    { title: "Performance & MD skills", body: "Playing with a band, running rehearsals, and the craft of musical direction." },
  ],
} as const;
