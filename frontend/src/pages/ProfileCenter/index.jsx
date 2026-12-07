import { useCallback, useState } from "react";
import PageDocument from "../../components/legacy/PageDocument";
import CompassIntro from "../../components/profile/CompassIntro";
import doc from "./pageDocument";

export default function ProfileCenterPage() {
  const [introDone, setIntroDone] = useState(false);
  const handleIntroDone = useCallback(() => setIntroDone(true), []);

  return (
    <>
      <PageDocument doc={doc} title="个人中心" />
      {!introDone && <CompassIntro onDone={handleIntroDone} />}
    </>
  );
}
