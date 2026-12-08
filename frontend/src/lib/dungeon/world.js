export const WORLD_W = 2700;
export const WORLD_H = 2100;

export function computeFit(home, islands, viewportWidth, viewportHeight) {
  const items = [home, ...islands];
  let minX = 1e9;
  let minY = 1e9;
  let maxX = -1e9;
  let maxY = -1e9;

  items.forEach((item) => {
    const edge = item.r * 1.08 + 16;
    minX = Math.min(minX, item.x - edge);
    maxX = Math.max(maxX, item.x + edge);
    minY = Math.min(minY, item.y - edge);
    maxY = Math.max(maxY, item.y + edge + 18);
  });

  const padL = 24;
  const padR = 24;
  const padT = 24;
  const padB = 124;
  const areaWidth = Math.max(200, viewportWidth - padL - padR);
  const areaHeight = Math.max(160, viewportHeight - padT - padB);
  const boundWidth = Math.max(1, maxX - minX);
  const boundHeight = Math.max(1, maxY - minY);
  const scale = Math.min(
    areaWidth / boundWidth,
    areaHeight / boundHeight,
    1.15,
  );

  return {
    s: scale,
    tx: padL + areaWidth / 2 - (scale * (minX + maxX)) / 2,
    ty: padT + areaHeight / 2 - (scale * (minY + maxY)) / 2,
  };
}

export function clampCamera(cam, viewportWidth, viewportHeight) {
  const next = { ...cam };
  const width = WORLD_W * cam.s;
  const height = WORLD_H * cam.s;

  if (width > viewportWidth) {
    next.tx = Math.min(40, Math.max(viewportWidth - width - 40, next.tx));
  }
  if (height > viewportHeight) {
    next.ty = Math.min(40, Math.max(viewportHeight - height - 40, next.ty));
  }

  return next;
}

export function focusCamera(island, viewportWidth, viewportHeight) {
  let centerX;
  let centerY;
  let target;

  if (viewportWidth <= 860) {
    centerX = viewportWidth / 2;
    centerY = viewportHeight * 0.37;
    target = Math.min(viewportWidth * 0.92, (viewportHeight - 170) * 0.8);
  } else {
    const popLeft =
      viewportWidth > 1080 ? viewportWidth - 334 : viewportWidth - 354;
    target = Math.min((viewportWidth - 360) * 0.98, viewportHeight * 0.99);
    centerX = Math.min(viewportWidth / 2, popLeft - 0.46 * target);
    centerY = viewportHeight * 0.47;
  }

  const scale = Math.min(2.8, Math.max(0.85, target / (2 * island.r)));

  return {
    s: scale,
    tx: centerX - scale * island.x,
    ty: centerY - scale * island.y,
  };
}
