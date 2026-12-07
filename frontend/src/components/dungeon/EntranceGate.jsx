export default function EntranceGate({
  show,
  closing,
  semesterInfo,
  gateChars,
  onClose,
}) {
  if (!show) return null;

  return (
    <div className={`gate${closing ? " gate-closing" : ""}`} onClick={onClose}>
      <div className="gate-card">
        <div className="gate-box gate-welcome">欢迎进入学习副本</div>
        <div className="gate-box gate-chapter">
          {semesterInfo.chapter}·{semesterInfo.term}
        </div>
        <div className="gate-title">
          {gateChars.map((char, index) => (
            <span
              key={`${char}-${index}`}
              className="gate-char"
              style={{ animationDelay: `${(0.95 + index * 0.13).toFixed(2)}s` }}
            >
              {char}
            </span>
          ))}
        </div>
        <div className="gate-hint">点击任意处进入</div>
      </div>
    </div>
  );
}
