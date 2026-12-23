export const siteConfig = {
  toName: "Zainab",
  fromName: "Murtaza",
  anniversaryDate: "28 December",
  anniversaryDateISO: "2026-12-28",
  opening: {
    greeting: "Hey, Zainab! 💗",
    invitation: "Before you enter, I have a little surprise for you...",
    envelopeLabel: "For Zainab, with love",
    envelopeNote: "Happy Anniversary, my love",
    openButton: "Open My Surprise ✨",
    musicButton: "Play our song ♪",
    musicPlayingLabel: "Music is playing ♪",
    welcomeHeading: "This one's all yours, Zainab! ❤️",
    welcomeLines: [
      "I know how much you love dancing, so I made a little world dedicated to you.",
      "Every step, every smile, every little moment... I love watching you do what makes you happy.",
      "Welcome to your little dance world.",
    ],
    beginButton: "Let's Begin 💗",
  },
  theatreClosing: {
    reprise: "And the best part of my life is having you in it.",
    invitation: "One more dance with me? Forever? ❤️",
  },
  hero: {
    tagline: "A little corner of the world, made just for you",
    title: "Happy Anniversary, Zainab",
    subtitle:
      "To the girl who turns every room into a stage and every moment into something beautiful.",
    dateLine: "28 December — celebrating you, us, and every beat in between",
  },
  gallery: {
    title: "Her World, Her Rhythm 🎀",
    subtitle: "Six little moments that show just how much you love to dance.",
  },
  featuredSection: {
    heading: "Do You Know What My Favourite View Is?",
    body: [
      "It's you. Especially when you're dancing.",
      "I don't know if you realise it, but there is something so beautiful about watching you do something you love. I could watch you dance a thousand times and never get bored.",
      "That day, I wanted to capture the moment, but I think I spent more time admiring you than recording you.",
      "You will always be my favourite person to watch. ❤️",
    ],
  },
  timeline: {
    title: "Little Moments, Big Feelings",
    subtitle: "A few memories I hold close (and so many more still to come).",
    items: [
      {
        date: "The day we met",
        title: "Where it all began",
        note: "The moment my world quietly changed for the better. (Edit this memory to make it yours.)",
      },
      {
        date: "A moment I'll never forget",
        title: "You, being you",
        note: "One of those ordinary days that became unforgettable because you were in it.",
      },
      {
        date: "28 December",
        title: "Our anniversary",
        note: "A reminder that loving you is my favourite thing I get to do.",
      },
      {
        date: "Every day after",
        title: "Still choosing you",
        note: "For every dance, every laugh, every quiet moment — I want it all with you.",
      },
    ],
  },
  loveLetter: {
    title: "A Little Letter For You",
    greeting: "My dearest Zainab,",
    paragraphs: [
      "There are so many things I love about you — the way you light up when music plays, the way your feet find a rhythm before you even realise it, the way you pour your whole heart into everything you do.",
      "Watching you dance is like watching happiness take shape. Whether you're practicing for hours, dancing with your friends, or just moving to a song in the moment — you make it look like magic.",
      "But more than that, I love the person you are. Your kindness, your smile, your dedication, your silly little moments — they all make my life so much brighter.",
      "On this anniversary, I just want you to know: I see you, I admire you, and I am so grateful that I get to love you.",
    ],
    signature: "Forever yours,",
    from: "Murtaza",
  },
  secretMessages: {
    title: "Little Secrets",
    subtitle: "Tap a heart to reveal a little something...",
    messages: [
      "You are my favourite notification. 💌",
      "I fall for you a little more every time you dance.",
      "Your smile is my favourite place to rest.",
      "I'd pick you, in every lifetime, every time.",
      "You + music = my favourite thing to watch.",
      "You're the best part of every day.",
    ],
  },
  neverForget: {
    title: "Things I Never Want You To Forget",
    subtitle:
      "Five little reminders from someone who loves you a little more every day. 💗",
    hearts: [
      {
        id: "favourite-person",
        title: "You're my favourite person.",
        message:
          "Out of all the people in this world, you're the one I want beside me. Always. ❤️",
      },
      {
        id: "never-stop-dancing",
        title: "Never stop dancing.",
        message:
          "I hope you never lose that happiness you get when you dance. I'll always be your biggest fan. 💃",
      },
      {
        id: "your-smile",
        title: "Your smile is my favourite thing.",
        message:
          "Even on the hardest days, your smile has a way of making everything feel better.",
      },
      {
        id: "cheering-for-you",
        title: "I'll always be cheering for you.",
        message:
          "Every dream, every performance, every little achievement. I'll always be proud of you.",
      },
      {
        id: "i-choose-you",
        title: "I choose you. Every single time.",
        message:
          "In every lifetime, through every song and every chapter, I'd still find my way back to you. 💗",
      },
    ],
    finalMessage: {
      heading: "And one last thing...",
      message: "You are, and always will be, my favourite love story. ❤️",
    },
  },
  finalSurprise: {
    question: "One more dance with me? Forever?",
    yesText: "Always & forever 💞",
    noText: "Hmm... try again 😄",
    acceptedMessage:
      "Yay! Here's to a lifetime of dances, laughs, and love. 💃❤️🕺",
  },
  closing: {
    lines: [
      "Zainab, never stop dancing, never stop smiling and never stop being you.",
      "I want to be there for every performance, every practice, every silly dance and every little moment in between.",
      "And if life is a song, I want to dance through every beat with you.",
    ],
    headline: "Happy Anniversary, my favourite girl. ❤️",
    signature: "Forever yours,",
    from: "Murtaza.",
  },
  music: {
    // Set to a file path like "/music/your-song.mp3" to use your own track.
    // Leave empty to use the built-in romantic melody.
    src: "",
    title: "A song for us",
  },
};

