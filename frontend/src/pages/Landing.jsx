import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ROUTES } from "../constants/routes.js";
import "../styles/LandingV2.css";

const SKINS = ["#f6d2a8", "#e7b585", "#c68642", "#8d5524", "#5c3a21"];
const SLEEVES = [
  "#00543f",
  "#022c22",
  "#e6a614",
  "#7fb9a3",
  "#ffbd20",
  "#006b52",
];

const NAV_LINKS = [
  { id: "flow", label: "كيف يشتغل" },
  { id: "who", label: "الفئات" },
  { id: "calc", label: "الحاسبة" },
  { id: "story", label: "ليش مكسب" },
  { id: "faq", label: "الأسئلة" },
];

const FLOW_CARDS = [
  {
    icon: "i-calc",
    n: "٠١",
    title: "الأسرة تحسب تكلفتها",
    text: "تجمع تكلفة المواد والتغليف ووقت العمل، وتعرف تكلفة كل قطعة قبل ما تفكر في السعر.",
  },
  {
    icon: "i-chart",
    n: "٠٢",
    title: "تحدد سعرها بأرقام",
    text: "تضيف نسبة الربح اللي تبيها، فيطلع لها سعر واضح للبيع، وتعرف كم يبقى لها من كل قطعة.",
  },
  {
    icon: "i-box",
    n: "٠٣",
    title: "تجمع طلباتك في مكان واحد",
    text: "تطلب مواد التغليف من أكثر من مورد حتى لو كانوا مختلفين، وتدفع الحساب مرة واحدة، فتجمع أكثر من شي في مكان واحد وطريقة دفع واحدة.",
  },
  {
    icon: "i-cart",
    n: "٠٤",
    title: "المورد يوصل للأسر",
    text: "المورد يعرض بضاعته على أسر تحتاجها ويستقبل الطلبات من مكان واحد، فيكبر المشروع للطرفين.",
  },
];

// هنا رسم كل الأيقونات مرة وحدة، وكل مكان يستخدمها بالاسم
function IconSprite() {
  return (
    <svg
      width="0"
      height="0"
      style={{ position: "absolute" }}
      aria-hidden="true"
    >
      <defs>
        <symbol id="i-calc" viewBox="0 0 24 24">
          <rect x="5" y="3" width="14" height="18" rx="2.5" />
          <path d="M9 7h6M9 12h1M12 12h1M15 12h1M9 16h1M12 16h1M15 16h1" />
        </symbol>
        <symbol id="i-cart" viewBox="0 0 24 24">
          <path d="M3 4h2l2.4 10.2a1.5 1.5 0 0 0 1.5 1.2h7.9a1.5 1.5 0 0 0 1.5-1.1L20 8H6.2" />
          <circle cx="10" cy="19.5" r="1.3" />
          <circle cx="17" cy="19.5" r="1.3" />
        </symbol>
        <symbol id="i-chart" viewBox="0 0 24 24">
          <path d="M4 19h16" />
          <path d="M6 15l4-4 3 3 5-6" />
          <path d="M15 8h3v3" />
        </symbol>
        <symbol id="i-list" viewBox="0 0 24 24">
          <path d="M9 6h11M9 12h11M9 18h11" />
          <circle cx="4.5" cy="6" r="1" />
          <circle cx="4.5" cy="12" r="1" />
          <circle cx="4.5" cy="18" r="1" />
        </symbol>
        <symbol id="i-box" viewBox="0 0 24 24">
          <path d="M3 7.5L12 3l9 4.5v9L12 21l-9-4.5z" />
          <path d="M3 7.5l9 4.5 9-4.5M12 12v9" />
        </symbol>
        <symbol id="i-bag" viewBox="0 0 24 24">
          <path d="M5 8h14l-1.2 11.5a1.5 1.5 0 0 1-1.5 1.3H7.7a1.5 1.5 0 0 1-1.5-1.3z" />
          <path d="M9 8V6.5a3 3 0 0 1 6 0V8" />
        </symbol>
        <symbol id="i-users" viewBox="0 0 24 24">
          <circle cx="9" cy="8" r="3.2" />
          <path d="M3 20c.6-3.4 3-5.5 6-5.5s5.4 2.1 6 5.5" />
          <path d="M16 5.2a3 3 0 0 1 0 5.6M18 14.6c1.8.8 3 2.6 3.2 5.4" />
        </symbol>
        <symbol id="i-bell" viewBox="0 0 24 24">
          <path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15z" />
          <path d="M10 20.5a2 2 0 0 0 4 0" />
        </symbol>
        <symbol id="i-chev-left" viewBox="0 0 24 24">
          <path d="M19 12H5M11 6l-6 6 6 6" />
        </symbol>
        <symbol id="i-chev-right" viewBox="0 0 24 24">
          <path d="M5 12h14M13 6l6 6-6 6" />
        </symbol>
        <symbol id="i-target" viewBox="0 0 24 24">
          <circle cx="12" cy="12" r="8" />
          <circle cx="12" cy="12" r="3.5" />
        </symbol>
      </defs>
    </svg>
  );
}

