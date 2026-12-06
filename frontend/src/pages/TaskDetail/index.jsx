import { useState } from "react";
import { Link } from "react-router-dom";
import NavShell from "../../components/layout/NavShell";
import "./styles.css";

const CTX_KEY = "lucky-task-ctx";
const DU_KEY = "lucky-dungeon-v2";

const DEMO = {
  course: { id: "ds", name: "数据结构" },
  index: 1,
  tasks: [
    {
      id: "ds-1",
      title: "第一章 线性表 · 课后习题",
      stage: "第一章 线性表",
      type: "作业",
      est: "约 40 分钟",
      due: "周三 23:59 前",
      desc: "完成「第一章 线性表」的课后习题，按老师要求提交。",
      done: false,
    },
    {
      id: "ds-2",
      title: "第一章 线性表 · 实验报告",
      stage: "第一章 线性表",
      type: "实验",
      est: "约 1 小时",
      due: "周五 23:59 前",
      desc: "完成「第一章 线性表」的实验报告，按老师要求提交。",
      done: false,
    },
    {
      id: "ds-3",
      title: "第二章 树 · 阶段小测",
      stage: "第二章 树",
      type: "测试",
      est: "约 45 分钟",
      due: "周日 23:59 前",
      desc: "完成「第二章 树」的阶段小测，按老师要求提交。",
      done: false,
    },
  ],
};

function loadContext() {
  try {
    const saved = JSON.parse(sessionStorage.getItem(CTX_KEY) || "null");
    if (saved?.tasks?.length) return saved;
  } catch {
    // Ignore invalid saved context.
  }
  return DEMO;
}

