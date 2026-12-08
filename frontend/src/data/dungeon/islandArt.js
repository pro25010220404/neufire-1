const ISLE_BASE = "https://student-1387505081.cos.ap-guangzhou.myqcloud.com/assets/thumbs";

const isle0 = `${ISLE_BASE}/isle-0.png`;
const isle1 = `${ISLE_BASE}/isle-1.png`;
const isle2 = `${ISLE_BASE}/isle-2.png`;
const isle3 = `${ISLE_BASE}/isle-3.png`;
const isle4 = `${ISLE_BASE}/isle-4.png`;
const isle5 = `${ISLE_BASE}/isle-5.png`;

const ROUTE_BASE = "https://student-1387505081.cos.ap-guangzhou.myqcloud.com/assets/clean";

const routeArt = `${ROUTE_BASE}/route-art.png`;
const routeCampus = `${ROUTE_BASE}/route-campus.png`;
const routeCity = `${ROUTE_BASE}/route-city.png`;
const routeCode = `${ROUTE_BASE}/route-code.png`;
const routeMountain = `${ROUTE_BASE}/route-mountain.png`;
const routeRuins = `${ROUTE_BASE}/route-ruins.png`;

export const HOME_ART = {
  src: "https://student-1387505081.cos.ap-guangzhou.myqcloud.com/assets/island/clean/home.png",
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