function Icon({ id }) {
  return (
    <svg className="i" viewBox="0 0 24 24" aria-hidden="true">
      <use href={`#${id}`} />
    </svg>
  );
}

function HeroArt() {
  return (
    <svg
      className="hero-art"
      viewBox="0 0 360 270"
      role="img"
      aria-label="الأسرة المنتجة والمورد يتبادلان الصندوق"
    >
      <circle cx="180" cy="150" r="112" className="art-glow" />
      <circle cx="180" cy="150" r="84" className="art-glow" />
      <path
        d="M110 230 C 50 160, 90 70, 250 46"
        pathLength="1"
        className="art-arrow art-draw"
      />
      <circle r="6" className="art-dot">
        <animateMotion
          dur="3.2s"
          begin="2.9s"
          repeatCount="indefinite"
          path="M110 230 C 50 160, 90 70, 250 46"
        />
      </circle>
      <path d="M250 38 L262 44 L253 53" className="art-arrow art-head" />
      <g className="art-mini" transform="translate(84 122)">
        <g className="art-mini-in">
          <path d="M-7 4 L-2 -1 L2 2 L7 -4 M2 -4 H7 V1" />
          <animate
            attributeName="opacity"
            values="0.2;1;0.2"
            dur="2.4s"
            repeatCount="indefinite"
          />
        </g>
      </g>
      <g className="art-mini" transform="translate(186 40)">
        <g className="art-mini-in" style={{ animationDelay: "-1.6s" }}>
          <path d="M-7 4 L-2 -1 L2 2 L7 -4 M2 -4 H7 V1" />
          <animate
            attributeName="opacity"
            values="0.2;1;0.2"
            dur="2.4s"
            begin="-1.2s"
            repeatCount="indefinite"
          />
        </g>
      </g>
      <path
        d="M96 140 l4 10 l10 4 l-10 4 l-4 10 l-4 -10 l-10 -4 l10 -4 z"
        className="art-spark"
      />
      <path
        d="M268 150 l3 7 l7 3 l-7 3 l-3 7 l-3 -7 l-7 -3 l7 -3 z"
        className="art-spark art-spark-white"
      />
      <path
        d="M250 60 l2.5 6 l6 2.5 l-6 2.5 l-2.5 6 l-2.5 -6 l-6 -2.5 l6 -2.5 z"
        className="art-spark art-spark-late"
      />
      <g>
        <animateTransform
          attributeName="transform"
          type="rotate"
          from="0 180 140"
          to="360 180 140"
          dur="16s"
          repeatCount="indefinite"
        />
        <path
          transform="translate(298 140)"
          d="M0 -7 L1.8 -1.8 L7 0 L1.8 1.8 L0 7 L-1.8 1.8 L-7 0 L-1.8 -1.8 Z"
          className="art-spark"
        >
          <animate
            attributeName="opacity"
            values="0;1;0"
            dur="2.6s"
            repeatCount="indefinite"
          />
        </path>
      </g>
      <g>
        <animateTransform
          attributeName="transform"
          type="rotate"
          from="120 180 140"
          to="480 180 140"
          dur="22s"
          repeatCount="indefinite"
        />
        <path
          transform="translate(180 60)"
          d="M0 -5 L1.3 -1.3 L5 0 L1.3 1.3 L0 5 L-1.3 1.3 L-5 0 L-1.3 -1.3 Z"
          className="art-spark art-spark-white"
        >
          <animate
            attributeName="opacity"
            values="0;1;0"
            dur="3.4s"
            begin="-1s"
            repeatCount="indefinite"
          />
        </path>
      </g>
      <g>
        <animateTransform
          attributeName="transform"
          type="rotate"
          from="240 180 140"
          to="600 180 140"
          dur="28s"
          repeatCount="indefinite"
        />
        <path
          transform="translate(180 262)"
          d="M0 -6 L1.5 -1.5 L6 0 L1.5 1.5 L0 6 L-1.5 1.5 L-6 0 L-1.5 -1.5 Z"
          className="art-spark art-spark-late"
        >
          <animate
            attributeName="opacity"
            values="0;1;0"
            dur="2.9s"
            begin="-1.8s"
            repeatCount="indefinite"
          />
        </path>
      </g>
      <g className="art-box">
        <g className="bw">
          <path
            d="M136 98 L180 80 L160 70 L118 86 Z"
            className="art-flap-light"
          />
          <path
            d="M224 98 L180 80 L200 70 L242 86 Z"
            className="art-flap-dark"
          />
          <rect
            x="164"
            y="74"
            width="22"
            height="34"
            rx="5"
            className="art-jar"
          />
          <rect
            x="164"
            y="70"
            width="22"
            height="8"
            rx="3"
            className="art-jar-lid"
          />
          <path d="M169 90 h12" className="art-jar-label" />
          <circle cx="200" cy="94" r="12" className="art-spool" />
          <circle cx="200" cy="94" r="4" className="art-jar" />
          <path
            d="M136 98 L180 116 L180 182 L136 164 Z"
            className="art-box-front"
          />
          <path
            d="M224 98 L180 116 L180 182 L224 164 Z"
            className="art-box-side"
          />
          <path
            d="M136 98 L180 116 L162 132 L118 112 Z"
            className="art-flap-light"
          />
          <path
            d="M224 98 L180 116 L198 132 L242 112 Z"
            className="art-flap-dark"
          />
          <path
            d="M146 158 L156 148 L162 154 L172 142 M166 142 L172 142 L172 148"
            className="art-logo"
          />
        </g>
      </g>
      <path
        d="M342 250 L300 204 L278 222 L316 266 Z"
        className="art-sleeve-supplier"
      />
      <path d="M300 204 L278 222" className="art-cuff-supplier" />
      <path
        d="M298 202 C 286 190, 266 184, 246 184 L 206 186 C 194 187, 192 199, 202 201 L 236 202 L 198 206 C 188 207, 188 219, 198 220 L 248 222 C 262 223, 272 224, 280 220 Z"
        className="art-hand hand-r"
      />
      <path
        d="M18 250 L60 204 L82 222 L44 266 Z"
        className="art-sleeve-family"
      />
      <path d="M60 204 L82 222" className="art-cuff-family" />
      <path
        d="M62 202 C 74 190, 94 184, 114 184 L 154 186 C 166 187, 168 199, 158 201 L 124 202 L 162 206 C 172 207, 172 219, 162 220 L 112 222 C 98 223, 88 224, 80 220 Z"
        className="art-hand hand-l"
      />
    </svg>
  );
}

