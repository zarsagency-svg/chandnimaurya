export type StarReason = {
  id: number;
  title: string;
  short: string;
  note: string;
  x: number;
  y: number;
  size: number;
};

export const starReasons: StarReason[] = [
  {
    id: 1,
    title: "Your kind heart",
    short: "Softness is your superpower.",
    note: "You care in a way that makes people feel safe, seen and a little less alone. Never let a loud world convince you that your soft heart is anything other than extraordinary.",
    x: 17,
    y: 25,
    size: 15,
  },
  {
    id: 2,
    title: "Your beautiful chaos",
    short: "Ordinary becomes a story with you.",
    note: "A normal conversation becomes an hour, a small joke becomes a memory, and an ordinary day becomes something worth keeping. That is a very special kind of magic.",
    x: 48,
    y: 14,
    size: 20,
  },
  {
    id: 3,
    title: "The way you listen",
    short: "Even to the things left unsaid.",
    note: "With you, I never have to find the perfect words. You make room for the pauses, the rambling, the silence and the truth. Thank you for being that kind of friend.",
    x: 79,
    y: 28,
    size: 14,
  },
  {
    id: 4,
    title: "Your quiet courage",
    short: "You keep going, and it shows.",
    note: "Even on days when nobody claps for you, I hope you know your strength is seen. You are allowed to be proud of every tiny step, every restart and every brave little choice.",
    x: 31,
    y: 59,
    size: 17,
  },
  {
    id: 5,
    title: "Your irreplaceable laugh",
    short: "My favourite sound in any room.",
    note: "The real one. The uncontrollable one. The one that arrives mid-sentence and makes everybody else laugh too. I hope life keeps giving you a million reasons for that laugh.",
    x: 65,
    y: 56,
    size: 22,
  },
  {
    id: 6,
    title: "Simply, wonderfully you",
    short: "No reason needed. No upgrade required.",
    note: "Not for what you do, not for how much you achieve, and not for how brightly you shine for everyone else. You are loved simply because you are Chandni. That will always be enough.",
    x: 87,
    y: 76,
    size: 16,
  },
];

export type OpenWhenNote = {
  id: string;
  number: string;
  tab: string;
  title: string;
  preview: string;
  body: string[];
  postscript: string;
  color: string;
};

export const openWhenNotes: OpenWhenNote[] = [
  {
    id: "miss-me",
    number: "01",
    tab: "You miss me",
    title: "Open when you miss me",
    preview: "A little reminder that distance never gets the final say.",
    body: [
      "Close your eyes and think of our most ridiculous conversation—the one that made absolutely no sense to anybody but us. There. For a second, we are in the same room again.",
      "Missing you just means we have something worth missing. Until the next call, the next plan, the next laugh: I am only one message away. Always.",
    ],
    postscript: "P.S. You never need a reason to call. “I was thinking of you” is reason enough.",
    color: "#e8b4a0",
  },
  {
    id: "doubt",
    number: "02",
    tab: "You doubt yourself",
    title: "Open when you doubt yourself",
    preview: "Borrow my eyes until yours remember the truth.",
    body: [
      "You do not have to be fearless to be brave. You only have to take the next small step, even with shaky hands. I have seen how much strength you carry, especially on the days you think you have none.",
      "One difficult chapter does not get to rewrite your whole story. You are capable, deserving and so much more than your hardest moment.",
    ],
    postscript: "P.S. If you cannot believe in yourself today, that is okay. I will believe loudly enough for both of us.",
    color: "#b9addd",
  },
  {
    id: "laugh",
    number: "03",
    tab: "You need a laugh",
    title: "Open when you need a laugh",
    preview: "Emergency cheer, delivered without any actual jokes.",
    body: [
      "Imagine us trying to explain our friendship to someone very serious. Five minutes in, we would be laughing; ten minutes in, they would be questioning every life choice that brought them to this conversation.",
      "Now remember: somewhere in this world, your best friend is probably smiling at the exact same memory. Mission accomplished.",
    ],
    postscript: "P.S. If this did not work, send me the most random voice note possible. I will match your energy.",
    color: "#e7c879",
  },
  {
    id: "loud",
    number: "04",
    tab: "The world feels loud",
    title: "Open when the world feels too loud",
    preview: "You are allowed to take up space and take a break.",
    body: [
      "You do not have to answer everyone, fix everything or be okay on command. Put the phone down. Drink some water. Breathe in for four counts and out for six. Let the world wait for one gentle minute.",
      "Rest is not something you need to earn. Your worth does not get smaller when you slow down.",
    ],
    postscript: "P.S. No advice needed? Just say the word. I can simply sit with you in the quiet.",
    color: "#9bbfb4",
  },
  {
    id: "loved",
    number: "05",
    tab: "You forget you are loved",
    title: "Open when you forget how loved you are",
    preview: "Read this twice. Then read the last line again.",
    body: [
      "You matter in ways you may never fully see—in messages remembered, in laughs repeated, in the comfort people feel when your name appears on their screen. Your presence leaves warmth behind.",
      "On your brightest days and your messiest ones, there is no version of you that is too much or not enough. You are loved without conditions.",
    ],
    postscript: "P.S. I am so glad the universe put you in my life. So, so glad.",
    color: "#d69aaf",
  },
];

export const littleMoments = [
  {
    number: "I",
    title: "The “one last thing” conversations",
    text: "That somehow become seven more things, three stories and a completely different topic. Honestly, I would not have it any other way.",
  },
  {
    number: "II",
    title: "The look across the room",
    text: "No explanation. No words. Just one glance and we both know exactly what the other is thinking.",
  },
  {
    number: "III",
    title: "The laughter at nothing",
    text: "The kind where the joke stops mattering, our stomachs hurt, and trying to stop only makes it worse.",
  },
  {
    number: "IV",
    title: "The comfort of being unfiltered",
    text: "No performance. No perfect version. Just the weird, honest, wonderfully real us—and complete acceptance on both sides.",
  },
];

export const intentions = [
  { id: "dream", label: "A dream", color: "#f4d18b" },
  { id: "courage", label: "Courage", color: "#d3a6bc" },
  { id: "peace", label: "Peace", color: "#9ec9c1" },
  { id: "joy", label: "More joy", color: "#e8a881" },
];
