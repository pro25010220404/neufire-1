export default function EnterMask({ enter }) {
  if (!enter) return null;

  return (
    <div className="enter-mask">
      <div className="enter-card">
        <div className="enter-kicker">ENTERING DUNGEON</div>
        <h2 className="enter-title">{enter.name}</h2>
        <div className="enter-sub">{enter.count} 个任务 · 正在登岛</div>
        {enter.art && (
          <div className="enter-island">
            <img src={enter.art.src} alt="" />
          </div>
        )}
        <div className="enter-bar">
          <i />
        </div>
        <div className="enter-text">LOADING ISLAND...</div>
      </div>
    </div>
  );
}
