import { Link } from "react-router-dom";
import { cosAsset } from "../../config/assets";

export default function HomeCard({
  petMood,
  points,
  quote,
  homeChecked,
  onClose,
  onCheckIn,
}) {
  return (
    <section className="d-card home-card">
      <button
        className="dc-close"
        type="button"
        onClick={onClose}
        aria-label="关闭"
      >
        ×
      </button>
      <div className="dc-kicker">DAILY BASE · 本岛</div>
      <h2 className="dc-title">Lucky 的小岛</h2>
      <div className="dc-meta">不管这学期几门课，这里永远亮着灯</div>
      <div className="home-lucky">
        <img
          src={cosAsset("pages/shared/pet/lucky-sticker.webp")}
          alt="Lucky"
        />
        <div>
          <b>Lucky</b>
          <small>{petMood}</small>
        </div>
        <span className="home-points">✦ {points} 学识</span>
      </div>
      <p className="warm">“{quote}”</p>
      <button
        className="checkin-btn"
        type="button"
        disabled={homeChecked}
        onClick={onCheckIn}
      >
        {homeChecked ? "✓ 今天已经打过卡了" : "在小岛打卡 · +20 学识"}
      </button>
      <div className="home-links">
        去 <Link to="/map">旅行地图</Link> 走走 · 看看{" "}
        <Link to="/buddy">同航伙伴</Link>
      </div>
    </section>
  );
}
