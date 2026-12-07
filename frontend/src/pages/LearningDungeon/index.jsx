import PageDocument from "../../components/legacy/PageDocument";
import doc from "./pageDocument";

export default function LearningDungeonPage() {
  return <PageDocument doc={doc} title="学习副本" />;
import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import NavShell from '../../components/layout/NavShell'
import DungeonSymbols from '../../components/dungeon/DungeonSymbols'
import EnterMask from '../../components/dungeon/EnterMask'
import IslandRouteView from '../../components/dungeon/IslandRouteView'
import Toast from '../../components/dungeon/Toast'
import VoyageMap from '../../components/dungeon/VoyageMap'
import { useDungeonStore } from '../../hooks/useDungeonStore'
import './styles.css'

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
          <span className="voyage-progress">已完成 {voyage.totalDone}/{voyage.totalTasks}</span>
          <Link className="voyage-archive" to="/account" title="打开个人中心 · 船长档案">
            <span className="va-compass" aria-hidden="true">
              <svg viewBox="0 0 32 32">
                <circle cx="16" cy="16" r="12.5" fill="none" stroke="#2b2a4a" strokeWidth="1" />
                <circle cx="16" cy="16" r="9" fill="none" stroke="#2b2a4a" strokeWidth=".7" strokeDasharray="1.5 3" />
                <path d="M16 4 L18.6 14.8 16 16 13.4 14.8 Z" fill="#b23a33" />
                <path d="M16 28 L13.4 17.2 16 16 18.6 17.2 Z" fill="#2b2a4a" opacity=".55" />
                <path d="M4 16 L14.8 13.4 16 16 14.8 18.6 Z" fill="#2b2a4a" opacity=".4" />
                <path d="M28 16 L17.2 18.6 16 16 17.2 13.4 Z" fill="#2b2a4a" opacity=".4" />
                <circle cx="16" cy="16" r="1.6" fill="#dfa63e" stroke="#2b2a4a" strokeWidth=".8" />
              </svg>
            </span>
            <span className="va-text">
              <small>CAPTAIN'S LOG</small>
              <b>个人档案</b>
            </span>
            <span className="va-seal" aria-hidden="true">N</span>
          </Link>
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
