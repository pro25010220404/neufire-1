import { useCallback, useEffect, useRef } from "react";
import gsap from "gsap";
import "./CompassIntro.css";

const TICKS = Array.from({ length: 36 }, (_, i) => {
  const angle = (i * 10 * Math.PI) / 180;
  const major = i % 9 === 0;
  const inner = major ? 166 : 176;
  const outer = 188;
  return {
    major,
    x1: 200 + Math.sin(angle) * inner,
    y1: 200 - Math.cos(angle) * inner,
    x2: 200 + Math.sin(angle) * outer,
    y2: 200 - Math.cos(angle) * outer,
  };
});

export default function CompassIntro({ onDone }) {
  const rootRef = useRef(null);
  const dialRef = useRef(null);
  const roseRef = useRef(null);
  const needleRef = useRef(null);
  const copyRef = useRef(null);
  const tlRef = useRef(null);
  const doneRef = useRef(false);
  const onDoneRef = useRef(onDone);
  onDoneRef.current = onDone;

  const finish = useCallback(() => {
    if (doneRef.current) return;
    doneRef.current = true;
    onDoneRef.current?.();
  }, []);

  const skip = useCallback(() => {
    if (doneRef.current) return;
    tlRef.current?.pause();
    gsap.killTweensOf(rootRef.current);
    gsap.to(rootRef.current, {
      opacity: 0,
      duration: 0.3,
      ease: "power2.out",
      onComplete: finish,
    });
  }, [finish]);

  useEffect(() => {
    if (!rootRef.current) return undefined;

    if (
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      const timer = window.setTimeout(finish, 140);
      return () => window.clearTimeout(timer);
    }

    const ctx = gsap.context(() => {
      gsap.set(rootRef.current, { opacity: 0 });
      gsap.set(copyRef.current, { opacity: 0, y: 18 });

      const timeline = gsap.timeline({ delay: 0.12, onComplete: finish });
      tlRef.current = timeline;

      timeline.to(
        rootRef.current,
        { opacity: 1, duration: 0.55, ease: "power2.out" },
        0,
      );
      timeline.fromTo(
        dialRef.current,
        { scale: 0.78, opacity: 0 },
        { scale: 1, opacity: 1, duration: 1.15, ease: "power3.out" },
        0.1,
      );
      timeline.fromTo(
        roseRef.current,
        { rotation: 0, svgOrigin: "200 200" },
        {
          rotation: 720,
          svgOrigin: "200 200",
          duration: 2.15,
          ease: "power4.out",
        },
        0.25,
      );
      timeline.fromTo(
        needleRef.current,
        { rotation: 0, svgOrigin: "200 200" },
        {
          rotation: 360,
          svgOrigin: "200 200",
          duration: 2.15,
          ease: "power3.out",
        },
        0.25,
      );
      timeline.to(
        copyRef.current,
        { opacity: 1, y: 0, duration: 0.8, ease: "power2.out" },
        1.0,
      );
      timeline.to(
        rootRef.current,
        { opacity: 0, duration: 0.75, ease: "power2.inOut" },
        2.75,
      );
      timeline.set(rootRef.current, { pointerEvents: "none" }, 2.75);
    }, rootRef);

    return () => {
      tlRef.current = null;
      ctx.revert();
    };
  }, [finish]);

  return (
    <div className="ci-intro" ref={rootRef} onClick={skip}>
      <div className="ci-bg" aria-hidden="true">
        <span className="ci-sun" />
        <span className="ci-mist ci-mist-a" />
        <span className="ci-mist ci-mist-b" />
      </div>

      <div className="ci-stage" ref={dialRef}>
        <svg
          className="ci-compass"
          viewBox="0 0 400 400"
          aria-hidden="true"
          focusable="false"
        >
          <defs>
            <linearGradient id="ciBrass" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#f8e8b8" />
              <stop offset=".45" stopColor="#d8b46a" />
              <stop offset=".7" stopColor="#a37f3c" />
              <stop offset="1" stopColor="#e7cd8e" />
            </linearGradient>
            <radialGradient id="ciFace" cx=".42" cy=".36" r=".78">
              <stop offset="0" stopColor="#fdf7e8" />
              <stop offset=".66" stopColor="#f2e5c8" />
              <stop offset="1" stopColor="#e3cd9f" />
            </radialGradient>
          </defs>

          <circle
            cx="200"
            cy="200"
            r="194"
            fill="url(#ciFace)"
            stroke="url(#ciBrass)"
            strokeWidth="6"
          />
          <circle
            cx="200"
            cy="200"
            r="160"
            fill="none"
            stroke="rgba(120,90,45,.35)"
            strokeWidth="1.2"
          />
          <circle
            cx="200"
            cy="200"
            r="150"
            fill="none"
            stroke="rgba(120,90,45,.22)"
            strokeWidth="1"
            strokeDasharray="2 6"
          />

          <g>
            {TICKS.map((tick, index) => (
              <line
                key={index}
                x1={tick.x1}
                y1={tick.y1}
                x2={tick.x2}
                y2={tick.y2}
                stroke="#8a6a3a"
                strokeWidth={tick.major ? 2.4 : 1}
                opacity={tick.major ? 0.85 : 0.5}
                strokeLinecap="round"
              />
            ))}
          </g>

          <g className="ci-rose" ref={roseRef}>
            <path
              d="M200 54 L216 184 L346 200 L216 216 L200 346 L184 216 L54 200 L184 184 Z"
              fill="#f4dfae"
              stroke="#8a6a3a"
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
            <path
              d="M200 100 L210 190 L300 200 L210 210 L200 300 L190 210 L100 200 L190 190 Z"
              fill="#b23a33"
              opacity="0.88"
              stroke="#7d211d"
              strokeWidth="1"
              strokeLinejoin="round"
            />
            <circle cx="200" cy="200" r="52" fill="#f7edda" opacity="0.55" />
          </g>

          <g className="ci-needle" ref={needleRef}>
            <path d="M200 62 L207 196 L200 200 Z" fill="#b23a33" />
            <path d="M200 62 L193 196 L200 200 Z" fill="#f8eccd" />
            <path d="M200 338 L207 204 L200 200 Z" fill="#f8eccd" />
            <path d="M200 338 L193 204 L200 200 Z" fill="#6b4f2a" />
            <circle
              cx="200"
              cy="200"
              r="12"
              fill="url(#ciBrass)"
              stroke="#6b4f2a"
              strokeWidth="2"
            />
            <circle cx="200" cy="200" r="4" fill="#3b3440" />
          </g>

          <text
            x="200"
            y="36"
            textAnchor="middle"
            fontFamily="KaiTi, STKaiti, serif"
            fontSize="22"
            fontWeight="700"
            fill="#7a5a2a"
          >
            北
          </text>
          <text
            x="368"
            y="208"
            textAnchor="middle"
            fontFamily="KaiTi, STKaiti, serif"
            fontSize="20"
            fontWeight="700"
            fill="#7a5a2a"
          >
            东
          </text>
          <text
            x="200"
            y="380"
            textAnchor="middle"
            fontFamily="KaiTi, STKaiti, serif"
            fontSize="20"
            fontWeight="700"
            fill="#7a5a2a"
          >
            南
          </text>
          <text
            x="32"
            y="208"
            textAnchor="middle"
            fontFamily="KaiTi, STKaiti, serif"
            fontSize="20"
            fontWeight="700"
            fill="#7a5a2a"
          >
            西
          </text>
        </svg>

        <div className="ci-copy" ref={copyRef}>
          <span className="ci-kicker">CAPTAIN'S COMPASS</span>
          <h2>个人中心</h2>
          <p>循着罗盘 · 找到你的航向</p>
          <span className="ci-line" />
        </div>
      </div>
    </div>
  );
}