export type VideoItem = {
  id: string;
  file: string; // original filename (for reference)
  src: string; // web path
  poster: string;
  title: string;
  description: string;
  caption: string;
  featured?: boolean;
};

export const videos: VideoItem[] = [
  {
    id: "dance",
    file: "dance.mp4",
    src: "/videos/dance.mp4",
    poster: "/posters/dance.jpg",
    title: "Just Her, Just Magic",
    description: "Zainab dancing alone. She looks extremely adorable while dancing.",
    caption:
      "My favourite view, doing what she loves. That smile makes everything better. 🥹💕",
  },
  {
    id: "dancing-everytime",
    file: "dancing everytime.mp4",
    src: "/videos/dancing-everytime.mp4",
    poster: "/posters/dancing-everytime.jpg",
    title: "Any Chance to Dance",
    description: "Zainab dancing with her friends whenever she gets an opportunity.",
    caption:
      "Give her a little music and she'll find a reason to dance. Every. Single. Time. 😂💗",
  },
  {
    id: "practice-1",
    file: "practice 1.mp4",
    src: "/videos/practice-1.mp4",
    poster: "/posters/practice-1.jpg",
    title: "Practice, Part 1",
    description: "Her dance practice before her performance.",
    caption:
      "Behind every beautiful performance is a girl who gives it her all.",
  },
  {
    id: "practice-2",
    file: "practice 2.mp4",
    src: "/videos/practice-2.mp4",
    poster: "/posters/practice-2.jpg",
    title: "Practice, Part 2",
    description: "Another practice video for the same performance.",
    caption:
      "The dedication, the little steps, the endless practice. I admire it all.",
  },
  {
    id: "great-dance",
    file: "great dance.mp4",
    src: "/videos/great-dance.mp4",
    poster: "/posters/great-dance.jpg",
    title: "The One I Couldn't Stop Watching",
    description:
      "A video recorded by Murtaza while watching Zainab dance. He was so captivated by her dancing that he couldn't take his eyes off her.",
    caption:
      "I recorded this, but honestly, I forgot I was holding my phone. I just couldn't take my eyes off you. ❤️",
    featured: true,
  },
  {
    id: "last-bed-dance",
    file: "last B.ed dance.mp4",
    src: "/videos/last-bed-dance.mp4",
    poster: "/posters/last-bed-dance.jpg",
    title: "One Last Dance at B.Ed College",
    description:
      "Zainab practising her dance for the last time at her B.Ed college.",
    caption:
      "One last practice in a place filled with memories. Wherever life takes you, never stop dancing.",
  },
];
