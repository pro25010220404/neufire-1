import { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { withCosAssets } from "../../config/assets";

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
  let output = withCosAssets(doc);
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
  if (href.startsWith("/")) return href;
  const url = new URL(href, window.location.origin);
  const file = url.pathname.split("/").pop() || "";
  const route = FILE_ROUTES[file];
  if (!route) return null;
  // 保留查询串（如学习副本 ?course=os 定位岛屿）
  return url.search ? `${route}${url.search}` : route;
}

export default function PageDocument({ doc, title }) {
  const navigate = useNavigate();
  const frameRef = useRef(null);
  const [ready, setReady] = useState(false);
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

  useEffect(() => {
    const frame = frameRef.current;
    if (!frame) return;

    let cancelled = false;
    const apply = () => {
      if (cancelled) return;
      try {
        const win = frame.contentWindow;
        const settle = () => {
          if (cancelled) return;
          win.scrollTo(0, 0);
          win.dispatchEvent(new Event("resize"));
        };
        settle();

        // Let the legacy page finish its first layout and image decode before
        // revealing the iframe. Without this, percentage-positioned hero art
        // can settle at the wrong vertical position on the first frame.
        [80, 220, 480, 760].forEach((delay) => setTimeout(settle, delay));
        requestAnimationFrame(() => {
          settle();
          requestAnimationFrame(() => {
            settle();
            setTimeout(() => {
              settle();
              if (!cancelled) setReady(true);
            }, 420);
          });
        });
      } catch {
        setReady(true);
      }
    };

    const observer = new ResizeObserver(() => {
      try {
        frame.contentWindow?.dispatchEvent(new Event("resize"));
      } catch {
        // The frame may not be ready.
      }
    });
    observer.observe(frame);
    frame.addEventListener("load", apply);
    const timer = setTimeout(apply, 1200);
    if (frame.contentDocument?.readyState === "complete") apply();

    return () => {
      cancelled = true;
      clearTimeout(timer);
      frame.removeEventListener("load", apply);
      observer.disconnect();
    };
  }, []);

  return (
    <>
      <iframe
        ref={frameRef}
        className="legacy-frame"
        title={title}
        srcDoc={srcDoc}
        style={{
          position: "fixed",
          inset: 0,
          width: "100vw",
          height: "100vh",
          border: 0,
          opacity: ready ? 1 : 0,
          transition: "opacity .18s ease",
        }}
      />
      {!ready && <div className="page-loading">正在进入…</div>}
    </>
  );
}
