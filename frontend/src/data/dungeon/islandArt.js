import { cosAsset } from "../../config/assets";

const islandThumb = (index) =>
  cosAsset(`pages/dungeon/islands/thumbs/isle-${index}.webp`);
const routeArt = (name) =>
  cosAsset(`pages/dungeon/routes/route-${name}.webp`);

export const HOME_ART = {
  src: cosAsset("pages/dungeon/islands/home.webp"),
  w: 775,
  h: 745,
};

export const ISLAND_ART = [
  {
    src: islandThumb(0),
    w: 480,
    h: 360,
    route: {
      src: routeArt("city"),
      w: 645,
      h: 423,
      pts: [
        [34, 70],
        [43, 52],
        [57, 32],
        [64, 72],
      ],
    },
  },
  {
    src: islandThumb(1),
    w: 480,
    h: 360,
    route: {
      src: routeArt("campus"),
      w: 591,
      h: 395,
      pts: [
        [20, 56],
        [45, 31],
        [72, 45],
        [70, 72],
      ],
    },
  },
  {
    src: islandThumb(2),
    w: 480,
    h: 360,
    route: {
      src: routeArt("art"),
      w: 446,
      h: 424,
      pts: [
        [23, 85],
        [48, 57],
        [66, 25],
        [82, 54],
      ],
    },
  },
  {
    src: islandThumb(3),
    w: 480,
    h: 360,
    route: {
      src: routeArt("mountain"),
      w: 489,
      h: 394,
      pts: [
        [27, 51],
        [47, 36],
        [69, 25],
        [82, 71],
      ],
    },
  },
  {
    src: islandThumb(4),
    w: 480,
    h: 360,
    route: {
      src: routeArt("code"),
      w: 523,
      h: 393,
      pts: [
        [28, 58],
        [46, 42],
        [68, 29],
        [81, 70],
      ],
    },
  },
  {
    src: islandThumb(5),
    w: 480,
    h: 360,
    route: {
      src: routeArt("ruins"),
      w: 572,
      h: 403,
      pts: [
        [33, 52],
        [42, 36],
        [62, 24],
        [77, 72],
      ],
    },
  },
];
