import { useCallback, useEffect, useRef } from "react";
import gsap from "gsap";
import NauticalDecor from "./NauticalDecor";
import "./ScrollUnroll.css";

const PARTICLE_COUNT = 20;

export default function ScrollUnroll({
  kicker = "LEARNING DUNGEON",
  title = "欢迎进入课程副本",
  subtitle = "一卷航海图 · 六学期修行",
  seal = ["学", "习", "副", "本"],
  skipHint = "点击任意处跳过",
  onDone,
}) {
  const rootRef = useRef(null);
  const silkRef = useRef(null);
  const innerRef = useRef(null);
  const leftRollerRef = useRef(null);
  const rightRollerRef = useRef(null);
  const leftSpinRef = useRef(null);
  const rightSpinRef = useRef(null);
  const sealRef = useRef(null);
  const welcomeRef = useRef(null);
  const particleRefs = useRef([]);
  const timelineRef = useRef(null);
  const finishedRef = useRef(false);
  const onDoneRef = useRef(onDone);
  onDoneRef.current = onDone;

  const finish = useCallback(() => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    onDoneRef.current?.();
  }, []);

  const skip = useCallback(() => {
    if (finishedRef.current) return;
    timelineRef.current?.pause();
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
      const timer = window.setTimeout(finish, 120);
      return () => window.clearTimeout(timer);
    }

    const viewportWidth = window.innerWidth;
    const viewportHeight = window.innerHeight;
    const rollerWidth = 42;
    const silkLeft = rollerWidth;
    const silkWidth = viewportWidth - rollerWidth * 2;
    const silkHeight = viewportHeight;
    // The left roller is fixed; the right roller travels to the far edge.
    const leftRollerX = silkLeft - rollerWidth / 2;
    const rightRollerStart = silkLeft + rollerWidth / 2;
    const rightRollerEnd = silkLeft + silkWidth + rollerWidth / 2;

    const ctx = gsap.context(() => {
      gsap.set(silkRef.current, {
        width: 0,
        height: silkHeight,
        yPercent: -50,
      });
      gsap.set(innerRef.current, { width: silkWidth });
      gsap.set(leftRollerRef.current, {
        height: silkHeight,
        yPercent: -50,
        x: leftRollerX,
      });
      gsap.set(rightRollerRef.current, {
        height: silkHeight,
        yPercent: -50,
        x: rightRollerStart,
      });
      gsap.set(sealRef.current, { opacity: 0, scale: 0.72, rotation: -4 });
      gsap.set(welcomeRef.current, {
        opacity: 0,
        xPercent: -50,
        yPercent: -46,
      });

      const particles = particleRefs.current.filter(Boolean);
      particles.forEach((particle, index) => {
        const size = gsap.utils.random(3, 8);
        gsap.set(particle, {
          width: size,
          height: size,
          left: `${gsap.utils.random(6, 94)}%`,
          top: `${gsap.utils.random(12, 88)}%`,
          rotate: gsap.utils.random(0, 45),
          opacity: 0,
        });
        gsap.to(particle, {
          opacity: gsap.utils.random(0.35, 0.85),
          duration: 1.8,
          delay: 0.7 + index * 0.05,
          ease: "sine.out",
        });
        gsap.to(particle, {
          y: gsap.utils.random(-80, -24),
          x: gsap.utils.random(-26, 26),
          rotate: `+=${gsap.utils.random(-120, 120)}`,
          duration: gsap.utils.random(5, 9),
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          delay: index * 0.08,
        });
      });

      const timeline = gsap.timeline({
        delay: 0.25,
        onComplete: finish,
      });
      timelineRef.current = timeline;

      timeline.to(
        silkRef.current,
        {
          width: silkWidth,
          duration: 2.6,
          ease: "none",
        },
        0,
      );
      timeline.to(
        rightRollerRef.current,
        {
          x: rightRollerEnd,
          duration: 2.6,
          ease: "none",
        },
        0,
      );
      // Spin the rolled paper around both rods while the sheet travels.
      timeline.fromTo(
        leftSpinRef.current,
        { backgroundPosition: "0px 0px" },
        {
          backgroundPosition: "84px 0px",
          duration: 2.6,
          ease: "none",
        },
        0,
      );
      timeline.fromTo(
        rightSpinRef.current,
        { backgroundPosition: "0px 0px" },
        {
          backgroundPosition: "-84px 0px",
          duration: 2.6,
          ease: "none",
        },
        0,
      );
      timeline.to(
        welcomeRef.current,
        {
          opacity: 1,
          yPercent: -50,
          duration: 1,
          ease: "power2.out",
        },
        1.45,
      );
      timeline.to(
        sealRef.current,
        {
          opacity: 1,
          scale: 1,
          rotation: -3,
          duration: 0.75,
          ease: "power2.out",
        },
        2.05,
      );
      timeline.to(
        rootRef.current,
        {
          opacity: 0,
          duration: 0.9,
          ease: "power2.inOut",
        },
        3.5,
      );
      timeline.set(rootRef.current, { pointerEvents: "none" }, 3.5);
    }, rootRef);

    return () => {
      timelineRef.current = null;
      ctx.revert();
    };
  }, [finish]);

  return (
    <div className="ink-intro" ref={rootRef} onClick={skip}>
      <div className="ink-bg" aria-hidden="true">
        <span className="ink-sun" />
        <span className="ink-mist ink-mist-a" />
        <span className="ink-mist ink-mist-b" />
        <svg
          className="ink-ridges ink-ridges-top"
          viewBox="0 0 1440 260"
          preserveAspectRatio="none"
        >
          <path
            d="M0,150 C180,80 300,158 460,108 C620,58 760,140 920,100 C1080,60 1220,138 1440,82 L1440,0 L0,0 Z"
            fill="rgba(58,72,66,.08)"
          />
        </svg>
        <svg
          className="ink-ridges ink-ridges-bottom"
          viewBox="0 0 1440 420"
          preserveAspectRatio="none"
        >
          <path
            d="M0,320 C120,250 220,300 340,250 C430,212 520,270 640,240 C760,210 840,270 960,235 C1080,200 1180,260 1300,230 C1360,215 1410,235 1440,225 L1440,420 L0,420 Z"
            fill="rgba(58,72,66,.13)"
          />
          <path
            d="M0,360 C160,315 260,350 400,310 C540,270 640,330 780,305 C920,280 1040,335 1180,300 C1300,270 1390,315 1440,300 L1440,420 L0,420 Z"
            fill="rgba(58,72,66,.2)"
          />
        </svg>
      </div>

      <div className="ink-silk" ref={silkRef}>
        <div className="silk-inner" ref={innerRef}>
          <span className="silk-rule" />
          <NauticalDecor />
          <div className="silk-welcome" ref={welcomeRef}>
            <span className="silk-welcome-kicker">{kicker}</span>
            <h2>{title}</h2>
            <p>{subtitle}</p>
            <span className="silk-welcome-line" />
          </div>
          <div className="silk-seal" ref={sealRef}>
            {seal.map((char, index) => (
              <span key={index}>{char}</span>
            ))}
          </div>
        </div>
      </div>

      <div className="ink-roller ink-roller-left" ref={leftRollerRef}>
        <span className="roller-spin" ref={leftSpinRef} aria-hidden="true" />
      </div>
      <div className="ink-roller ink-roller-right" ref={rightRollerRef}>
        <span className="roller-spin" ref={rightSpinRef} aria-hidden="true" />
      </div>

      <div className="gold-field" aria-hidden="true">
        {Array.from({ length: PARTICLE_COUNT }, (_, index) => (
          <span
            key={index}
            className={`gold-particle${index % 3 === 0 ? " is-flake" : ""}`}
            ref={(element) => {
              particleRefs.current[index] = element;
            }}
          />
        ))}
      </div>

      {skipHint ? (
        <span className="ink-skip" aria-hidden="true">
          {skipHint}
        </span>
      ) : null}
    </div>
  );
}
