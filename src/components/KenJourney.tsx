import { useEffect, useRef, useState } from "react";
import { useJourney } from "../hooks/usePortfolio";
import "./KenJourney.css";

/* ==================================================
   CONFIGURATION
================================================== */

const base = `${import.meta.env.BASE_URL}animations/ken/`;

const countries = ["Philippines", "Japan", "Italy", "Ireland"];
const trees = [18, 82];

const CLOUDS = [
  { left: 12, top: 8, scale: 0.8, delay: 0 },
  { left: 42, top: 18, scale: 1.1, delay: -8 },
  { left: 78, top: 25, scale: 1.3, delay: -16 },
];

const CONFIG = {
  frameCount: 8,
  walkStep: 14,
  actorStart: 0.15,
  actorEnd: 0.85,
  petalsPerTree: 9,
};

const clamp = (value: number, min: number, max: number) =>
  Math.max(min, Math.min(max, value));

/* ==================================================
   KEN JOURNEY COMPONENT
================================================== */

export default function KenJourney() {
  const section = useRef<HTMLElement>(null);
  const sticky = useRef<HTMLDivElement>(null);
  const scene = useRef<HTMLDivElement>(null);
  const world = useRef<HTMLDivElement>(null);
  const ken = useRef<HTMLDivElement>(null);

  const [activeCountry, setActiveCountry] = useState(0);

  const { journey: journeyData } = useJourney();

  const narration = journeyData[activeCountry];

  /* ==================================================
     SCROLL & CHARACTER ANIMATION
  ================================================== */

  useEffect(() => {
    const s = section.current;
    const container = sticky.current;
    const v = scene.current;
    const w = world.current;
    const k = ken.current;

    if (!s || !container || !v || !w || !k) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");

    let raf = 0;
    let active = false;
    let progress = 0;
    let target = 0;
    let initialized = false;
    let direction = 1;
    let scrollExtreme = window.scrollY;
    let lastScrollY = window.scrollY;
    let intent = 0;
    let intentUntil = 0;
    let touchY = 0;
    let lastTime = 0;
    let phase = 0;
    let currentCountry = -1;
    const reverseThreshold = 12;
    const registerIntent = (delta: number) => {
      if (!delta) return;
      intent = Math.sign(delta);
      intentUntil = performance.now() + 1200;
    };
    const onWheel = (e: WheelEvent) => registerIntent(e.deltaY);
    const onTouchStart = (e: TouchEvent) => {
      touchY = e.touches[0]?.clientY ?? 0;
    };
    const onTouchMove = (e: TouchEvent) => {
      const y = e.touches[0]?.clientY ?? touchY;
      registerIntent(touchY - y);
      touchY = y;
    };
    const onKey = (e: KeyboardEvent) => {
      if (["ArrowDown", "PageDown", "End"].includes(e.key)) registerIntent(1);
      if (["ArrowUp", "PageUp", "Home"].includes(e.key)) registerIntent(-1);
      if (e.code === "Space") registerIntent(e.shiftKey ? -1 : 1);
    };
    window.addEventListener("wheel", onWheel, { passive: true });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: true });
    window.addEventListener("keydown", onKey);

    function tick(now: number) {
      if (!s || !container || !v || !w || !k) return;

      const viewportWidth = v.clientWidth;
      const worldWidth = w.offsetWidth;
      if (!viewportWidth || !worldWidth) {
        if (active) raf = requestAnimationFrame(tick);
        return;
      }

      const scrollY = window.scrollY;
      const stickyTop = parseFloat(getComputedStyle(container).top) || 0;
      const distance = Math.max(1, s.offsetHeight - container.offsetHeight);
      const raw = clamp(
        (stickyTop - s.getBoundingClientRect().top) / distance,
        0,
        1,
      );
      const dt = lastTime ? Math.min(50, Math.max(0, now - lastTime)) : 16.67;
      lastTime = now;

      if (!initialized) {
        progress = target = raw;
        scrollExtreme = scrollY;
        initialized = true;
      } else {
        const delta = scrollY - lastScrollY;
        const allowed = now <= intentUntil ? intent : Math.sign(delta);
        if (allowed === direction || allowed === 0) {
          scrollExtreme =
            direction === 1
              ? Math.max(scrollExtreme, scrollY)
              : Math.min(scrollExtreme, scrollY);
        } else if (
          allowed === -direction &&
          Math.sign(delta) === allowed &&
          Math.abs(scrollY - scrollExtreme) >= reverseThreshold
        ) {
          direction = allowed;
          scrollExtreme = scrollY;
          target = progress;
        }
        if (
          delta !== 0 &&
          Math.sign(delta) === direction &&
          allowed === direction
        ) {
          target =
            direction === 1 ? Math.max(target, raw) : Math.min(target, raw);
        }
      }
      lastScrollY = scrollY;

      const previous = progress;
      const alpha = reduced.matches ? 1 : 1 - Math.exp(-dt / 85);
      progress += (target - progress) * alpha;
      if (Math.abs(target - progress) < 0.00005) progress = target;

      const cameraDistance = Math.max(0, worldWidth - viewportWidth);
      const actorRange = CONFIG.actorEnd - CONFIG.actorStart;
      const actorX =
        viewportWidth * (CONFIG.actorStart + actorRange * progress);
      const camera = progress * cameraDistance;
      const travelled =
        Math.abs(progress - previous) *
        (cameraDistance + viewportWidth * actorRange);
      phase += travelled / CONFIG.walkStep;

      w.style.transform = `translate3d(${-camera}px, 0, 0)`;
      k.style.left = `${actorX}px`;
      const facing =
        progress === previous ? direction : Math.sign(progress - previous);
      k.style.transform = `translateX(-50%) scaleX(${facing})`;
      v.style.setProperty("--kj-actor-x", `${actorX}px`);

      const walking = travelled > 0.02;
      const frame =
        reduced.matches || !walking ? 0 : Math.floor(phase) % CONFIG.frameCount;
      k.style.backgroundPosition = `${(frame * 100) / (CONFIG.frameCount - 1)}% 0`;

      const actorWorldX = camera + actorX;
      const tiles = w.querySelectorAll<HTMLElement>(".kj-country");
      let country = 0;
      for (let i = 1; i < tiles.length; i++) {
        const overlap =
          tiles[i - 1].offsetLeft +
          tiles[i - 1].offsetWidth -
          tiles[i].offsetLeft;
        if (actorWorldX >= tiles[i].offsetLeft + overlap / 2) country = i;
      }
      if (country !== currentCountry) {
        currentCountry = country;
        setActiveCountry(country);
      }
      if (active) raf = requestAnimationFrame(tick);
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        active = entry.isIntersecting;
        v.classList.toggle("kj-active", active);
        cancelAnimationFrame(raf);
        lastTime = 0;
        if (active) raf = requestAnimationFrame(tick);
      },
      { threshold: 0 },
    );
    observer.observe(v);

    const resize = new ResizeObserver(() => {
      if (!active) tick(performance.now());
    });
    resize.observe(v);
    resize.observe(container);
    resize.observe(w);
    tick(performance.now());

    return () => {
      active = false;
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("keydown", onKey);
      observer.disconnect();
      resize.disconnect();
      cancelAnimationFrame(raf);
      v.classList.remove("kj-active");
    };
  }, []);

  /* ==================================================
     RENDER
  ================================================== */

  return (
    <section
      ref={section}
      className="kj-section"
      style={{ overflowAnchor: "none" }}
      aria-label="Ken's journey through the Philippines, Japan, Italy and Ireland"
    >
      <div
        ref={sticky}
        className="kj-sticky"
        style={{ overflowAnchor: "none" }}
      >
        {/* ==========================================
            ANIMATED SCENE
        ========================================== */}

        <div ref={scene} className="kj-scene">
          {/* ========================================
              SIDE-SCROLLING WORLD
          ======================================== */}

          <div ref={world} className="kj-world">
            {countries.map((country) => (
              <div key={country} className="kj-country">
                {/* Country background */}

                <img
                  className="kj-landscape"
                  src={`${base}${country.toLowerCase()}.webp`}
                  alt={`${country} illustrated landscape`}
                  draggable={false}
                />

                {/* Animated trees and falling leaves */}

                {trees.map((x, i) => (
                  <div
                    key={i}
                    className="kj-tree-group"
                    style={{ left: `${x}%` }}
                    aria-hidden="true"
                  >
                    <img
                      className="kj-tree"
                      src={`${base}${country === "Japan" ? "sakura" : "tree"}.svg`}
                      alt=""
                      draggable={false}
                    />

                    {Array.from({ length: CONFIG.petalsPerTree }, (_, j) => (
                      <i
                        key={j}
                        className={`kj-petal ${country !== "Japan" ? "kj-leaf" : ""}`}
                        style={{
                          left: `${22 + ((j * 13) % 58)}%`,
                          top: `${12 + ((j * 7) % 29)}%`,
                          animationDelay: `${-j * 0.73 - i}s`,
                          animationDuration: `${5 + (j % 4)}s`,
                        }}
                      />
                    ))}
                  </div>
                ))}
              </div>
            ))}

            {/* Continuous animated cloud layer */}

            <div className="kj-cloud-layer" aria-hidden="true">
              {countries.flatMap((country, countryIndex) =>
                CLOUDS.map((cloud, i) => (
                  <img
                    key={`${country}-cloud-${i}`}
                    src={`${base}cloud.svg`}
                    alt=""
                    className="kj-cloud"
                    draggable={false}
                    style={{
                      left: `${(countryIndex * 82 + cloud.left) / 2.64}%`,
                      top: `${cloud.top}%`,
                      width: `calc(var(--kj-cloud-size) * ${cloud.scale})`,
                      animationDelay: `${cloud.delay}s`,
                    }}
                  />
                )),
              )}
            </div>
          </div>

          {/* ========================================
              CHARACTER GROUND SHADOW
          ======================================== */}

          <div className="kj-ken-shadow" aria-hidden="true" />

          {/* ========================================
              KEN CHARACTER
          ======================================== */}

          <div
            ref={ken}
            className="kj-ken"
            aria-hidden="true"
            style={{
              backgroundImage: `url(${base}walk.png)`,
            }}
          />

          {/* ========================================
              CURRENT COUNTRY LABEL
          ======================================== */}

          <div className="kj-label">
            <small>Ken's Journey</small>

            <span>{countries[activeCountry]}</span>
          </div>

          {/* Scroll instruction */}

          <div className="kj-hint">Scroll to explore · PH → JP → IT → IE</div>
        </div>

        {/* ==========================================
            JOURNEY NARRATION
        ========================================== */}

        <div className="kj-narration">
          <div key={activeCountry} className="kj-narration-content">
            <span className="kj-narration-eyebrow">
              MY JOURNEY · {narration.country}
            </span>

            <h3>{narration.title}</h3>

            <p>{narration.description}</p>
          </div>

          {/* Journey progress indicator */}

          <div
            className="kj-progress"
            role="progressbar"
            aria-label="Journey progress"
            aria-valuemin={0}
            aria-valuemax={countries.length}
            aria-valuenow={activeCountry + 1}
            aria-valuetext={countries[activeCountry]}
          >
            {journeyData.map((item, index) => (
              <div
                key={item.country}
                className={index <= activeCountry ? "active" : ""}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
