import routeArt from "../../assets/clean/route-art.png";
import routeCampus from "../../assets/clean/route-campus.png";
import routeCity from "../../assets/clean/route-city.png";
import routeCode from "../../assets/clean/route-code.png";
import routeMountain from "../../assets/clean/route-mountain.png";
import routeRuins from "../../assets/clean/route-ruins.png";

import isle0 from "../../assets/island/thumbs/isle-0.png";
import isle1 from "../../assets/island/thumbs/isle-1.png";
import isle2 from "../../assets/island/thumbs/isle-2.png";
import isle3 from "../../assets/island/thumbs/isle-3.png";
import isle4 from "../../assets/island/thumbs/isle-4.png";
import isle5 from "../../assets/island/thumbs/isle-5.png";

export const HOME_ART = {
  src: "/assets/island/clean/home.png",
  w: 775,
  h: 745,
};

export const ISLAND_ART = [
  {
    src: isle0,
    w: 480,
    h: 360,
    route: {
      src: routeCity,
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
    src: isle1,
    w: 480,
    h: 360,
    route: {
      src: routeCampus,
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
    src: isle2,
    w: 480,
    h: 360,
    route: {
      src: routeArt,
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
    src: isle3,
    w: 480,
    h: 360,
    route: {
      src: routeMountain,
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
    src: isle4,
    w: 480,
    h: 360,
    route: {
      src: routeCode,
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
    src: isle5,
    w: 480,
    h: 360,
    route: {
      src: routeRuins,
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
