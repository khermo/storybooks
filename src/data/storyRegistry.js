import { christmasStoryData } from '../stories/christmas/story.js';
import { dinosaurStoryData } from '../stories/dinosaur/story.js';

const base = import.meta.env.BASE_URL;

export const stories = [
  {
    id: "christmas-adventure",
    title: "The Little Bear's Christmas Adventure",
    shortTitle: "Christmas Adventure",
    fullTitle: "The Little Bear's Christmas Adventure",
    description: "Join Benny the bear cub, Ruby the fox, Ollie the owl, and Snowball the bunny on a magical snowy Christmas Eve adventure!",
    readingTime: "3",
    sceneCount: 10,
    cover: `${base}assets/covers/christmas-adventure.webp`,
    available: true,
    series: "A Benny & Friends story",
    author: "My Little Storybooks",
    ages: "Ages 1–4",
    storyData: christmasStoryData,
  },
  {
    id: "dinosaur-adventure",
    title: "Dinosaur Adventure",
    shortTitle: "Dinosaur Adventure",
    fullTitle: "The Little Dinosaur's Big Discovery",
    description: "Join Rory, Trixie, Pip, Spike, and baby Sprout on a big prehistoric adventure full of friendly dinosaurs!",
    readingTime: "3",
    sceneCount: 8,
    cover: `${base}assets/covers/dinosaur-adventure.webp`,
    available: true,
    series: "A Rory & Friends story",
    author: "My Little Storybooks",
    ages: "Ages 1–4",
    storyData: dinosaurStoryData,
  },
  {
    id: "under-the-sea",
    title: "Under the Sea",
    shortTitle: "Under the Sea",
    fullTitle: "Sammy's Underwater Journey",
    description: "Dive into a sparkling coral reef with friendly sea turtles and smiling whales.",
    readingTime: "3",
    sceneCount: 8,
    cover: `${base}assets/covers/under-the-sea.webp`,
    available: false,
    author: "My Little Storybooks",
    ages: "Ages 1–4",
  },
  {
    id: "farm-friends",
    title: "Farm Friends",
    shortTitle: "Farm Friends",
    fullTitle: "A Day Down on the Farm",
    description: "Meet fluffy sheep, playful piglets, and curious calves in a warm sunny farmyard.",
    readingTime: "3",
    sceneCount: 8,
    cover: `${base}assets/covers/farm-friends.webp`,
    available: false,
    author: "My Little Storybooks",
    ages: "Ages 1–4",
  },
  {
    id: "safari-adventure",
    title: "Safari Adventure",
    shortTitle: "Safari Adventure",
    fullTitle: "Little Giraffe's Tall Safari",
    description: "Journey across the golden savanna with cheerful giraffes and friendly elephants.",
    readingTime: "3",
    sceneCount: 8,
    cover: `${base}assets/covers/safari-adventure.webp`,
    available: false,
    author: "My Little Storybooks",
    ages: "Ages 1–4",
  },
  {
    id: "bedtime-stories",
    title: "Bedtime Stories",
    shortTitle: "Bedtime Stories",
    fullTitle: "Goodnight Little Bear",
    description: "Settle in for a cozy sleep under the starry night sky with gentle lullabies and glowing fireflies.",
    readingTime: "3",
    sceneCount: 8,
    cover: `${base}assets/covers/bedtime-stories.webp`,
    available: false,
    author: "My Little Storybooks",
    ages: "Ages 1–4",
  }
];

export function getStoryById(id) {
  return stories.find(s => s.id === id) || null;
}

export { stories as storyRegistry };
