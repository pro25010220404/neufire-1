# NeuMeta React

React + Vite + React Router shell for the existing NeuMeta pages.

## Run

```bash
npm install
npm run dev
```

Production build:

```bash
npm run build
npm run preview
```

## Routing

| Route | Page | Legacy file |
| --- | --- | --- |
| `/map` | 放学地图 | `neufire-lucky-infinite-route.html` |
| `/map-book` | 地图绘本 | `neufire-map-book.html` |
| `/dungeon` | 学习副本 | `neufire-learning-dungeon.html` |
| `/buddy` | 搭子空间 | `neufire-buddy-space.html` |
| `/learning-profile` | 学习画像 | `neufire-learning-profile.html` |
| `/messages` | 消息中心 | `neufire-message-center.html` |
| `/assistant` | AI 助手 | `neufire-assistant.html` |
| `/account` | 个人中心 | `neufire-profile-center.html` |
| `/task` | 任务详情 | `neufire-task-detail.html` |

`/` redirects to `/map`.

## Structure

```text
src/
  main.jsx
  App.jsx
  styles.css
  components/LegacyFrame.jsx
  pages/
    Map/
    MapBook/
    LearningDungeon/
    Buddy/
    LearningProfile/
    MessageCenter/
    Assistant/
    ProfileCenter/
    TaskDetail/
```

Each page folder owns one route component. The original HTML pages are kept unchanged and rendered inside `LegacyFrame` so their Vue/React/Babel behavior and styling stay intact. `LegacyFrame` also intercepts legacy `.html` links and maps them to React Router routes.

## Build notes

`vite.config.js` copies `assets/`, `_vendor/`, and all `neufire-*.html` files into `dist` so the legacy pages keep working in production.

For a static host, configure history fallback so unknown routes serve `index.html` (for example, Vite preview, Netlify `/* -> /index.html`, or an Nginx `try_files` rule).
