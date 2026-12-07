import { useCallback, useState } from "react";
import PageDocument from "../../components/legacy/PageDocument";
import ScrollUnroll from "../../components/dungeon/ScrollUnroll";
import doc from "./pageDocument";

export default function ProfileCenterPage() {
  const [introDone, setIntroDone] = useState(false);
  const handleIntroDone = useCallback(() => setIntroDone(true), []);

  return (
    <>
      <PageDocument doc={doc} title="个人中心" />
      {!introDone && (
        <ScrollUnroll
          kicker="THE CAPTAIN'S LOG"
          title="个人中心"
          subtitle="一卷航海日志 · 记录每一次远航"
          seal={["个", "人", "中", "心"]}
          onDone={handleIntroDone}
        />
      )}
    </>
  );
}
