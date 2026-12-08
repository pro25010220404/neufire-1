import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { SEMESTERS } from "../data/dungeon/semesters";
import {
  buildCatalog,
  computeUnlocked,
  courseDone,
} from "../lib/dungeon/catalog";
import { TASK_FILTERS } from "../lib/dungeon/plan";
import {
  loadDungeon,
  loadShared,
  saveDungeon,
  saveShared,
  saveTaskContext,
} from "../lib/dungeon/storage";

function createInitialState() {
  const dungeon = loadDungeon();
  const shared = loadShared();

  return {
    semester: dungeon.semester === 2 || dungeon.dataset === 12 ? 2 : 1,
    points: Number.isFinite(shared.points) ? shared.points : 236,
    savedTasks: dungeon.tasks || {},
    extras: dungeon.extras || {},
    rewarded: dungeon.rewarded || {},
    homeCheckin: dungeon.homeCheckin || "",
  };
}

export function useDungeonStore() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [boot] = useState(createInitialState);

  const [savedTasks, setSavedTasks] = useState(boot.savedTasks);
  const [rewarded, setRewarded] = useState(boot.rewarded);
  const [points, setPoints] = useState(boot.points);
  const [selectedCourseId, setSelectedCourseId] = useState("");
  const [cardOpen, setCardOpen] = useState(false);
  const [enter, setEnter] = useState(null);
  const [taskFilter, setTaskFilter] = useState("all");
  const [gateShow, setGateShow] = useState(true);
  const [gateClosing, setGateClosing] = useState(false);
  const [toast, setToast] = useState("");
  const [initialCourseId] = useState(() => searchParams.get("course") || "");

  const toastTimer = useRef(null);
  const gateTimer = useRef(null);
  const completionTimer = useRef(null);
  const enterTimer = useRef(null);

  const catalog = useMemo(
    () => buildCatalog(savedTasks, boot.extras),
    [savedTasks, boot.extras],
  );
  const courses = useMemo(
    () => catalog.flatMap((semester) => semester.courses),
    [catalog],
  );
  const selectedCourse =
    courses.find((course) => course.id === selectedCourseId) || null;
  const totalTasks = courses.reduce(
    (sum, course) => sum + course.tasks.length,
    0,
  );
  const totalDone = courses.reduce(
    (sum, course) => sum + courseDone(course),
    0,
  );
  const unlocked = useMemo(() => computeUnlocked(catalog), [catalog]);

  const selectedTasks = useMemo(() => {
    if (!selectedCourse) return [];
    let list = selectedCourse.tasks.slice();
    if (taskFilter === "todo") list = list.filter((task) => !task.done);
    if (taskFilter === "done") list = list.filter((task) => task.done);
    if (taskFilter === "done")
      list.sort((a, b) => (b.week || 0) - (a.week || 0));
    else list.sort((a, b) => (a.week || 0) - (b.week || 0));
    return list;
  }, [selectedCourse, taskFilter]);

  const taskGroups = useMemo(() => {
    if (!selectedCourse) return [];
    if (taskFilter === "todo") {
      return [
        { label: "待完成", note: "按截止时间从近到远", tasks: selectedTasks },
      ];
    }
    if (taskFilter === "done") {
      return [{ label: "已完成", note: "最近截止在前", tasks: selectedTasks }];
    }
    const todo = selectedCourse.tasks
      .filter((task) => !task.done)
      .sort((a, b) => (a.week || 0) - (b.week || 0));
    const done = selectedCourse.tasks
      .filter((task) => task.done)
      .sort((a, b) => (b.week || 0) - (a.week || 0));
    return [
      { label: "待完成", note: "按截止时间从近到远", tasks: todo },
      { label: "已完成", note: "最近截止在前", tasks: done },
    ].filter((group) => group.tasks.length);
  }, [selectedCourse, selectedTasks, taskFilter]);

  const taskFilterCount = useCallback(
    (id) => {
      if (!selectedCourse) return 0;
      if (id === "todo")
        return selectedCourse.tasks.filter((task) => !task.done).length;
      if (id === "done")
        return selectedCourse.tasks.filter((task) => task.done).length;
      return selectedCourse.tasks.length;
    },
    [selectedCourse],
  );

  const toastMsg = useCallback((message) => {
    setToast(message);
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(""), 2600);
  }, []);

  const unlockedRef = useRef(null);
  useEffect(() => {
    if (unlockedRef.current === null) {
      unlockedRef.current = unlocked;
      return;
    }
    const previousCount = unlockedRef.current.filter(Boolean).length;
    const nextCount = unlocked.filter(Boolean).length;
    if (nextCount > previousCount) {
      const opened = catalog[nextCount - 1];
      if (opened) toastMsg(`迷雾散开 ·「${opened.term}」已解锁`);
    }
    unlockedRef.current = unlocked;
  }, [unlocked, catalog, toastMsg]);

  const openCourse = useCallback((course) => {
    setSelectedCourseId(course.id);
    setTaskFilter("all");
    setCardOpen(false);
    setEnter({
      courseId: course.id,
      name: course.name,
      count: course.tasks.length,
      art: course.art,
    });
    clearTimeout(enterTimer.current);
    enterTimer.current = setTimeout(() => {
      setEnter(null);
      setCardOpen(true);
    }, 1100);
  }, []);

  const closeCard = useCallback(() => {
    clearTimeout(enterTimer.current);
    setEnter(null);
    setCardOpen(false);
  }, []);

  const toggleTask = useCallback(
    (course, task) => {
      const wasDone = task.done;
      const nextDone = !wasDone;
      const nextSaved = { ...savedTasks };
      if (nextDone) nextSaved[task.id] = true;
      else delete nextSaved[task.id];

      let nextRewarded = rewarded;
      let nextPoints = points;

      if (!wasDone) {
        if (!rewarded[task.id]) {
          nextRewarded = { ...rewarded, [task.id]: true };
          nextPoints = points + 10;
          setRewarded(nextRewarded);
          setPoints(nextPoints);
          saveShared({ points: nextPoints });
          toastMsg(`完成一站「${task.title}」· +10 学识`);
        } else {
          toastMsg("重新开始这一站");
        }

        const doneCount = course.tasks.filter((item) =>
          item.id === task.id ? nextDone : item.done,
        ).length;
        if (doneCount === course.tasks.length) {
          clearTimeout(completionTimer.current);
          completionTimer.current = setTimeout(() => {
            toastMsg(`🎉 「${course.name}」课程岛通关`);
          }, 900);
        }
      } else {
        toastMsg("这一站又变回未完成了");
      }

      setSavedTasks(nextSaved);
      saveDungeon({
        semester: boot.semester,
        savedTasks: nextSaved,
        rewarded: nextRewarded,
        homeCheckin: boot.homeCheckin,
        extras: boot.extras,
      });
    },
    [savedTasks, rewarded, points, boot, toastMsg],
  );

  const openTask = useCallback(
    (courseId, taskId) => {
      const course = courses.find((item) => item.id === courseId);
      if (!course) return;
      const index = course.tasks.findIndex((task) => task.id === taskId);
      if (index < 0) return;
      saveTaskContext({
        course: { id: course.id, name: course.name },
        index,
        tasks: course.tasks.map((task) => ({
          id: task.id,
          title: task.title,
          stage: task.stage,
          type: task.type,
          est: task.est,
          due: task.due,
          desc: task.desc,
          done: !!task.done,
        })),
      });
      navigate("/task");
    },
    [courses, navigate],
  );

  const closeGate = useCallback(() => {
    clearTimeout(gateTimer.current);
    setGateClosing(true);
    gateTimer.current = setTimeout(() => setGateShow(false), 600);
  }, []);

  useEffect(() => {
    if (!initialCourseId) return;
    const target = courses.find((course) => course.id === initialCourseId);
    if (target) openCourse(target);
    // Only run once on mount.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const onKey = (event) => {
      if (event.key !== "Escape") return;
      clearTimeout(enterTimer.current);
      setEnter(null);
      setCardOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    gateTimer.current = setTimeout(() => {
      setGateClosing(true);
      gateTimer.current = setTimeout(() => setGateShow(false), 600);
    }, 4000);
    return () => clearTimeout(gateTimer.current);
  }, []);

  useEffect(
    () => () => {
      clearTimeout(toastTimer.current);
      clearTimeout(gateTimer.current);
      clearTimeout(completionTimer.current);
      clearTimeout(enterTimer.current);
    },
    [],
  );

  const gateSemester = SEMESTERS[0];

  return {
    catalog,
    courses,
    unlocked,
    totalTasks,
    totalDone,
    points,
    selectedCourse,
    selectedCourseId,
    cardOpen,
    enter,
    openCourse,
    closeCard,
    taskFilter,
    setTaskFilter,
    taskFilters: TASK_FILTERS,
    taskGroups,
    taskFilterCount,
    toggleTask,
    openTask,
    gateShow,
    gateClosing,
    gateInfo: { chapter: gateSemester.chapter, term: gateSemester.term },
    gateChars: gateSemester.title.split(""),
    closeGate,
    toast,
    toastMsg,
    initialCourseId,
    courseDone,
  };
}
