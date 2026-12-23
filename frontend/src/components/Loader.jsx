/* ---------- Vibrant Infotech loader (red & white theme) ---------- */

// To add your logo later:
// 1. Put the file in src/assets (e.g. logo.png)
// 2. Add:   import logoImg from "../assets/logo.png";
// 3. Change the line below to:   const DEFAULT_LOGO = logoImg;
const DEFAULT_LOGO = null;

const css = `
.vi-loader {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 22px;
  min-height: 320px;
  padding: 32px 16px;
  text-align: center;
  font-family: "DM Sans", system-ui, -apple-system, "Segoe UI", sans-serif;
}
.vi-loader.full {
  position: fixed;
  inset: 0;
  z-index: 9999;
  min-height: 100vh;
  background: radial-gradient(700px 420px at 50% 40%, rgba(225, 29, 46, 0.09), transparent 70%), #fffafa;
}

/* Logo with spinning rings */
.vi-mark { position: relative; width: 132px; height: 132px; display: grid; place-items: center; }
.vi-ring { position: absolute; inset: 0; border-radius: 50%; border: 4px solid #ffffff; border-top-color: #e11d2e; animation: vi-spin 1.1s linear infinite; }
.vi-ring.two { inset: 11px; border-width: 3px; border-top-color: transparent; border-bottom-color: #7a0b14; animation-duration: 1.6s; animation-direction: reverse; }
.vi-logo {
  width: 82px;
  height: 82px;
  display: grid;
  place-items: center;
  overflow: hidden;
  border-radius: 24px;
  animation: vi-pulse 1.8s ease-in-out infinite;
}
.vi-logo img { width: 100%; height: 100%; object-fit: contain; }
.vi-logo.placeholder {
  background: linear-gradient(135deg, #e11d2e, #b3121f 55%, #7a0b14);
  color: #fff;
  font-size: 13px;
  font-weight: 800;
  letter-spacing: .12em;
  box-shadow: 0 18px 30px -14px rgba(179, 18, 31, .85);
}

/* Brand text: letters rise one by one */
.vi-name { display: flex; flex-wrap: wrap; justify-content: center; gap: 0 .35em; font-size: clamp(24px, 6vw, 34px); font-weight: 800; letter-spacing: -.02em; line-height: 1.2; }
.vi-word { display: inline-flex; color: #3b1f23; }
.vi-word:first-child { color: #e11d2e; }
.vi-word span { display: inline-block; animation: vi-wave 1.8s ease-in-out infinite; }

/* Progress bar */
.vi-bar { width: 190px; height: 5px; overflow: hidden; border-radius: 999px; background: #ffffff; }
.vi-bar i { display: block; width: 40%; height: 100%; border-radius: inherit; background: linear-gradient(90deg, #e11d2e, #7a0b14); animation: vi-slide 1.4s ease-in-out infinite; }
.vi-text { margin: 0; color: #7c5b5f; font-size: 14.5px; font-weight: 600; }

@keyframes vi-spin { to { transform: rotate(360deg); } }
@keyframes vi-pulse { 0%, 100% { transform: scale(1); } 50% { transform: scale(.9); } }
@keyframes vi-wave { 0%, 60%, 100% { transform: translateY(0); } 30% { transform: translateY(-8px); } }
@keyframes vi-slide { from { transform: translateX(-100%); } to { transform: translateX(250%); } }

@media (prefers-reduced-motion: reduce) {
  .vi-loader * { animation: none !important; }
  .vi-bar i { width: 100%; }
}
`;

export default function Loader({
  logo = DEFAULT_LOGO,
  text = "Loading…",
  fullScreen = false
}) {
  let letter = 0;

  return (
    <div className={`vi-loader ${fullScreen ? "full" : ""}`} role="status" aria-live="polite">
      <style>{css}</style>

      <div className="vi-mark" aria-hidden="true">
        <div className="vi-ring" />
        <div className="vi-ring two" />
        <div className={`vi-logo ${logo ? "" : "placeholder"}`}>
          {logo ? <img src={logo} alt="" /> : "LOGO"}
        </div>
      </div>

      <div className="vi-name" aria-label="Vibrant Infotech">
        {["Vibrant", "Infotech"].map((word) => (
          <span className="vi-word" key={word} aria-hidden="true">
            {word.split("").map((char) => {
              const delay = letter++ * 0.07;
              return (
                <span key={delay} style={{ animationDelay: `${delay}s` }}>{char}</span>
              );
            })}
          </span>
        ))}
      </div>

      <div className="vi-bar" aria-hidden="true"><i /></div>
      {text && <p className="vi-text">{text}</p>}
    </div>
  );
}