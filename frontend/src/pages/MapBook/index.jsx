import { useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import PageDocument from "../../components/legacy/PageDocument";
import doc from "./pageDocument";

export default function MapBookPage() {
  const [params] = useSearchParams();
  const embed = params.get("embed") === "1";
  const html = embed ? doc.replace("<body>", '<body class="embed">') : doc;

  useEffect(() => {
    if (!embed) return undefined;
    document.documentElement.classList.add("embed-mode");
    document.body.classList.add("embed-mode");
    return () => {
      document.documentElement.classList.remove("embed-mode");
      document.body.classList.remove("embed-mode");
    };
  }, [embed]);

  return <PageDocument doc={html} title="学习地图绘本" />;
}
