# NeuMeta Frontend

React + Vite + React Router frontend.

## Run

```bash
cd frontend
npm install
npm run dev
```

Build:

```bash
cd frontend
npm run build
npm run preview
```

## Structure

```text
frontend/
  public/
    assets/                 # images, map art, shared legacy CSS
    _vendor/                # Vue / React / Babel vendor files
    neufire-*.html          # legacy pages still being migrated
  src/
    api/                    # API clients
    assets/                 # React-owned assets
    components/
      layout/NavShell.jsx
      legacy/LegacyFrame.jsx
      ui/
    context/
    data/
    hooks/
    pages/
      Map/
      MapBook/
      LearningDungeon/
      Buddy/
      LearningProfile/
      MessageCenter/
      Assistant/
      ProfileCenter/
      TaskDetail/           # fully migrated React page
    redux/
    services/
    utils/
    App.jsx
    main.jsx
    styles.css
  index.html
  package.json
  vite.config.js
```

## Routes

| Route | Page |
| --- | --- |
| `/` | redirect to `/map` |
| `/map` | 放学地图 |
| `/map-book` | 地图绘本 |
| `/dungeon` | 学习副本 |
| `/buddy` | 搭子空间 |
| `/learning-profile` | 学习画像 |
| `/messages` | 消息中心 |
| `/assistant` | AI 助手 |
| `/account` | 个人中心 |
| `/task` | 任务详情（纯 React） |

## Migration status

`TaskDetail` is now a real React page (`index.jsx` + `styles.css` + shared `NavShell`), with no HTML reference. The remaining pages are full Vue/Babel applications and are still rendered through `LegacyFrame` from `public/` so their behavior is preserved while they are migrated page by page.

For static hosting, configure history fallback to `index.html` so clean React routes work on refresh.
