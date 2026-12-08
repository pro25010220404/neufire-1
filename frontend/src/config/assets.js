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
export const COS_PAGES_BASE = `${COS_ASSET_BASE}/pages`;

export function cosAsset(path) {
  const clean = String(path)
    .replace(/^\/+/, "")
    .replace(/^assets\//, "");
  return `${COS_ASSET_BASE}/${clean}`;
}

// 旧版 pageDocument 是整段 HTML 字符串，统一把 assets/pages/ 换成 COS 地址。
// 只替换图片目录，不影响 assets/nav-shell.css、assets/nav-shell.js 和 _vendor。
export function withCosAssets(html) {
  if (!COS_BASE) return String(html);
  return String(html).replace(
    /\/?assets\/pages\//g,
    `${COS_PAGES_BASE}/`,
  );
}
