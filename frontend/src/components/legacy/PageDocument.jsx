import { useEffect, useMemo } from "react";
import { useNavigate } from "react-router-dom";

const FILE_ROUTES = {
  "neufire-lucky-infinite-route.html": "/map",
  "neufire-map-book.html": "/map-book",
  "neufire-learning-dungeon.html": "/dungeon",
  "neufire-buddy-space.html": "/buddy",
  "neufire-learning-profile.html": "/learning-profile",
  "neufire-message-center.html": "/messages",
  "neufire-assistant.html": "/assistant",
  "neufire-profile-center.html": "/account",
  "neufire-task-detail.html": "/task",
};

const BRIDGE = `<script>
(function () {
  function send(href) {
    try { parent.postMessage({ type: 'legacy-route', href: href }, '*') } catch (e) {}
  }
  document.addEventListener('click', function (event) {
    var anchor = event.target && event.target.closest ? event.target.closest('a[href]') : null
    if (!anchor) return
    var href = anchor.getAttribute('href')
    if (!href || href.charAt(0) === '#' || /^(https?:|mailto:|tel:)/i.test(href) || anchor.target === '_blank') return
    if (!/\\.html([?#]|$)/i.test(href)) return
    event.preventDefault()
    send(href)
  }, true)
})();
</script>`;

function prepareDocument(doc) {
  let output = doc;
  output = output.replace(
    /<head([^>]*)>/i,
    '<head$1><base href="/"><style>.hn-house,.hn-mask,.hn-drawer,.house-tab,.nav-mask,.nav-drawer{display:none!important}</style>',
  );
  output = output.replace(
    /location\.href\s*=\s*['"](neufire-[^'"]+?\.html)['"]/g,
    "parent.postMessage({type:'legacy-route',href:'$1'},'*')",
  );
  if (/<\/body>/i.test(output))
    output = output.replace(/<\/body>/i, `${BRIDGE}</body>`);
  else output += BRIDGE;
  return output;
}

function routeFor(href) {
  const url = new URL(href, window.location.origin);
  const file = url.pathname.split("/").pop() || "";
  const route = FILE_ROUTES[file];
  if (!route) return null;
  // 保留查询串（如学习副本 ?course=os 定位岛屿）
  return url.search ? `${route}${url.search}` : route;
}

export default function PageDocument({ doc, title }) {
  const navigate = useNavigate();
  const srcDoc = useMemo(() => prepareDocument(doc), [doc]);

  useEffect(() => {
    function onMessage(event) {
      if (event.data?.type !== "legacy-route") return;
      const target = routeFor(event.data.href);
      if (target) navigate(target);
    }
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, [navigate]);

  return <iframe className="legacy-frame" title={title} srcDoc={srcDoc} />;
}