function formatSize(bytes) {
  if (!Number.isFinite(bytes)) return "";
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${(bytes / 1024 / 1024).toFixed(1)} MB`;
}

function fileIcon(name) {
  const ext = (name.split(".").pop() || "").toLowerCase();
  if (/pdf/.test(ext)) return "📕";
  if (/docx?/.test(ext)) return "📄";
  if (/xlsx?|csv/.test(ext)) return "📊";
  if (/png|jpe?g|gif|webp/.test(ext)) return "🖼️";
  if (/zip|rar|7z/.test(ext)) return "🗂️";
  return "📎";
}

export default function TaskDetailPage() {
  const initial = loadContext();
  const [course] = useState(initial.course || DEMO.course);
  const [tasks, setTasks] = useState(() =>
    initial.tasks.map((task) => ({ ...task })),
  );
  const [index, setIndex] = useState(() =>
    Math.max(0, Math.min(tasks.length - 1, initial.index || 0)),
  );
  const [files, setFiles] = useState([]);
  const [note, setNote] = useState("");
  const [dropActive, setDropActive] = useState(false);

  const task = tasks[index] || tasks[0];
  const dungeonHref = `/dungeon?course=${encodeURIComponent(course.id)}`;

  function saveContext(nextTasks = tasks, nextIndex = index) {
    try {
      sessionStorage.setItem(
        CTX_KEY,
        JSON.stringify({
          course,
          tasks: nextTasks,
          index: nextIndex,
        }),
      );
    } catch {
      // Storage can be unavailable in private mode.
    }
  }

  function go(direction) {
    const next = index + direction;
    if (next < 0 || next >= tasks.length) return;
    setIndex(next);
    setFiles([]);
    setNote("");
    setDropActive(false);
    saveContext(tasks, next);
  }

  function toggleDone() {
    const nextTasks = tasks.map((item, itemIndex) =>
      itemIndex === index ? { ...item, done: !item.done } : item,
    );
    setTasks(nextTasks);
    saveContext(nextTasks, index);

    try {
      let raw = {};
      try {
        raw = JSON.parse(localStorage.getItem(DU_KEY) || "{}") || {};
      } catch {
        raw = {};
      }
      const done = { ...(raw.tasks || {}) };
      if (nextTasks[index].done) done[nextTasks[index].id] = true;
      else delete done[nextTasks[index].id];
      raw.tasks = done;
      localStorage.setItem(DU_KEY, JSON.stringify(raw));
    } catch {
      // Storage can be unavailable in private mode.
    }
  }

  function addFiles(list) {
    if (!list) return;
    const next = Array.from(list).map((file) => ({
      name: file.name,
      size: formatSize(file.size),
      icon: fileIcon(file.name),
    }));
    setFiles((current) => [...current, ...next]);
  }

  function onPick(event) {
    addFiles(event.target.files);
    event.target.value = "";
  }

  function onDrop(event) {
    event.preventDefault();
    setDropActive(false);
    addFiles(event.dataTransfer.files);
  }

  if (!task) return null;

  return (
    <>
      <NavShell />
      <main className="td-shell">
        <div className="td-topbar">
          <Link className="td-back" to={dungeonHref}>
            ← 返回学习副本
          </Link>
          <span className="td-crumb">
            {course.name} · STOP {index + 1}/{tasks.length}
          </span>
        </div>

        <section className="td-card">
          <header className="td-head">
            <div className="td-head-main">
              <div className="td-kicker">{course.name} · COURSE TASK</div>
              <h1 className="td-title">{task.title}</h1>
              <div className="td-tags">
                <span className="td-type">{task.type}</span>
                <span className="td-est">预计 {task.est}</span>
                <span className="td-due">截止 {task.due}</span>
                <span className={`td-status${task.done ? " on" : ""}`}>
                  {task.done ? "已完成" : "待完成"}
                </span>
              </div>
            </div>
            <Link
              className="td-close"
              to={dungeonHref}
              title="返回"
              aria-label="关闭"
            >
              ×
            </Link>
          </header>

          <div className="td-body">
            <div className="td-col">
              <h3 className="td-h">任务说明</h3>
              <p className="td-text">{task.desc}</p>

              <h3 className="td-h">提交要求</h3>
              <ul className="td-req">
                <li>按老师要求完成「{task.stage}」相关作业</li>
                <li>上传作业文件（PDF / Word / 图片均可，单个不超过 20MB）</li>
                <li>截止前提交，逾期可在留言里向老师说明</li>
              </ul>
            </div>

            <div className="td-col">
              <h3 className="td-h">上传作业</h3>
              <label
                className={`td-drop${dropActive ? " over" : ""}${files.length ? " done" : ""}`}
                onDragOver={(event) => {
                  event.preventDefault();
                  setDropActive(true);
                }}
                onDragLeave={(event) => {
                  event.preventDefault();
                  setDropActive(false);
                }}
                onDrop={onDrop}
              >
                <input
                  type="file"
                  multiple
                  onChange={onPick}
                  aria-label="选择要上传的作业文件"
                />
                <span className="td-drop-ico">📎</span>
                <b>{files.length ? "继续添加文件" : "点击或拖拽文件到这里"}</b>
                <small>
                  支持 PDF、Word、图片，单个不超过
                  20MB（演示样式，不会真的上传）
                </small>
              </label>

              {files.length ? (
                <ul className="td-files">
                  {files.map((file, fileIndex) => (
                    <li key={`${file.name}-${fileIndex}`}>
                      <span className="td-file-ico">{file.icon}</span>
                      <div className="td-file-main">
                        <b>{file.name}</b>
                        <small>{file.size} · 待提交</small>
                      </div>
                      <button
                        className="td-file-del"
                        type="button"
                        aria-label="移除文件"
                        onClick={() =>
                          setFiles((current) =>
                            current.filter((_, i) => i !== fileIndex),
                          )
                        }
                      >
                        ×
                      </button>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="td-empty">还没有上传文件</p>
              )}

              <textarea
                className="td-note"
                rows="2"
                placeholder="给老师留言（选填）"
                value={note}
                onChange={(event) => setNote(event.target.value)}
              />
            </div>
          </div>

          <footer className="td-foot">
            <span className="td-reward">
              {task.done ? "✓ 已获得 +10 学识" : "完成任务可得 +10 学识"}
            </span>
            <button
              className="td-nav"
              type="button"
              disabled={index <= 0}
              onClick={() => go(-1)}
            >
              ← 上一站
            </button>
            <button
              className="td-nav"
              type="button"
              disabled={index >= tasks.length - 1}
              onClick={() => go(1)}
            >
              下一站 →
            </button>
            <button
              className={`td-done-btn${task.done ? " on" : ""}`}
              type="button"
              onClick={toggleDone}
            >
              {task.done ? "✓ 已完成 · 点击撤销" : "完成这一站 · +10 学识"}
            </button>
          </footer>
        </section>
      </main>
    </>
  );
}
