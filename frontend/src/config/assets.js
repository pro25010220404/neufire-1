// 统一资源路径配置。
// 默认使用 COS；如需切换 CDN/其他桶，在 frontend/.env.local 设置：
// VITE_COS_BASE_URL=https://your-cdn.example.com
// 如需临时使用本地图片，设置为空：VITE_COS_BASE_URL=
const DEFAULT_COS_BASE =
  "https://student-1387505081.cos.ap-guangzhou.myqcloud.com";

const configuredBase = import.meta.env.VITE_COS_BASE_URL;

export const COS_BASE =
  configuredBase === undefined
    ? DEFAULT_COS_BASE
    : configuredBase.replace(/\/+$/, "");

export const COS_ASSET_BASE = COS_BASE ? `${COS_BASE}/assets` : "/assets";

export function cosAsset(path) {
  const clean = String(path)
    .replace(/^\/+/, "")
    .replace(/^assets\//, "");
  return `${COS_ASSET_BASE}/${clean}`;
}

// 旧版 pageDocument 是整段 HTML 字符串，统一把 assets/ 下的图片换成 COS 地址。
// 同时处理 assets/pages/ 动态前缀和 assets/xxx.png 这种完整图片路径；
// 不影响 assets/nav-shell.css、assets/nav-shell.js、_vendor 等非图片资源。
export function withCosAssets(html) {
  if (!COS_BASE) return String(html);

  // 先保护已经写死的 http(s) 地址，避免 COS 地址里的 /assets/ 被二次拼接。
  const urls = [];
  const protectedHtml = String(html).replace(
    /https?:\/\/[^\s"'<>]+/g,
    (url) => {
      const token = `__NEUMETA_URL_${urls.length}__`;
      urls.push(url);
      return token;
    },
  );

  const replaced = protectedHtml.replace(
    /\/?assets\/(?:pages\/|dungeon\/|[^"')\s]+\.(?:png|jpe?g|webp|gif|svg))/g,
    (match) => {
      const clean = match.replace(/^\/?assets\//, "");
      return `${COS_ASSET_BASE}/${clean}`;
    },
  );

  return replaced.replace(
    /__NEUMETA_URL_(\d+)__/g,
    (_, index) => urls[Number(index)] || "",
  );
}
