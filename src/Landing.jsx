import { useNavigate } from "react-router-dom";

export default function Landing() {
  const navigate = useNavigate();

  const handleSignup = (e) => {
    e.preventDefault();
    navigate("/onboarding");
  };

  return (
    <>
      <div className="fixed inset-0 -z-20 grid-overlay opacity-30"></div>

      <div className="fixed -z-10 inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-24 -left-12 h-72 w-72 rounded-full bg-fuchsia-500/25 blur-3xl animate-float"></div>
        <div className="absolute top-1/4 -right-20 h-80 w-80 rounded-full bg-violet-500/20 blur-3xl animate-float" style={{ animationDelay: "1s" }}></div>
        <div className="absolute -bottom-16 left-1/3 h-72 w-72 rounded-full bg-purple-500/25 blur-3xl animate-float" style={{ animationDelay: "2s" }}></div>
      </div>

      <main className="relative mx-auto w-full max-w-7xl px-5 pb-10 pt-8 sm:px-8 lg:px-10">
        <header className="mb-10 flex items-center justify-between rounded-3xl border border-white/10 bg-black/20 px-5 py-4 backdrop-blur-xl animate-fadeUp">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-2xl bg-gradient-to-br from-violet-400 to-fuchsia-400 p-[1px] shadow-neon">
              <div className="flex h-full w-full items-center justify-center rounded-2xl bg-[#13091f] text-sm font-bold">GW</div>
            </div>
            <div>
              <p className="font-display text-lg leading-none tracking-wide">GlowWell</p>
              <p className="text-xs text-glow-200/70">Wellness companion</p>
            </div>
          </div>
          <a href="#start" className="rounded-full border border-glow-300/40 bg-glow-500/20 px-4 py-2 text-sm font-medium text-glow-100 transition hover:bg-glow-400/25">
            Try Demo
          </a>
        </header>

        <section className="grid items-center gap-10 lg:grid-cols-2">
          <div className="order-2 lg:order-1 animate-fadeUp" style={{ animationDelay: "150ms" }}>
            <div className="relative mx-auto w-full max-w-[420px] rounded-[2.25rem] border border-white/15 bg-gradient-to-b from-white/10 to-white/5 p-5 shadow-neon backdrop-blur-2xl">
              <div className="absolute inset-0 rounded-[2.25rem] border border-fuchsia-300/20 pointer-events-none"></div>

              <div className="mb-5 flex items-center justify-between">
                <div>
                  <p className="text-xs uppercase tracking-[0.25em] text-glow-200/70">Welcome Back</p>
                  <h1 className="font-display text-2xl leading-tight">Lina</h1>
                </div>
                <button className="rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-medium text-glow-100/90">Tonight</button>
              </div>

              <div className="mb-6 rounded-3xl border border-white/10 bg-black/30 p-4 backdrop-blur-xl shadow-softCard">
                <p className="mb-3 text-xs uppercase tracking-[0.22em] text-glow-200/60">Cycle days</p>
                <div className="grid grid-cols-7 gap-2 text-center text-xs">
                  <div className="rounded-xl bg-white/5 py-2">1</div>
                  <div className="rounded-xl bg-white/5 py-2">2</div>
                  <div className="rounded-xl bg-glow-400/25 py-2 text-glow-100 shadow-neon animate-pulseGlow">3</div>
                  <div className="rounded-xl bg-white/5 py-2">4</div>
                  <div className="rounded-xl bg-white/5 py-2">5</div>
                  <div className="rounded-xl bg-white/5 py-2">6</div>
                  <div className="rounded-xl bg-white/5 py-2">7</div>
                </div>
              </div>

              <div className="relative mb-6 flex items-center justify-center">
                <div className="absolute h-44 w-44 rounded-full bg-fuchsia-500/20 blur-2xl"></div>
                <div className="relative h-44 w-44 rounded-full border border-white/20 bg-black/45 p-3">
                  <div className="absolute inset-3 rounded-full border-4 border-glow-400/30"></div>
                  <div className="absolute inset-3 rounded-full border-4 border-transparent border-t-fuchsia-300 border-r-violet-300 animate-spinSlow"></div>
                  <div className="relative z-10 flex h-full w-full items-center justify-center rounded-full bg-gradient-to-br from-[#2a1240] via-[#261334] to-[#160b21]">
                    <svg width="86" height="86" viewBox="0 0 86 86" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="cute avatar">
                      <circle cx="43" cy="43" r="42" fill="url(#faceBG)" />
                      <ellipse cx="43" cy="50" rx="20" ry="17" fill="#F4B3C2" />
                      <path d="M26 42C26 31.5066 34.5066 23 45 23H46C56.4934 23 65 31.5066 65 42V48H26V42Z" fill="#3E1D67" />
                      <circle cx="36.5" cy="50.5" r="2.5" fill="#2A173D" />
                      <circle cx="50.5" cy="50.5" r="2.5" fill="#2A173D" />
                      <path d="M39 58C40.6667 60 45.3333 60 47 58" stroke="#8B3A66" strokeWidth="2" strokeLinecap="round" />
                      <circle cx="31" cy="54" r="3" fill="#EF9DB0" fillOpacity="0.8" />
                      <circle cx="56" cy="54" r="3" fill="#EF9DB0" fillOpacity="0.8" />
                      <defs>
                        <linearGradient id="faceBG" x1="43" y1="1" x2="43" y2="85" gradientUnits="userSpaceOnUse">
                          <stop stopColor="#B16BFF" />
                          <stop offset="1" stopColor="#6E2DC1" />
                        </linearGradient>
                      </defs>
                    </svg>
                  </div>
                </div>
              </div>

              <p className="mb-5 text-center text-sm text-glow-100/90">
                You're on <span className="font-semibold text-fuchsia-200">Day 3 of 7</span>
              </p>

              <div className="grid grid-cols-2 gap-3">
                <button className="rounded-2xl border border-fuchsia-200/25 bg-fuchsia-400/15 px-3 py-2 text-sm font-semibold transition hover:-translate-y-0.5 hover:bg-fuchsia-300/25">
                  Log Mood
                </button>
                <button className="rounded-2xl border border-violet-200/25 bg-violet-400/15 px-3 py-2 text-sm font-semibold transition hover:-translate-y-0.5 hover:bg-violet-300/25">
                  Log Food
                </button>
              </div>
            </div>
          </div>

          <div className="order-1 lg:order-2 animate-fadeUp" style={{ animationDelay: "300ms" }}>
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs uppercase tracking-[0.22em] text-glow-200/80">
              <span className="h-2 w-2 rounded-full bg-fuchsia-300 animate-pulse"></span>
              In-app experience
            </div>
            <h2 className="font-display text-4xl leading-tight text-white sm:text-5xl lg:text-6xl">
              Your Health, But
              <br />
              <span className="bg-gradient-to-r from-violet-300 via-fuchsia-300 to-pink-200 bg-clip-text text-transparent">Smarter 💜</span>
            </h2>
            <p className="mt-5 max-w-xl text-lg text-glow-100/80">
              Track your mood, cycle, sleep, and body signals in one beautiful space. GlowWell brings calm, clarity, and care to your everyday wellness decisions.
            </p>

            <div id="start" className="mt-8 flex flex-wrap items-center gap-4">
              <a href="/onboarding" onClick={handleSignup} className="animate-pulseGlow rounded-full bg-gradient-to-r from-violet-500 via-fuchsia-500 to-pink-400 px-7 py-3 text-base font-semibold text-white shadow-neonStrong transition hover:-translate-y-1">
                Start Your Journey ✨
              </a>
              <a href="#" className="rounded-full border border-white/20 bg-white/5 px-7 py-3 text-base font-medium text-glow-100/90 transition hover:bg-white/10">
                Login
              </a>
            </div>

            <div className="mt-10">
              <div className="relative mx-auto max-w-md rounded-[2rem] border border-white/10 bg-black/25 p-5 backdrop-blur-xl shadow-softCard animate-float">
                <div className="absolute -left-5 top-8 h-12 w-12 rounded-full bg-fuchsia-400/30 blur-xl"></div>
                <div className="absolute -right-8 bottom-10 h-16 w-16 rounded-full bg-violet-400/30 blur-xl"></div>
                <svg viewBox="0 0 300 220" className="relative h-48 w-full" aria-label="friendly character illustration" xmlns="http://www.w3.org/2000/svg">
                  <defs>
                    <linearGradient id="hair" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#8c49e8" />
                      <stop offset="100%" stopColor="#df6eff" />
                    </linearGradient>
                    <linearGradient id="hoodie" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#5e2ea8" />
                      <stop offset="100%" stopColor="#8f4de6" />
                    </linearGradient>
                  </defs>
                  <ellipse cx="150" cy="203" rx="80" ry="10" fill="rgba(255,255,255,0.12)" />
                  <circle cx="150" cy="90" r="56" fill="url(#hair)" />
                  <circle cx="150" cy="98" r="40" fill="#f7b7c8" />
                  <path d="M104 89c4-26 22-41 47-41s43 15 47 41" stroke="#3d1f69" strokeWidth="12" strokeLinecap="round" />
                  <circle cx="136" cy="98" r="4" fill="#28153e" />
                  <circle cx="164" cy="98" r="4" fill="#28153e" />
                  <path d="M140 116c4 5 16 5 20 0" stroke="#8d3f70" strokeWidth="3" strokeLinecap="round" />
                  <circle cx="124" cy="106" r="5" fill="#ef9db2" fillOpacity="0.8" />
                  <circle cx="176" cy="106" r="5" fill="#ef9db2" fillOpacity="0.8" />
                  <path d="M87 202c4-37 27-64 63-64s59 27 63 64" fill="url(#hoodie)" />
                  <path d="M124 147c7 8 17 12 26 12s19-4 26-12" stroke="#f2d4ff" strokeOpacity="0.65" strokeWidth="3" strokeLinecap="round" />
                  <path d="M203 143c10-2 17-11 18-21" stroke="#ffd0ff" strokeWidth="4" strokeLinecap="round" />
                  <path d="M79 143c-10-2-17-11-18-21" stroke="#ffd0ff" strokeWidth="4" strokeLinecap="round" />
                  <circle cx="220" cy="117" r="7" fill="#ff95d8" />
                  <circle cx="62" cy="117" r="7" fill="#c799ff" />
                </svg>
              </div>
            </div>
          </div>
        </section>

        <section className="mt-16 animate-fadeUp" style={{ animationDelay: "450ms" }}>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            <article className="group rounded-3xl border border-white/10 bg-white/[0.06] p-5 shadow-softCard backdrop-blur-xl transition duration-300 hover:-translate-y-2 hover:border-fuchsia-300/45 hover:shadow-neon">
              <p className="text-2xl">💧</p>
              <h3 className="mt-3 font-display text-xl">Hydration</h3>
              <p className="mt-2 text-sm text-glow-100/75">Personal reminders and glowing streaks keep your water rhythm steady.</p>
            </article>

            <article className="group rounded-3xl border border-white/10 bg-white/[0.06] p-5 shadow-softCard backdrop-blur-xl transition duration-300 hover:-translate-y-2 hover:border-fuchsia-300/45 hover:shadow-neon">
              <p className="text-2xl">🌸</p>
              <h3 className="mt-3 font-display text-xl">Cycle Tracking</h3>
              <p className="mt-2 text-sm text-glow-100/75">Read your cycle trends clearly with gentle prompts and smart phase insights.</p>
            </article>

            <article className="group rounded-3xl border border-white/10 bg-white/[0.06] p-5 shadow-softCard backdrop-blur-xl transition duration-300 hover:-translate-y-2 hover:border-fuchsia-300/45 hover:shadow-neon">
              <p className="text-2xl">🧠</p>
              <h3 className="mt-3 font-display text-xl">Mood</h3>
              <p className="mt-2 text-sm text-glow-100/75">Log feelings in seconds and discover emotional patterns over time.</p>
            </article>

            <article className="group rounded-3xl border border-white/10 bg-white/[0.06] p-5 shadow-softCard backdrop-blur-xl transition duration-300 hover:-translate-y-2 hover:border-fuchsia-300/45 hover:shadow-neon">
              <p className="text-2xl">😴</p>
              <h3 className="mt-3 font-display text-xl">Sleep</h3>
              <p className="mt-2 text-sm text-glow-100/75">See how recovery connects to mood, energy, and hormonal wellbeing.</p>
            </article>
          </div>
        </section>

        <section id="cta" className="mt-20 rounded-[2.2rem] border border-white/10 bg-gradient-to-r from-violet-500/20 via-fuchsia-500/20 to-indigo-500/20 px-6 py-14 text-center shadow-neon backdrop-blur-xl animate-fadeUp" style={{ animationDelay: "550ms" }}>
          <p className="text-sm uppercase tracking-[0.26em] text-glow-200/85">GlowWell Community</p>
          <h4 className="mt-4 font-display text-3xl text-white sm:text-4xl">Start your wellness journey 🌿</h4>
          <p className="mx-auto mt-4 max-w-2xl text-glow-100/80">Feel supported every day with a companion that understands your rhythm.</p>
          <a href="/onboarding" onClick={handleSignup} className="mt-8 inline-block animate-pulseGlow rounded-full bg-gradient-to-r from-violet-500 via-fuchsia-500 to-pink-400 px-9 py-3 text-base font-semibold text-white shadow-neonStrong transition hover:-translate-y-1">
            Start Your Journey ✨
          </a>
        </section>

        <footer className="mt-12 border-t border-white/10 px-2 py-7 text-center text-sm text-glow-100/55">
          <p>© 2026 GlowWell. Built to make wellness feel softer, brighter, and smarter.</p>
        </footer>
      </main>
    </>
  );
}
