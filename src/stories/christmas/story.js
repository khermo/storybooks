const base = import.meta.env.BASE_URL;

export const christmasStoryData = {
  id: "christmas-adventure",
  title: "The Little Bear's Christmas Adventure",
  opening: {
    kicker: "A Christmas story",
    lead: "The Little Bear’s",
    em: "Christmas Adventure",
  },
  backgroundTapLabel: "Make sparkles in the snow",
  backgroundFeedback: "Twinkle!",
  backgroundTone: "snow",
  endingText: "Thanks for reading with Benny, Ruby, Ollie, Snowball, and Santa.",
  scenes: [
    {
      id: "scene-1",
      number: 1,
      title: "Christmas Is Coming!",
      text: "It's Christmas Eve! Benny wakes up in his cozy forest home. Snowflakes fall outside.",
      image: `${base}assets/scenes/christmas/scene-01.webp`,
      alt: "Benny the bear cub waking up in a cozy snowy den",
      snow: { count: 25, seed: 101 },
      lights: { top: "15%", left: "20%", right: "20%" },
      opening: true,
      interactions: [
        {
          id: "benny-wave",
          label: "Tap Benny",
          type: "character",
          effect: "bounce",
          x: 50, y: 55, w: 30, h: 40,
          feedback: "Good morning, Benny!",
          sound: "benny",
          bubble: "above"
        },
        {
          id: "window-snow",
          label: "Tap Window",
          type: "object",
          effect: "glow",
          x: 20, y: 30, w: 25, h: 30,
          feedback: "Brrr, it's snowing outside!",
          sound: "sparkle",
          bubble: "below"
        }
      ]
    },
    {
      id: "scene-2",
      number: 2,
      title: "A Christmas Surprise",
      text: "Look! Ruby is playing outside in the soft white snow!",
      image: `${base}assets/scenes/christmas/scene-02.webp`,
      alt: "Ruby the red fox playing in the snow",
      snow: { count: 30, seed: 102 },
      lights: { top: "10%", left: "15%", right: "15%" },
      interactions: [
        {
          id: "ruby-jump",
          label: "Tap Ruby",
          type: "character",
          effect: "jump",
          x: 55, y: 50, w: 28, h: 38,
          feedback: "Wheee! Catch me!",
          sound: "ruby",
          bubble: "above"
        },
        {
          id: "snowbank",
          label: "Tap Snowbank",
          type: "object",
          effect: "wiggle",
          x: 25, y: 70, w: 35, h: 25,
          feedback: "So fluffy and cold!",
          sound: "chime",
          bubble: "above"
        }
      ]
    },
    {
      id: "scene-3",
      number: 3,
      title: "Friends Together",
      text: "Hello, friends! Benny and Ruby find Ollie and Snowball in the snowy woods.",
      image: `${base}assets/scenes/christmas/scene-03.webp`,
      alt: "Benny, Ruby, Ollie and Snowball together in the snow",
      snow: { count: 35, seed: 103 },
      lights: { top: "12%", left: "10%", right: "10%" },
      interactions: [
        {
          id: "ollie-hoot",
          label: "Tap Ollie",
          type: "character",
          effect: "bounce",
          x: 30, y: 45, w: 22, h: 32,
          feedback: "Hoot hoot! Merry Christmas!",
          sound: "ollie",
          bubble: "above"
        },
        {
          id: "snowball-hop",
          label: "Tap Snowball",
          type: "character",
          effect: "jump",
          x: 70, y: 65, w: 22, h: 30,
          feedback: "Hop hop! Let's play!",
          sound: "snowball",
          bubble: "above"
        }
      ]
    },
    {
      id: "scene-4",
      number: 4,
      title: "Decorating the Christmas Tree",
      text: "Let's decorate the big Christmas tree with sparkling lights and colorful ornaments!",
      image: `${base}assets/scenes/christmas/scene-04.webp`,
      alt: "The friends decorating a glowing Christmas tree",
      snow: { count: 20, seed: 104 },
      lights: { top: "10%", left: "25%", right: "25%" },
      interactions: [
        {
          id: "tree-lights",
          label: "Turn on Lights",
          type: "lights",
          effect: "glow",
          x: 50, y: 40, w: 40, h: 55,
          feedback: "Ooh, twinkling lights!",
          sound: "lights",
          bubble: "above"
        },
        {
          id: "ornament-wiggle",
          label: "Tap Ornament",
          type: "object",
          effect: "wiggle",
          x: 35, y: 55, w: 15, h: 15,
          feedback: "Sparkling bright!",
          sound: "sparkle",
          bubble: "below"
        }
      ]
    },
    {
      id: "scene-5",
      number: 5,
      title: "The Missing Star",
      text: "Oh no! Where did the golden tree star go? Let's look up high!",
      image: `${base}assets/scenes/christmas/scene-05.webp`,
      alt: "The friends looking up at the top of the tree where the star is missing",
      snow: { count: 25, seed: 105 },
      lights: { top: "15%", left: "30%", right: "30%" },
      interactions: [
        {
          id: "missing-star-spot",
          label: "Search Treetop",
          type: "object",
          effect: "wiggle",
          x: 50, y: 20, w: 25, h: 25,
          feedback: "Where is our star?",
          sound: "chime",
          bubble: "below"
        },
        {
          id: "benny-look",
          label: "Tap Benny",
          type: "character",
          effect: "bounce",
          x: 40, y: 65, w: 25, h: 30,
          feedback: "I'll help you look!",
          sound: "benny",
          bubble: "above"
        }
      ]
    },
    {
      id: "scene-6",
      number: 6,
      title: "A Special Visitor",
      text: "Ho ho ho! Santa arrives in his magical flying sleigh with his reindeer!",
      image: `${base}assets/scenes/christmas/scene-06.webp`,
      alt: "Santa Claus arriving in his sleigh with reindeer",
      snow: { count: 40, seed: 106 },
      lights: { top: "8%", left: "20%", right: "20%" },
      interactions: [
        {
          id: "santa-ho",
          label: "Tap Santa",
          type: "character",
          effect: "bounce",
          x: 50, y: 40, w: 35, h: 45,
          feedback: "Ho ho ho! Merry Christmas!",
          sound: "santa",
          bubble: "above"
        },
        {
          id: "sleigh-bells",
          label: "Ring Bells",
          type: "object",
          effect: "wiggle",
          x: 75, y: 35, w: 20, h: 25,
          feedback: "Jingle bell sleigh!",
          sound: "chime",
          bubble: "below"
        }
      ]
    },
    {
      id: "scene-7",
      number: 7,
      title: "The Christmas Star",
      text: "Santa helps the friends find the shining golden star! Hooray!",
      image: `${base}assets/scenes/christmas/scene-07.webp`,
      alt: "Santa placing the glowing golden star atop the tree with the friends",
      snow: { count: 30, seed: 107 },
      lights: { top: "10%", left: "25%", right: "25%" },
      interactions: [
        {
          id: "golden-star",
          label: "Tap Star",
          type: "object",
          effect: "glow",
          x: 50, y: 15, w: 25, h: 25,
          feedback: "It shines so bright!",
          sound: "star",
          bubble: "below"
        },
        {
          id: "friends-cheer",
          label: "Tap Friends",
          type: "character",
          effect: "jump",
          x: 45, y: 65, w: 35, h: 30,
          feedback: "Hooray for the star!",
          sound: "magic",
          bubble: "above"
        }
      ]
    },
    {
      id: "scene-8",
      number: 8,
      title: "Christmas Presents",
      text: "Santa brings wonderful presents for everyone. A present for you, and one for you!",
      image: `${base}assets/scenes/christmas/scene-08.webp`,
      alt: "Santa giving presents to Benny, Ruby, Ollie and Snowball",
      snow: { count: 20, seed: 108 },
      lights: { top: "12%", left: "20%", right: "20%" },
      interactions: [
        {
          id: "open-presents",
          label: "Open Present",
          type: "object",
          effect: "bounce",
          x: 55, y: 65, w: 25, h: 28,
          feedback: "A wonderful surprise!",
          sound: "present",
          bubble: "above"
        },
        {
          id: "santa-smile",
          label: "Tap Santa",
          type: "character",
          effect: "glow",
          x: 35, y: 45, w: 25, h: 35,
          feedback: "Merry Christmas to all!",
          sound: "santa",
          bubble: "above"
        }
      ]
    },
    {
      id: "scene-9",
      number: 9,
      title: "A Christmas Hug",
      text: "The friends gather around the glowing tree for a big warm group hug.",
      image: `${base}assets/scenes/christmas/scene-09.webp`,
      alt: "Benny, Ruby, Ollie and Snowball sharing a warm group hug",
      snow: { count: 25, seed: 109 },
      lights: { top: "15%", left: "20%", right: "20%" },
      interactions: [
        {
          id: "group-hug",
          label: "Tap Friends",
          type: "character",
          effect: "bounce",
          x: 50, y: 55, w: 40, h: 40,
          feedback: "Christmas is best with friends!",
          sound: "hug",
          bubble: "above"
        }
      ]
    },
    {
      id: "scene-10",
      number: 10,
      title: "Merry Christmas!",
      text: "Santa and all the friends wave goodbye. Merry Christmas! We love you!",
      image: `${base}assets/scenes/christmas/scene-10.webp`,
      alt: "Santa and all woodland animal friends waving goodbye",
      snow: { count: 30, seed: 110 },
      lights: { top: "10%", left: "20%", right: "20%" },
      interactions: [
        {
          id: "wave-goodbye",
          label: "Wave Goodbye",
          type: "character",
          effect: "wiggle",
          x: 50, y: 50, w: 45, h: 45,
          feedback: "Merry Christmas! See you next year!",
          sound: "chime",
          bubble: "above"
        }
      ]
    }
  ]
};
