import { useEffect, useRef } from "react";
import NavShell from "../../components/layout/NavShell";
import DungeonSymbols from "../../components/dungeon/DungeonSymbols";
import EnterMask from "../../components/dungeon/EnterMask";
import IslandRouteView from "../../components/dungeon/IslandRouteView";
import Toast from "../../components/dungeon/Toast";
import VoyageMap from "../../components/dungeon/VoyageMap";
import { useDungeonStore } from "../../hooks/useDungeonStore";
import "./styles.css";

export default function LearningDungeonPage() {
  const voyage = useDungeonStore();
  const scrollRef = useRef(null);

  useEffect(() => {
    document.body.classList.add("hn-active");
    return () => document.body.classList.remove("hn-active");
  }, []);

  useEffect(() => {
    const element = scrollRef.current;
    if (!element) return undefined;

    const onWheel = (event) => {
      if (Math.abs(event.deltaY) <= Math.abs(event.deltaX)) return;
      if (element.scrollWidth <= element.clientWidth + 1) return;
      element.scrollLeft += event.deltaY;
      event.preventDefault();
    };

    element.addEventListener("wheel", onWheel, { passive: false });
    return () => element.removeEventListener("wheel", onWheel);
  }, []);

  useEffect(() => {
    if (!voyage.initialCourseId) return undefined;
    const frame = requestAnimationFrame(() => {
      document
        .getElementById(`isle-${voyage.initialCourseId}`)
        ?.scrollIntoView({
          behavior: "smooth",
          block: "center",
          inline: "center",
        });
    });
    return () => cancelAnimationFrame(frame);
  }, [voyage.initialCourseId]);

  return (
    <div className="dungeon-page voyage-page">
      <NavShell />
      <DungeonSymbols />

      <header className="voyage-head">
        <div className="voyage-brand">
          <span className="vh-kicker">THE SIX-SEMESTER VOYAGE</span>
          <h1>学习副本 · 船长航海图</h1>
          <p>从大一上到大三下，沿着航线驶过六个学期</p>
        </div>
        <div className="voyage-meta">
          <span className="voyage-points">✦ {voyage.points} 学识</span>
          <span className="voyage-progress">
            已完成 {voyage.totalDone}/{voyage.totalTasks}
          </span>
        </div>
      </header>

      <div className="voyage-scroll" ref={scrollRef}>
        <VoyageMap
          catalog={voyage.catalog}
          unlocked={voyage.unlocked}
          selectedCourseId={voyage.selectedCourseId}
          onOpenCourse={voyage.openCourse}
        />
      </div>

      <div className="voyage-hint">← 横向滑动 · 六个学期 →</div>

      <EnterMask enter={voyage.enter} />

      {voyage.cardOpen && voyage.selectedCourse && (
        <IslandRouteView
          key={voyage.selectedCourse.id}
          course={voyage.selectedCourse}
          onClose={voyage.closeCard}
          onToggle={voyage.toggleTask}
          onOpenTask={voyage.openTask}
        />
      )}

      <Toast toast={voyage.toast} />
    </div>
  );
}