function Landing() {
  const [active, setActive] = useState(null);
  const [calc, setCalc] = useState({
    material: "120",
    packaging: "30",
    hours: "3",
    rate: "25",
    qty: "20",
    margin: "30",
  });
  const [progress, setProgress] = useState(0);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);
  const trackRef = useRef(null);
  const heroRef = useRef(null);
  const dragRef = useRef({ down: false, sx: 0, sl: 0 });

  // هنا الظهور التدريجي لكل عنصر فيه class="rv"
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.add("in");
            io.unobserve(en.target);
          }
        }),
      { threshold: 0.15 },
    );
    document.querySelectorAll(".rv").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  // هنا تبديل ألوان أيدي الصورة وأكمام الصندوق
  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return undefined;
    let k = 0;
    const paint = () => {
      hero.querySelectorAll(".art-hand").forEach((h, i) => {
        h.style.fill = SKINS[(k + i * 2) % SKINS.length];
      });
      const sp = hero.querySelector(".art-sleeve-supplier");
      const sf = hero.querySelector(".art-sleeve-family");
      if (sp) sp.style.fill = SLEEVES[k % SLEEVES.length];
      if (sf) sf.style.fill = SLEEVES[(k + 3) % SLEEVES.length];
      k += 1;
    };
    paint();
    const id = setInterval(paint, 2400);
    return () => clearInterval(id);
  }, []);

  // هنا يتتبع القسم اللي أنت فيه ويلوّن الرابط المناسب في الشريط
  useEffect(() => {
    const ids = NAV_LINKS.map((l) => l.id);
    const update = () => {
      const y = window.scrollY + window.innerHeight * 0.35;
      let cur = null;
      ids.forEach((id) => {
        const el = document.getElementById(id);
        if (!el) return;
        const top = el.getBoundingClientRect().top + window.scrollY;
        if (y >= top && y < top + el.offsetHeight) cur = id;
      });
      setActive(cur);
    };
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    update();
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  // هنا السكرول الأفقي لخطوات "كيف يشتغل"
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return undefined;
    const update = () => {
      const max = track.scrollWidth - track.clientWidth;
      const pos = Math.abs(track.scrollLeft);
      setProgress(max > 0 ? Math.min(1, pos / max) : 0);
      setAtStart(pos < 4);
      setAtEnd(pos > max - 4);
    };
    track.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    update();
    return () => {
      track.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  const cardStep = () => {
    const cards = trackRef.current?.querySelectorAll(".card");
    return cards && cards.length > 1
      ? Math.abs(cards[1].offsetLeft - cards[0].offsetLeft)
      : 340;
  };
  const goNext = () =>
    trackRef.current?.scrollBy({ left: -cardStep(), behavior: "smooth" });
  const goPrev = () =>
    trackRef.current?.scrollBy({ left: cardStep(), behavior: "smooth" });

  // هنا السحب بالماوس يمين وشمال
  const onDragStart = (e) => {
    dragRef.current = {
      down: true,
      sx: e.pageX,
      sl: trackRef.current.scrollLeft,
    };
    trackRef.current.style.scrollSnapType = "none";
  };
  const onDragMove = (e) => {
    if (!dragRef.current.down) return;
    trackRef.current.scrollLeft =
      dragRef.current.sl - (e.pageX - dragRef.current.sx);
  };
  const onDragEnd = () => {
    if (!dragRef.current.down) return;
    dragRef.current.down = false;
    if (trackRef.current) trackRef.current.style.scrollSnapType = "x mandatory";
  };
  useEffect(() => {
    window.addEventListener("mouseup", onDragEnd);
    return () => window.removeEventListener("mouseup", onDragEnd);
  }, []);

  // هنا نفس معادلة الحاسبة في الموقع
  const num = (v) => parseFloat(v) || 0;
  const qty = num(calc.qty);
  const margin = num(calc.margin);
  const valid = qty > 0 && margin >= 0 && margin < 100;
  const total =
    num(calc.material) + num(calc.packaging) + num(calc.hours) * num(calc.rate);
  const perCost = valid ? total / qty : 0;
  const price = valid ? perCost / (1 - margin / 100) : 0;
  const setField = (key) => (e) =>
    setCalc((c) => ({ ...c, [key]: e.target.value }));

  return (
    <div className="landing-page" dir="rtl">
      <IconSprite />

      <header className="nav">
        <Link className="logo" to={ROUTES.HOME}>
          <span className="mark">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <polyline points="3 17 9 11 13 15 21 7" />
              <polyline points="15 7 21 7 21 13" />
            </svg>
          </span>
          مكسب
        </Link>
        <nav className="links">
          {NAV_LINKS.map((l) => (
            <a
              key={l.id}
              href={`#${l.id}`}
              className={active === l.id ? "on" : undefined}
            >
              {l.label}
            </a>
          ))}
        </nav>
      </header>

      {/* 1. الافتتاح */}
      <section className="split" id="top">
        <svg
          className="bgl"
          viewBox="0 0 1440 800"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path d="M0 640 C 300 520, 520 760, 820 600 S 1280 420, 1440 520" />
          <path d="M0 720 C 320 600, 560 820, 860 680 S 1280 540, 1440 640" />
          <path d="M0 560 C 260 440, 500 640, 800 480 S 1240 300, 1440 400" />
        </svg>
        <div className="copy rv">
          <p className="eyebrow">للأسر المنتجة والموردين</p>
          <h1>
            مو بس شغلك بيدك، حتى <span className="mv">مكسبك</span> بيدك.
            <span className="sub">اعرف رقمه قبل ما تبيع.</span>
          </h1>
          <p className="lead">
            أنت تصنع، ونحن نرتب الأرقام. تعرف تكلفة منتجك، وتشتري موادك بسعر
            أفضل، وتوصل لموردين يفهمون احتياج مشروعك.
          </p>
          <div className="row">
            <Link className="btn btn-y" to={ROUTES.CALCULATOR}>
              جرّب الحاسبة
            </Link>
            <a className="btn btn-line" href="#calc">
              شوف المثال
            </a>
          </div>
        </div>
        <div className="panel rv" ref={heroRef}>
          <HeroArt />
        </div>
      </section>

      {/* 2. خطوات أفقية داخل قسم أخضر */}
      <section className="hs" id="flow">
        <div className="sticky">
          <svg
            className="bgl"
            viewBox="0 0 1440 900"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path d="M0 700 C 300 600, 500 820, 800 660 S 1240 520, 1440 620" />
            <path d="M0 780 C 320 680, 560 880, 860 740 S 1280 600, 1440 700" />
            <path d="M0 620 C 260 520, 480 700, 780 560 S 1220 420, 1440 500" />
          </svg>
          <div className="head">
            <div>
              <p className="k">كيف يشتغل مكسب</p>
              <h2>أربع خطوات، من التكلفة للجملة.</h2>
              <p className="hs-intro">
                مكسب للأسرة المنتجة، ومكسب للمورد، ومكسب للوطن. وهذي الخطوات
                توضح كيف يصير ذلك:
              </p>
            </div>
            <div className="ctrl">
              <div className="progress" aria-hidden="true">
                <i style={{ width: `${Math.min(1, progress) * 100}%` }} />
              </div>
            </div>
          </div>
          <div className="hs-wrap">
            <div
              className="track"
              ref={trackRef}
              onMouseDown={onDragStart}
              onMouseMove={onDragMove}
            >
              {FLOW_CARDS.map((c) => (
                <div className="card" key={c.n}>
                  <div className="ic">
                    <Icon id={c.icon} />
                  </div>
                  <span className="n">{c.n}</span>
                  <h3>{c.title}</h3>
                  <p>{c.text}</p>
                </div>
              ))}
            </div>
            <div className="hs-nav">
              {/* هنا التالي على اليسار ويشير لليسار، والسابق على اليمين ويشير لليمين */}
              <button
                className="arr next"
                type="button"
                aria-label="التالي"
                onClick={goNext}
                disabled={atEnd}
              >
                <Icon id="i-chev-left" />
              </button>
              <button
                className="arr prev"
                type="button"
                aria-label="السابق"
                onClick={goPrev}
                disabled={atStart}
              >
                <Icon id="i-chev-right" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 3. لمين مكسب */}
      <section className="who" id="who">
        <svg
          className="bgl"
          viewBox="0 0 1440 800"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path d="M0 300 C 300 200, 500 420, 800 260 S 1240 120, 1440 220" />
          <path d="M0 380 C 320 280, 560 500, 860 340 S 1280 200, 1440 300" />
        </svg>
        <div className="head rv">
          <h2>الفئات المستهدفة</h2>
        </div>
        <div className="who-grid">
          <div className="col rv">
            <div className="grp-ic">
              <Icon id="i-bag" />
            </div>
            <h3>الأسرة المنتجة</h3>
            <p className="lead2">
              لكل من يصنع في بيته، ويحلم بمشروع يكبر خطوة بخطوة.
            </p>
            <ul className="points">
              <li>
                <span className="pi">
                  <Icon id="i-calc" />
                </span>
                تعرف تكلفة كل قطعة قبل تحدد السعر
              </li>
              <li>
                <span className="pi">
                  <Icon id="i-cart" />
                </span>
                تشتري المواد والتغليف بالجملة من موردين
              </li>
              <li>
                <span className="pi">
                  <Icon id="i-list" />
                </span>
                تتابع الأسعار والطلبات من حساب واحد
              </li>
            </ul>
          </div>
          <div className="col rv">
            <div className="grp-ic">
              <Icon id="i-box" />
            </div>
            <h3>المورد</h3>
            <p className="lead2">
              لكل من عنده مواد أو تغليف، ويحب يلقى أسر تحتاج بضاعته.
            </p>
            <ul className="points">
              <li>
                <span className="pi">
                  <Icon id="i-box" />
                </span>
                تعرض بضاعتك بالجملة أمام أسر من مناطق مختلفة
              </li>
              <li>
                <span className="pi">
                  <Icon id="i-bell" />
                </span>
                تستقبل الطلبات في مكان واحد
              </li>
              <li>
                <span className="pi">
                  <Icon id="i-users" />
                </span>
                تبني علاقة واضحة مع عملاء يعرفون ما يطلبون
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* 4. الحاسبة */}
      <section className="calc-sec" id="calc">
        <svg
          className="bgl"
          viewBox="0 0 1440 800"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path d="M0 500 C 300 380, 520 620, 820 460 S 1260 300, 1440 400" />
          <path d="M0 600 C 320 480, 560 700, 860 540 S 1280 380, 1440 480" />
        </svg>
        <div className="calc-grid">
          <div className="rv">
            <p className="k">ميزة حاسبة التسعير</p>
            <h2>احسب سعر البيع في ثوانٍ.</h2>
            <p className="sub">
              هذا مثال واحد بنفس المعادلة اللي يعتمد عليها الموقع. جرّب أرقامك
              بنفسك في حاسبة الموقع.
            </p>
            <div className="formula">
              <div>
                العمل <em className="op">=</em> الساعات{" "}
                <em className="op">×</em> أجرة الساعة
              </div>
              <div>
                تكلفة القطعة <em className="op">=</em> <em className="op">(</em>
                المواد <em className="op">+</em> التغليف{" "}
                <em className="op">+</em> العمل<em className="op">)</em>{" "}
                <em className="op">÷</em> عدد القطع
              </div>
              <div>
                السعر <em className="op">=</em> تكلفة القطعة{" "}
                <em className="op">÷</em> <em className="op">(</em>1{" "}
                <em className="op">−</em> الربح%<em className="op">)</em>
              </div>
            </div>
            <div className="smart">
              <h3 className="sm-t">كيف تحسب الحاسبة؟ مثال جاهز</h3>
              <ol className="sm-steps">
                <li>
                  <b>١. تكلفة العمل</b>
                  <span>
                    الساعات <em className="op">×</em> أجرة الساعة{" "}
                    <em className="op">=</em> 3 <em className="op">×</em> 25{" "}
                    <em className="op">=</em> 75 ريال
                  </span>
                </li>
                <li>
                  <b>٢. تكلفة القطعة</b>
                  <span>
                    <em className="op">(</em>120 <em className="op">+</em> 30{" "}
                    <em className="op">+</em> 75<em className="op">)</em>{" "}
                    <em className="op">÷</em> 20 قطعة <em className="op">=</em>{" "}
                    11.25 ريال
                  </span>
                </li>
                <li>
                  <b>٣. السعر المقترح</b>
                  <span>
                    11.25 <em className="op">÷</em> <em className="op">(</em>1{" "}
                    <em className="op">−</em> 30%<em className="op">)</em>{" "}
                    <em className="op">=</em> 16.07 ريال
                  </span>
                </li>
              </ol>
              <Link className="btn btn-y sm-btn" to={ROUTES.CALCULATOR}>
                جرب تحسب الآن!
              </Link>
            </div>
          </div>
          <div className="rv">
            <div className="calc">
              <div className="cg">
                <label>
                  تكلفة المواد
                  <input
                    type="number"
                    min="0"
                    value={calc.material}
                    onChange={setField("material")}
                  />
                </label>
                <label>
                  تكلفة التغليف
                  <input
                    type="number"
                    min="0"
                    value={calc.packaging}
                    onChange={setField("packaging")}
                  />
                </label>
                <label>
                  ساعات العمل
                  <input
                    type="number"
                    min="0"
                    value={calc.hours}
                    onChange={setField("hours")}
                  />
                </label>
                <label>
                  أجرة الساعة
                  <input
                    type="number"
                    min="0"
                    value={calc.rate}
                    onChange={setField("rate")}
                  />
                </label>
                <label>
                  عدد القطع
                  <input
                    type="number"
                    min="1"
                    value={calc.qty}
                    onChange={setField("qty")}
                  />
                </label>
                <label>
                  نسبة الربح %
                  <input
                    type="number"
                    min="0"
                    max="99"
                    value={calc.margin}
                    onChange={setField("margin")}
                  />
                </label>
              </div>
              <div className="res">
                <span>السعر المقترح للقطعة</span>
                <b>{valid ? `${price.toFixed(2)} ريال` : "—"}</b>
                <small>
                  {valid
                    ? `ربح القطعة: ${(price - perCost).toFixed(2)} ريال`
                    : ""}
                </small>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. ليش مكسب */}
      <section className="story" id="story">
        <svg
          className="bgl"
          viewBox="0 0 1440 800"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path d="M0 500 C 300 380, 520 620, 820 460 S 1260 300, 1440 400" />
          <path d="M0 600 C 320 480, 560 700, 860 540 S 1280 380, 1440 480" />
        </svg>
        <div className="head rv">
          <p className="k">ليش مكسب؟</p>
          <h2>
            من فكرة صغيرة لطلب <span className="bigword">مكسب</span> بالجملة.
          </h2>
        </div>
        <div className="why-grid">
          <div className="rv" data-n="01">
            <div className="ic">
              <Icon id="i-target" />
            </div>
            <h3>للأسرة المنتجة</h3>
            <p>تعرف ربحها قبل ما تبيع، وتبني قراراتها على أرقام.</p>
          </div>
          <div className="rv" data-n="02">
            <div className="ic">
              <Icon id="i-users" />
            </div>
            <h3>للمورد</h3>
            <p>توصل بضاعتك لأسر أكثر، وتتابع طلباتها بسهولة.</p>
          </div>
        </div>
        <div className="quote leader">
          <svg
            className="bgl"
            viewBox="0 0 1440 500"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path d="M0 240 C 300 120, 520 340, 820 200 S 1260 100, 1440 180" />
            <path d="M0 300 C 320 180, 560 380, 860 240 S 1280 140, 1440 220" />
          </svg>
          <h2 className="quote-h rv">
            كيف استلهمنا أهمية إنشاء <span className="bigword">مكسب</span>
          </h2>
          <p className="tagline rv quote-top">
            مكسب للأسرة، مكسب للمورد، ومكسب{" "}
            <span className="red-under">للوطن</span>
          </p>
          <div
            className="portrait rv"
            role="img"
            aria-label="شعار رؤية السعودية 2030"
          >
            <img
              src="/images/vision-emblem.png"
              alt="شعار رؤية السعودية 2030"
            />
          </div>
          <blockquote className="rv">
            <p>
              تستهدف رؤية 2030 رفع مساهمة المنشآت الصغيرة والمتوسطة
              <br />
              في الناتج المحلي إلى 35%
            </p>
            <cite>رؤية السعودية 2030</cite>
          </blockquote>
        </div>
      </section>

      {/* 6. الأسئلة الشائعة */}
      <section className="faq" id="faq">
        <div className="faq-head rv">
          <p className="k">أسئلة شائعة</p>
          <h2>الأسئلة اللي تجي قبل ما تبدأ.</h2>
        </div>
        <div className="faq-list rv">
          <details>
            <summary>
              أنا كأسرة منتجة: من وين أبدأ إذا ما عندي خبرة في التسعير؟
            </summary>
            <p>
              ابدأ بمنتج واحد فقط. اكتب تكلفة المواد والتغليف، وعدد ساعات العمل
              وأجرة الساعة، وعدد القطع. بعدها تعدل نسبة الربح لين يصير السعر
              مناسب لك وللسوق.
            </p>
          </details>
          <details>
            <summary>
              أنا كأسرة منتجة: وش الفرق بين السعر المقترح والسعر اللي أبيعه فيه؟
            </summary>
            <p>
              السعر المقترح هو الحد الأدنى اللي يغطي تكلفتك ويحقق الربح اللي
              حددته. إذا بعت بأقل منه يقل ربحك، والقرار لك بعد ما يبان لك الرقم.
            </p>
          </details>
          <details>
            <summary>
              أنا كأسرة منتجة: هل أقدر أطلب من أكثر من مورد في سلة واحدة؟
            </summary>
            <p>
              نعم، تضيف مواد من أكثر من مورد في سلة واحدة. كل مورد يستلم طلبه
              بشكل مستقل، والتوصيل من مسؤولية المورد نفسه.
            </p>
          </details>
          <details>
            <summary>أنا كمورد: وش أحتاج عشان أبدأ؟</summary>
            <p>
              أنشئ حساباً واختر دور المورد. بعد التسجيل تبدأ تستقبل طلبات الأسر
              في مكان واحد.
            </p>
          </details>
          <details>
            <summary>أنا كمورد: كيف أوصل لأسر ما أعرفها؟</summary>
            <p>
              بضاعتك تنعرض على أسر من مناطق مختلفة، فما تحتاج تعتمد على معارفك
              وحدها في البيع.
            </p>
          </details>
        </div>
      </section>

      {/* 7. الدعوة للتسجيل */}
      <section className="cta2" id="start">
        <div className="cta-card dark rv">
          <svg
            className="bgl"
            viewBox="0 0 600 400"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path d="M-20 320 C 120 260, 220 360, 340 250 S 520 120, 640 90" />
            <path d="M-20 360 C 140 300, 260 400, 380 290 S 540 180, 640 150" />
          </svg>
          <p className="cta-k">ابدأ الآن</p>
          <h2>أول منتج يبدأ بالأرقام.</h2>
          <p>
            أنشئ حسابك واختر دورك: أسرة منتجة أو مورد، وشوف الأرقام قبل أي قرار.
          </p>
          <div className="row">
            <Link className="btn btn-y" to={ROUTES.REGISTER}>
              إنشاء حساب
            </Link>
          </div>
        </div>
        <div className="cta-card light rv">
          <p className="cta-k">عندك حساب؟</p>
          <h2>كمّل من النقطة اللي توقفت عندها.</h2>
          <p>ادخل لحسابك وتابع أسعارك وطلباتك من مكان واحد.</p>
          <div className="row">
            <Link className="btn btn-line" to={ROUTES.LOGIN}>
              تسجيل الدخول
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Landing;
