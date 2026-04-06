import { useEffect, useMemo, useState } from "react";
import { doc, getDoc } from "firebase/firestore";
import { db } from "./firebase";

const getCycleDay = (lastPeriodDate, cycleLength) => {
  const today = new Date();
  const lastDate = new Date(lastPeriodDate);

  today.setHours(0, 0, 0, 0);
  lastDate.setHours(0, 0, 0, 0);

  const diffDays = Math.floor((today - lastDate) / (1000 * 60 * 60 * 24));

  if (diffDays < 0) return 1;

  return (diffDays % cycleLength) + 1;
};

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

const toNumber = (value, fallback) => {
  const parsed = Number(value);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : fallback;
};

const generateInsight = (data) => {
  const { sleep, water, steps, cycleDay } = data;

  if (sleep < 6 && water < 5) {
    return "Low sleep + hydration → fatigue & cramps likely today 💜";
  }

  if (cycleDay <= 3) {
    return "You're in early cycle phase → rest and hydration are key 🌸";
  }

  if (steps < 3000) {
    return "Low activity today → try a short walk 🚶‍♀️";
  }

  if (sleep >= 7 && water >= 6) {
    return "You're doing great today ✨ keep it up!";
  }

  return "Maintain balance today 💜";
};

const fetchUserData = async () => {
  const docRef = doc(db, "users", "demoUser");
  const docSnap = await getDoc(docRef);

  if (docSnap.exists()) {
    return docSnap.data();
  }

  console.log("No such document!");
  return null;
};

const SanctuaryContent = ({
  displayName,
  cycleDay,
  insight,
  score,
  scoreDegrees,
  water,
  sleep,
  steps,
  waterProgress,
  sleepProgress,
  stepsProgress,
  setWater,
  setSleep,
  setSteps,
}) => {
  return (
    <>
      <section className="mt-6 rounded-[1.8rem] border border-white/10 bg-white/[0.08] p-6 shadow-neon backdrop-blur-xl">
        <h1 className="font-display text-3xl text-white sm:text-4xl">Good Morning, {displayName} ☀️</h1>
        <p className="mt-2 text-glow-100/85">Day {cycleDay} of your cycle 🌸 — Focus on gentle nourishment today</p>
      </section>

      <section className="mt-6 grid gap-6 xl:grid-cols-2">
        <article className="rounded-[1.8rem] border border-fuchsia-300/30 bg-gradient-to-r from-fuchsia-500/15 via-violet-500/10 to-blue-500/10 p-6 shadow-neon backdrop-blur-xl transition hover:scale-[1.01] hover:shadow-neonStrong">
          <p className="text-xs uppercase tracking-[0.25em] text-glow-200/80">Health Insight</p>
          <p className="mt-3 text-lg leading-relaxed text-white">{insight}</p>
        </article>

        <article className="rounded-[1.8rem] border border-white/10 bg-white/[0.08] p-6 shadow-neon backdrop-blur-xl transition hover:scale-[1.01] hover:shadow-neonStrong">
          <p className="text-xs uppercase tracking-[0.25em] text-glow-200/80">Health Score</p>

          <div className="mt-4 flex items-center justify-center">
            <div
              className="relative flex h-40 w-40 items-center justify-center rounded-full border border-white/15"
              style={{
                background: `conic-gradient(rgba(248,113,246,0.95) ${scoreDegrees}deg, rgba(255,255,255,0.1) ${scoreDegrees}deg 360deg)`,
              }}
            >
              <div className="flex h-28 w-28 flex-col items-center justify-center rounded-full bg-[#120a1f] shadow-neon">
                <span className="font-display text-3xl text-white">{score}</span>
                <span className="text-xs text-glow-200/80">/ 100</span>
              </div>
            </div>
          </div>
        </article>
      </section>

      <section className="mt-6 grid gap-6 xl:grid-cols-[1.3fr_0.7fr]">
        <div>
          <div className="grid gap-4 md:grid-cols-2">
            <article className="rounded-3xl border border-rose-300/35 bg-rose-400/10 p-5 shadow-neon backdrop-blur-xl transition hover:scale-[1.01] hover:shadow-neonStrong">
              <p className="text-xs uppercase tracking-[0.22em] text-rose-100/80">Risk Alert</p>
              <p className="mt-2 text-base text-rose-50">Low hydration → cramps risk ↑</p>
            </article>

            <article className="rounded-3xl border border-amber-300/35 bg-amber-300/10 p-5 shadow-neon backdrop-blur-xl transition hover:scale-[1.01] hover:shadow-neonStrong">
              <p className="text-xs uppercase tracking-[0.22em] text-amber-100/85">Risk Alert</p>
              <p className="mt-2 text-base text-amber-50">Irregular sleep → cycle disturbance risk</p>
            </article>
          </div>

          <div className="mt-6">
            <h2 className="mb-3 font-display text-2xl text-white">Daily Trackers</h2>

            <div className="grid gap-4 md:grid-cols-3">
              <button
                type="button"
                onClick={() => setWater((prev) => prev + 1)}
                className="rounded-3xl border border-white/10 bg-white/[0.08] p-5 text-left shadow-softCard backdrop-blur-xl transition hover:scale-[1.02] hover:border-fuchsia-300/45 hover:shadow-neon"
              >
                <p className="text-2xl">💧</p>
                <p className="mt-2 text-sm text-glow-100/85">Water</p>
                <p className="mt-1 font-display text-2xl text-white">{water} / 8</p>
                <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/10">
                  <div className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-violet-400 transition-all duration-500" style={{ width: `${waterProgress}%` }}></div>
                </div>
              </button>

              <button
                type="button"
                onClick={() => setSleep((prev) => prev + 1)}
                className="rounded-3xl border border-white/10 bg-white/[0.08] p-5 text-left shadow-softCard backdrop-blur-xl transition hover:scale-[1.02] hover:border-fuchsia-300/45 hover:shadow-neon"
              >
                <p className="text-2xl">😴</p>
                <p className="mt-2 text-sm text-glow-100/85">Sleep</p>
                <p className="mt-1 font-display text-2xl text-white">{sleep} / 8 hrs</p>
                <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/10">
                  <div className="h-full rounded-full bg-gradient-to-r from-violet-400 to-fuchsia-400 transition-all duration-500" style={{ width: `${sleepProgress}%` }}></div>
                </div>
              </button>

              <button
                type="button"
                onClick={() => setSteps((prev) => prev + 1000)}
                className="rounded-3xl border border-white/10 bg-white/[0.08] p-5 text-left shadow-softCard backdrop-blur-xl transition hover:scale-[1.02] hover:border-fuchsia-300/45 hover:shadow-neon"
              >
                <p className="text-2xl">🚶</p>
                <p className="mt-2 text-sm text-glow-100/85">Steps</p>
                <p className="mt-1 font-display text-2xl text-white">{steps} / 10000</p>
                <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/10">
                  <div className="h-full rounded-full bg-gradient-to-r from-blue-400 to-violet-400 transition-all duration-500" style={{ width: `${stepsProgress}%` }}></div>
                </div>
              </button>
            </div>
          </div>
        </div>

        <aside className="rounded-[1.8rem] border border-white/10 bg-white/[0.08] p-5 shadow-neon backdrop-blur-xl transition hover:shadow-neonStrong">
          <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-black/25 p-4">
            <div className="pointer-events-none absolute -left-6 top-8 h-20 w-20 rounded-full bg-fuchsia-500/30 blur-2xl"></div>
            <div className="pointer-events-none absolute -right-6 bottom-8 h-20 w-20 rounded-full bg-violet-500/30 blur-2xl"></div>

            <div className="relative mx-auto flex h-52 w-52 items-center justify-center rounded-full border border-white/20 bg-black/30 shadow-neon animate-float">
              <svg viewBox="0 0 300 220" className="h-44 w-44" aria-label="friendly female ai character" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <linearGradient id="charHair" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#8c49e8" />
                    <stop offset="100%" stopColor="#df6eff" />
                  </linearGradient>
                  <linearGradient id="charHoodie" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#5e2ea8" />
                    <stop offset="100%" stopColor="#8f4de6" />
                  </linearGradient>
                </defs>
                <ellipse cx="150" cy="203" rx="80" ry="10" fill="rgba(255,255,255,0.12)" />
                <circle cx="150" cy="90" r="56" fill="url(#charHair)" />
                <circle cx="150" cy="98" r="40" fill="#f7b7c8" />
                <path d="M104 89c4-26 22-41 47-41s43 15 47 41" stroke="#3d1f69" strokeWidth="12" strokeLinecap="round" />
                <circle cx="136" cy="98" r="4" fill="#28153e" />
                <circle cx="164" cy="98" r="4" fill="#28153e" />
                <path d="M140 116c4 5 16 5 20 0" stroke="#8d3f70" strokeWidth="3" strokeLinecap="round" />
                <circle cx="124" cy="106" r="5" fill="#ef9db2" fillOpacity="0.8" />
                <circle cx="176" cy="106" r="5" fill="#ef9db2" fillOpacity="0.8" />
                <path d="M87 202c4-37 27-64 63-64s59 27 63 64" fill="url(#charHoodie)" />
                <path d="M124 147c7 8 17 12 26 12s19-4 26-12" stroke="#f2d4ff" strokeOpacity="0.65" strokeWidth="3" strokeLinecap="round" />
              </svg>
            </div>

            <h3 className="mt-5 font-display text-xl text-white">Feeling a bit tired?</h3>
            <p className="mt-2 text-sm text-glow-100/80">I&apos;ve noticed you&apos;re low today. Let&apos;s try light stretches together!</p>
            <button type="button" className="mt-4 w-full rounded-full border border-fuchsia-200/40 bg-gradient-to-r from-violet-500/85 via-fuchsia-500/85 to-pink-500/80 px-4 py-2.5 text-sm font-semibold text-white shadow-neonStrong transition hover:scale-[1.02]">
              Start Session
            </button>
          </div>
        </aside>
      </section>

      <section className="mt-8 rounded-[1.8rem] border border-white/10 bg-white/[0.08] p-6 shadow-neon backdrop-blur-xl">
        <h2 className="font-display text-2xl text-white">Suggestions for you 💡</h2>

        <div className="mt-4 grid gap-4 md:grid-cols-3">
          <article className="rounded-2xl border border-cyan-300/30 bg-cyan-300/10 p-4 text-sm text-glow-50 shadow-neon transition hover:scale-[1.02]">
            Drink water
          </article>
          <article className="rounded-2xl border border-amber-300/30 bg-amber-300/10 p-4 text-sm text-glow-50 shadow-neon transition hover:scale-[1.02]">
            Avoid caffeine
          </article>
          <article className="rounded-2xl border border-violet-300/30 bg-violet-300/10 p-4 text-sm text-glow-50 shadow-neon transition hover:scale-[1.02]">
            Light yoga
          </article>
        </div>
      </section>
    </>
  );
};

const CycleContent = () => {
  const [userData, setUserData] = useState(null);
  const [selectedDay, setSelectedDay] = useState(new Date().getDate());
  const [logMessage, setLogMessage] = useState("");

  useEffect(() => {
    const data = localStorage.getItem("userData");
    if (data) {
      try {
        setUserData(JSON.parse(data));
      } catch {
        setUserData(null);
      }
    }
  }, []);

  const getCycleDay = (lastPeriodDate, cycleLength) => {
    const today = new Date();
    const lastDate = new Date(lastPeriodDate);

    today.setHours(0, 0, 0, 0);
    lastDate.setHours(0, 0, 0, 0);

    const diffDays = Math.floor((today - lastDate) / (1000 * 60 * 60 * 24));

    if (diffDays < 0) return 1;

    return (diffDays % cycleLength) + 1;
  };

  const cycleLength = Number(userData?.cycleLength) || 28;
  const cycleDay = userData?.lastPeriodDate ? getCycleDay(userData.lastPeriodDate, cycleLength) : 1;

  const today = useMemo(() => new Date(), []);
  const monthYear = useMemo(
    () => ({
      year: today.getFullYear(),
      month: today.getMonth(),
      todayDate: today.getDate(),
      label: today.toLocaleString(undefined, { month: "long", year: "numeric" }),
    }),
    [today],
  );

  const daysInMonth = useMemo(() => new Date(monthYear.year, monthYear.month + 1, 0).getDate(), [monthYear]);
  const firstDayOffset = useMemo(() => {
    const jsDay = new Date(monthYear.year, monthYear.month, 1).getDay();
    return (jsDay + 6) % 7;
  }, [monthYear]);

  const calendarDays = useMemo(() => Array.from({ length: daysInMonth }, (_, i) => i + 1), [daysInMonth]);

  const getDayType = (dayOffset) => {
    const raw = cycleDay + dayOffset;
    const pos = ((raw - 1) % 28 + 28) % 28 + 1;

    if (pos === 14) return "ovulation";
    if (pos <= 5) return "period";
    if (pos >= 12 && pos <= 16) return "fertile";
    return "normal";
  };

  const selectedOffset = selectedDay - monthYear.todayDate;
  const selectedType = getDayType(selectedOffset);

  const phase = useMemo(() => {
    if (cycleDay <= 5) {
      return {
        name: "Menstrual",
        description: "Your body is renewing. Prioritize rest and hydration.",
        mood: "Mood trend: calm and inward-focused",
        food: "Food suggestion: warm soups, iron-rich greens",
      };
    }

    if (cycleDay <= 13) {
      return {
        name: "Follicular",
        description: "Estrogen rises, so energy and focus can improve.",
        mood: "Mood trend: more social and upbeat",
        food: "Food suggestion: leafy salads, lean protein",
      };
    }

    if (cycleDay === 14) {
      return {
        name: "Ovulation",
        description: "Peak fertility window with stronger energy levels.",
        mood: "Mood trend: confident and energetic",
        food: "Food suggestion: omega-3s, fruits, and hydration",
      };
    }

    return {
      name: "Luteal",
      description: "Hormonal shifts may increase fatigue and sensitivity.",
      mood: "Mood trend: reflective and lower-energy",
      food: "Food suggestion: magnesium-rich foods, whole grains",
    };
  }, [cycleDay]);

  const irregularity = useMemo(() => {
    if (cycleLength >= 26 && cycleLength <= 32) {
      return {
        score: 92,
        label: "Normal",
        barClass: "from-emerald-400 to-teal-400",
        badgeClass: "border-emerald-300/40 bg-emerald-400/20 text-emerald-100",
      };
    }

    if (cycleLength >= 22 && cycleLength <= 35) {
      return {
        score: 67,
        label: "Slightly irregular",
        barClass: "from-amber-300 to-yellow-400",
        badgeClass: "border-amber-300/40 bg-amber-400/20 text-amber-100",
      };
    }

    return {
      score: 38,
      label: "Needs attention",
      barClass: "from-rose-400 to-pink-500",
      badgeClass: "border-rose-300/40 bg-rose-400/20 text-rose-100",
    };
  }, [cycleLength]);

  const patternText = useMemo(() => {
    const variance = cycleLength - 28;

    if (variance > 0) {
      return `Your cycle delayed by ${variance} day${variance === 1 ? "" : "s"} this month.`;
    }

    if (variance < 0) {
      const early = Math.abs(variance);
      return `Your cycle arrived ${early} day${early === 1 ? "" : "s"} earlier this month.`;
    }

    return "Your cycle timing stayed stable this month.";
  }, [cycleLength]);

  const sleepHours = toNumber(userData?.sleep ?? userData?.sleepHours, 7);
  const waterIntake = toNumber(userData?.water ?? userData?.waterIntake, 6);

  const lifestyleNotes = useMemo(() => {
    const notes = [];

    if (sleepHours < 6) {
      notes.push("Late sleeping patterns may affect your cycle.");
    }

    if (waterIntake < 5) {
      notes.push("Low hydration can worsen cramps.");
    }

    if (notes.length === 0) {
      notes.push("Your current sleep and hydration habits are supporting cycle stability.");
    }

    return notes;
  }, [sleepHours, waterIntake]);

  const handleLogSymptoms = () => {
    const selectedDate = new Date(monthYear.year, monthYear.month, selectedDay);
    const payload = {
      date: selectedDate.toISOString().slice(0, 10),
      day: selectedDay,
      cycleDay,
      dayType: selectedType,
      phase: phase.name,
      loggedAt: new Date().toISOString(),
    };

    let logs = [];
    try {
      const raw = localStorage.getItem("cycleLogs");
      const parsed = raw ? JSON.parse(raw) : [];
      logs = Array.isArray(parsed) ? parsed : [];
    } catch {
      logs = [];
    }

    localStorage.setItem("cycleLogs", JSON.stringify([payload, ...logs].slice(0, 120)));
    setLogMessage(`Saved for ${selectedDate.toLocaleDateString()}.`);
  };

  const weekDays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

  return (
    <div className="mt-6 space-y-6">
      <section className="rounded-[1.8rem] border border-fuchsia-300/30 bg-gradient-to-r from-violet-500/20 via-fuchsia-500/10 to-indigo-500/20 p-6 shadow-neon backdrop-blur-xl">
        <h2 className="font-display text-3xl text-white">Period Tracker</h2>
        <p className="mt-2 text-glow-100/85">Track your cycle patterns with intelligent phase and lifestyle insights.</p>
      </section>

      <section className="grid gap-6 xl:grid-cols-[2fr_1fr]">
        <article className="rounded-[1.8rem] border border-white/10 bg-white/[0.08] p-5 shadow-neon backdrop-blur-xl sm:p-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h3 className="font-display text-2xl text-white">Cycle Calendar 🌸</h3>
              <p className="mt-1 text-sm text-glow-100/80">{monthYear.label}</p>
            </div>

            <button
              type="button"
              onClick={handleLogSymptoms}
              className="rounded-full border border-fuchsia-200/40 bg-gradient-to-r from-violet-500/85 via-fuchsia-500/85 to-pink-500/85 px-4 py-2 text-sm font-semibold text-white shadow-neonStrong transition hover:scale-[1.02]"
            >
              Log Symptoms
            </button>
          </div>

          <div className="mt-5 grid grid-cols-7 gap-2 text-center text-[0.68rem] uppercase tracking-[0.14em] text-glow-200/70">
            {weekDays.map((day) => (
              <span key={day}>{day}</span>
            ))}
          </div>

          <div className="mt-3 grid grid-cols-7 gap-2">
            {Array.from({ length: firstDayOffset }).map((_, idx) => (
              <div key={`pad-${idx}`} className="h-12 rounded-xl" />
            ))}

            {calendarDays.map((day) => {
              const dayOffset = day - monthYear.todayDate;
              const type = getDayType(dayOffset);
              const isSelected = selectedDay === day;

              const dayTypeClass =
                type === "ovulation"
                  ? "border-pink-200/80 bg-pink-500 text-white shadow-neonStrong"
                  : type === "period"
                    ? "border-rose-200/60 bg-rose-500/35 text-rose-50 shadow-neon"
                    : type === "fertile"
                      ? "border-violet-200/60 bg-violet-500/35 text-violet-50 shadow-neon"
                      : "border-white/10 bg-black/25 text-glow-100/80";

              return (
                <button
                  key={day}
                  type="button"
                  onClick={() => setSelectedDay(day)}
                  className={`h-12 rounded-xl border text-sm font-semibold transition hover:scale-[1.03] ${dayTypeClass} ${isSelected ? "ring-2 ring-fuchsia-200/90 ring-offset-2 ring-offset-[#1a1227]" : ""}`}
                >
                  {day}
                </button>
              );
            })}
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-3 text-xs text-glow-100/75">
            <span className="inline-flex items-center gap-2">
              <span className="h-3 w-3 rounded-full bg-rose-400/80"></span>Period
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="h-3 w-3 rounded-full bg-violet-400/80"></span>Fertile
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="h-3 w-3 rounded-full bg-pink-500"></span>Ovulation
            </span>
          </div>

          {logMessage && <p className="mt-3 text-sm text-fuchsia-100/90">{logMessage}</p>}
        </article>

        <aside className="space-y-4">
          <article className="rounded-2xl border border-white/10 bg-white/[0.08] p-4 shadow-neon backdrop-blur-xl">
            <p className="text-xs uppercase tracking-[0.2em] text-glow-200/75">Current Day</p>
            <p className="mt-2 font-display text-3xl text-white">Day {cycleDay}</p>
            <p className="mt-1 text-sm text-glow-100/80">Selected date: {selectedDay}</p>
          </article>

          <article className="rounded-2xl border border-white/10 bg-white/[0.08] p-4 shadow-neon backdrop-blur-xl">
            <p className="text-xs uppercase tracking-[0.2em] text-glow-200/75">Current Phase</p>
            <h4 className="mt-2 text-lg font-semibold text-white">{phase.name} Phase 🌿</h4>
            <p className="mt-2 text-sm text-glow-100/85">{phase.description}</p>
            <p className="mt-2 text-sm text-glow-100/85">{phase.mood}</p>
            <p className="mt-1 text-sm text-glow-100/85">{phase.food}</p>
          </article>

          <article className="rounded-2xl border border-white/10 bg-white/[0.08] p-4 shadow-neon backdrop-blur-xl">
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs uppercase tracking-[0.2em] text-glow-200/75">Irregularity Score</p>
              <span className={`rounded-full border px-2 py-1 text-[0.68rem] font-semibold ${irregularity.badgeClass}`}>{irregularity.label}</span>
            </div>

            <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/10">
              <div className={`h-full rounded-full bg-gradient-to-r ${irregularity.barClass}`} style={{ width: `${irregularity.score}%` }}></div>
            </div>
            <p className="mt-2 text-sm text-glow-100/85">{irregularity.score}% stability window</p>
          </article>

          <article className="rounded-2xl border border-white/10 bg-white/[0.08] p-4 shadow-neon backdrop-blur-xl">
            <p className="text-xs uppercase tracking-[0.2em] text-glow-200/75">AI Health Assistant</p>
            <h4 className="mt-2 text-lg font-semibold text-white">Analyzing your cycle...</h4>
            <p className="mt-2 text-sm text-glow-100/85">Smart checks are tracking phase shifts, hydration impact, and energy trends.</p>
          </article>
        </aside>
      </section>

      <section className="grid gap-6 md:grid-cols-2">
        <article className="rounded-2xl border border-white/10 bg-white/[0.08] p-5 shadow-neon backdrop-blur-xl">
          <p className="text-xs uppercase tracking-[0.2em] text-glow-200/75">Pattern Detection</p>
          <p className="mt-3 text-base text-white">{patternText}</p>
          <p className="mt-2 text-sm text-glow-100/80">Cycle length baseline: {cycleLength} days.</p>
        </article>

        <article className="rounded-2xl border border-white/10 bg-white/[0.08] p-5 shadow-neon backdrop-blur-xl">
          <p className="text-xs uppercase tracking-[0.2em] text-glow-200/75">Lifestyle Impact</p>
          <div className="mt-3 space-y-2 text-sm text-glow-100/85">
            {lifestyleNotes.map((note) => (
              <p key={note}>{note}</p>
            ))}
          </div>
        </article>
      </section>
    </div>
  );
};

const VibeContent = () => {
  const [mood, setMood] = useState("Anxious");

  const moods = [
    { label: "Happy", emoji: "😊" },
    { label: "Sad", emoji: "😔" },
    { label: "Anxious", emoji: "😰" },
    { label: "Tired", emoji: "😴" },
  ];

  const vibeMessages = {
    Anxious: "It looks like you feel anxious mostly before your period. This is a common pattern influenced by progesterone shifts. Let's focus on calming activities today.",
    Sad: "Feeling low is okay. Focus on rest and self-care today. Gentle movement and warm meals can help stabilize your emotions.",
    Happy: "You're in a great mood! Keep the momentum going with mindful habits and uplifting routines.",
    Tired: "You seem low on energy. Prioritize rest and hydration to support recovery and hormonal balance.",
  };

  const dailyRituals = [
    { title: "Breathing exercise", subtitle: "5 min focus", icon: "✦" },
    { title: "Stretching", subtitle: "10 min session", icon: "✚" },
    { title: "Hydration reminder", subtitle: "4 glasses target", icon: "◉" },
  ];

  const moodBars = [
    { day: "Mon", value: 34 },
    { day: "Tue", value: 52 },
    { day: "Wed", value: 58 },
    { day: "Thu", value: 22 },
    { day: "Fri", value: 71 },
    { day: "Sat", value: 86 },
    { day: "Sun", value: 39 },
  ];

  return (
    <div className="mt-6 space-y-6">
      <div>
        <h1 className="font-display text-3xl text-white">Vibe & Wellbeing 🧘‍♀️</h1>
        <p className="mt-1 text-glow-200/80">Understand your mood and emotional patterns with AI-driven insights and mindful actions.</p>
      </div>

      <section className="grid gap-5 lg:grid-cols-[2fr_1fr]">
        <article className="glass-card rounded-[1.8rem] border border-white/10 bg-white/[0.08] p-6 shadow-neon backdrop-blur-xl">
          <h2 className="mb-4 text-xl font-semibold text-white">Current Vibe</h2>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {moods.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => setMood(item.label)}
                className={`rounded-2xl border p-4 text-center transition ${
                  mood === item.label
                    ? "border-fuchsia-200/70 bg-gradient-to-br from-violet-500/65 to-fuchsia-500/45 text-white shadow-neonStrong"
                    : "border-white/10 bg-white/5 text-glow-100 hover:border-violet-300/40 hover:bg-white/10"
                }`}
              >
                <p className="text-2xl">{item.emoji}</p>
                <p className="mt-2 text-sm font-medium">{item.label}</p>
              </button>
            ))}
          </div>
        </article>

        <aside className="space-y-3">
          <h3 className="px-1 text-sm font-semibold uppercase tracking-[0.2em] text-glow-200/75">Daily Rituals</h3>
          {dailyRituals.map((ritual) => (
            <div key={ritual.title} className="glass-card flex items-center gap-3 rounded-2xl border border-violet-300/25 bg-white/[0.08] p-4 shadow-neon backdrop-blur-xl">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-fuchsia-200/35 bg-fuchsia-500/20 text-sm text-fuchsia-100">{ritual.icon}</span>
              <div>
                <p className="text-sm font-semibold text-white">{ritual.title}</p>
                <p className="mt-0.5 text-xs text-glow-200/80">{ritual.subtitle}</p>
              </div>
            </div>
          ))}
        </aside>
      </section>

      <section className="glass-card relative overflow-hidden rounded-[1.8rem] border border-fuchsia-300/30 bg-gradient-to-r from-fuchsia-500/20 via-violet-500/15 to-indigo-500/20 p-5 shadow-neon backdrop-blur-xl">
        <div className="pointer-events-none absolute -right-8 top-1/2 h-24 w-24 -translate-y-1/2 rounded-full bg-fuchsia-400/20 blur-2xl"></div>
        <div className="relative flex items-start gap-4">
          <div className="flex h-11 w-11 items-center justify-center rounded-full border border-fuchsia-200/40 bg-fuchsia-500/25 text-xl">🧠</div>
          <div>
            <h2 className="text-xl font-semibold text-white">AI Vibe Check</h2>
            <p className="mt-2 text-glow-100/90">{vibeMessages[mood]}</p>
          </div>
        </div>
      </section>

      <section className="grid gap-6 md:grid-cols-2">
        <article className="glass-card relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.08] p-4 shadow-neon backdrop-blur-xl">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(255,255,255,0.14),_transparent_55%)]"></div>
          <div className="relative h-44 rounded-xl border border-white/10 bg-gradient-to-br from-slate-900 via-[#2c2143] to-[#1f1635] p-4">
            <p className="text-[0.68rem] uppercase tracking-[0.2em] text-cyan-200/80">Curated For You</p>
            <p className="mt-16 text-xl font-semibold text-white">Deep Calm Resonance</p>
            <p className="mt-1 text-xs text-glow-200/80">45 mins of ambient soundscapes for anxiety relief.</p>
          </div>
        </article>

        <article className="glass-card rounded-2xl border border-white/10 bg-white/[0.08] p-5 shadow-neon backdrop-blur-xl">
          <p className="text-4xl leading-none text-fuchsia-200/70">&quot;</p>
          <p className="mt-2 text-xl italic text-glow-50">The soul usually knows what to do to heal itself. The challenge is to silence the mind.</p>
          <p className="mt-5 text-sm font-semibold text-fuchsia-200/80">Caroline Myss</p>
        </article>
      </section>

      <section className="glass-card rounded-[1.8rem] border border-white/10 bg-white/[0.08] p-6 shadow-neon backdrop-blur-xl">
        <div className="flex items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-semibold text-white">Mood Fluctuations</h2>
            <p className="mt-1 text-xs text-glow-200/80">Weekly emotional tracking</p>
          </div>
          <div className="inline-flex items-center rounded-full border border-white/10 bg-black/25 p-1 text-xs">
            <span className="rounded-full px-3 py-1 text-glow-100/70">Daily</span>
            <span className="rounded-full bg-fuchsia-500/35 px-3 py-1 text-white">Weekly</span>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-7 items-end gap-3">
          {moodBars.map((bar, idx) => {
            const isActive = idx === 5;
            return (
              <div key={bar.day} className="flex flex-col items-center gap-2">
                <div className="flex h-40 w-full items-end justify-center rounded-2xl border border-white/10 bg-white/5 p-2">
                  <div
                    style={{ height: `${bar.value}%` }}
                    className={`w-full max-w-[44px] rounded-xl ${
                      isActive ? "bg-gradient-to-t from-cyan-400 via-violet-400 to-pink-400 shadow-neonStrong" : "bg-gradient-to-t from-violet-500/80 to-fuchsia-400/80"
                    }`}
                  ></div>
                </div>
                <span className={`text-xs ${isActive ? "text-cyan-200" : "text-glow-200/80"}`}>{bar.day}</span>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};

const AIHealthAssistant = () => {
  const [input, setInput] = useState("");
  const [response, setResponse] = useState("");
  const [userData, setUserData] = useState(null);

  useEffect(() => {
    const raw = localStorage.getItem("userData");
    if (!raw) return;

    try {
      setUserData(JSON.parse(raw));
    } catch {
      setUserData(null);
    }
  }, []);

  const generateResponse = () => {
    const normalized = input.toLowerCase();

    if (normalized.includes("cramps")) {
      return "Cramps can be linked to your cycle phase. Try hydration and light stretching 💜";
    }

    if (normalized.includes("fatigue")) {
      return "Low energy may be due to sleep or hormonal shifts. Prioritize rest 😴";
    }

    if (normalized.includes("cycle")) {
      return "Your cycle appears within a normal range. Keep tracking consistently 🌸";
    }

    return "Based on your data, maintain hydration and sleep balance for better health ✨";
  };

  const handleSubmit = () => {
    const res = generateResponse();
    setResponse(res);
  };

  const cycleDay = userData?.lastPeriodDate
    ? getCycleDay(userData.lastPeriodDate, Number(userData.cycleLength) || 28)
    : 2;

  const sleepHours = toNumber(userData?.sleep ?? userData?.sleepHours, 4.5);
  const intelligenceText =
    response ||
    `You are currently on Day ${cycleDay} of your cycle, and our sensors detected low sleep (${sleepHours.toFixed(1)}h) last night.`;

  return (
    <div className="mt-6 space-y-6">
      <div>
        <p className="text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-glow-200/70">AI-Powered Experience</p>
        <h1 className="mt-1 font-display text-4xl font-bold text-white sm:text-5xl">
          AI <span className="text-pink-400">Health Assistant</span>
        </h1>
        <p className="mt-2 text-glow-200/80">Your smart companion for daily health insights. Personalized, predictive, and private.</p>
      </div>

      <section className="glass-card rounded-[1.8rem] border border-white/10 bg-white/[0.08] p-6 shadow-neon backdrop-blur-xl">
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-xl font-semibold text-white">How are you feeling today?</h2>
          <div className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/10 text-fuchsia-100">✦</div>
        </div>

        <div className="mb-4 flex flex-wrap gap-3">
          {["cramps", "fatigue", "irregular cycle"].map((tag) => (
            <button
              key={tag}
              type="button"
              onClick={() => setInput(tag)}
              className="rounded-lg bg-white/10 px-3 py-1 text-sm text-glow-100 transition hover:bg-white/20"
            >
              {tag}
            </button>
          ))}
        </div>

        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Describe your symptoms or ask a specific question..."
          className="w-full rounded-xl border border-white/10 bg-white/10 p-3 text-glow-50 outline-none transition placeholder:text-glow-200/60 focus:border-fuchsia-300/50"
          rows={3}
        />

        <div className="mt-4 flex justify-end">
          <button
            type="button"
            onClick={handleSubmit}
            className="rounded-xl bg-gradient-to-r from-pink-500 to-purple-500 px-6 py-2 font-semibold text-white shadow-neonStrong transition hover:scale-[1.02]"
          >
            Get Insights ✨
          </button>
        </div>
      </section>

      <section className="glass-card rounded-[1.8rem] border border-white/10 bg-white/[0.08] p-5 shadow-neon backdrop-blur-xl">
        <p className="text-sm font-semibold text-cyan-300">GlowWell Intelligence</p>

        <div className="mt-4 grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
          <article className="rounded-2xl border border-fuchsia-300/20 bg-gradient-to-r from-violet-500/20 to-fuchsia-500/15 p-4">
            <p className="text-[0.68rem] uppercase tracking-[0.18em] text-glow-200/80">Smart analysis</p>
            <p className="mt-2 text-glow-50">{intelligenceText}</p>
          </article>

          <article className="rounded-2xl border border-white/10 bg-black/25 p-4">
            <p className="italic text-glow-100/85">"Your body is prioritizing hormonal stability. Low sleep increases inflammation markers, which is likely amplifying the fatigue and cramps you&apos;re experiencing."</p>
          </article>
        </div>

        <p className="mt-5 text-[0.68rem] uppercase tracking-[0.18em] text-glow-200/80">Recommended practices</p>

        <div className="mt-3 grid gap-4 md:grid-cols-3">
          <div className="rounded-2xl border border-white/10 bg-white/[0.06] p-4 text-center shadow-neon">
            <div className="mx-auto mb-2 flex h-8 w-8 items-center justify-center rounded-full border border-cyan-300/40 bg-cyan-400/20 text-cyan-100">✦</div>
            <p className="font-semibold text-white">Hydration</p>
            <p className="mt-1 text-xs text-glow-200/75">Reduce inflammation risk</p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/[0.06] p-4 text-center shadow-neon">
            <div className="mx-auto mb-2 flex h-8 w-8 items-center justify-center rounded-full border border-rose-300/40 bg-rose-400/20 text-rose-100">⚡</div>
            <p className="font-semibold text-white">Heat therapy</p>
            <p className="mt-1 text-xs text-glow-200/75">Relax uterine muscles</p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/[0.06] p-4 text-center shadow-neon">
            <div className="mx-auto mb-2 flex h-8 w-8 items-center justify-center rounded-full border border-violet-300/40 bg-violet-400/20 text-violet-100">☾</div>
            <p className="font-semibold text-white">Rest</p>
            <p className="mt-1 text-xs text-glow-200/75">Early sleep restores energy</p>
          </div>
        </div>

        <div className="mt-4 rounded-xl border border-rose-300/25 bg-rose-500/10 p-3">
          <p className="text-sm font-semibold text-rose-100">⚠ When to worry</p>
          <p className="mt-1 text-xs text-rose-100/80">If symptoms persist at this intensity for over 3 days, or do not improve with care, consult a healthcare professional.</p>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-[1.5fr_1fr]">
        <article className="glass-card rounded-2xl border border-white/10 bg-white/[0.08] p-4 shadow-neon backdrop-blur-xl">
          <p className="text-sm font-semibold text-white">Community Wisdom</p>
          <p className="mt-2 text-sm text-glow-200/80">85% of GlowWell users reported relief by combining Magnesium with Heat Therapy during big cramps.</p>
          <button type="button" className="mt-3 text-sm font-semibold text-cyan-300 transition hover:text-cyan-200">
            Explore Community →
          </button>
        </article>

        <article className="glass-card rounded-2xl border border-white/10 bg-white/[0.08] p-4 shadow-neon backdrop-blur-xl">
          <p className="text-sm font-semibold text-violet-200">Did you know?</p>
          <p className="mt-2 text-sm text-glow-200/80">Serotonin levels drop like 7-10 days before periods, which can affect mood.</p>
        </article>
      </section>
    </div>
  );
};

export default function Dashboard() {
  const [userData, setUserData] = useState(null);
  const [activeTab, setActiveTab] = useState("sanctuary");

  useEffect(() => {
    const local = localStorage.getItem("userData");
    if (local) {
      try {
        setUserData(JSON.parse(local));
      } catch {
        setUserData(null);
      }
    }

    const fetchData = async () => {
      try {
        const remote = await fetchUserData();
        if (remote) {
          setUserData(remote);
        }
      } catch {
        // Keep using local cache when Firebase is unavailable.
      }
    };

    void fetchData();
  }, []);

  const [water, setWater] = useState(userData?.water || 3);
  const [sleep, setSleep] = useState(userData?.sleep || 5);
  const [steps, setSteps] = useState(userData?.steps || 2000);

  useEffect(() => {
    if (!userData) return;

    setWater(toNumber(userData?.water ?? userData?.waterIntake, 3));
    setSleep(toNumber(userData?.sleep ?? userData?.sleepHours, 5));
    setSteps(toNumber(userData?.steps, 2000));
  }, [userData]);

  const cycleDay = userData?.lastPeriodDate
    ? getCycleDay(userData.lastPeriodDate, Number(userData.cycleLength) || 28)
    : 1;

  const displayName = userData?.name || "User";

  const insight = useMemo(() => {
    return userData
      ? generateInsight({
          sleep,
          water,
          steps,
          cycleDay,
        })
      : "Loading...";
  }, [userData, sleep, water, steps, cycleDay]);

  const score = useMemo(() => {
    return Math.min(100, Math.floor((sleep / 8 + water / 8 + steps / 10000) * 33));
  }, [sleep, water, steps]);

  const scoreDegrees = (score / 100) * 360;
  const waterProgress = clamp((water / 8) * 100, 0, 100);
  const sleepProgress = clamp((sleep / 8) * 100, 0, 100);
  const stepsProgress = clamp((steps / 10000) * 100, 0, 100);

  return (
    <div className="relative min-h-screen overflow-hidden text-glow-50">
      <div className="pointer-events-none fixed inset-0 -z-20 grid-overlay opacity-30"></div>

      <div className="pointer-events-none fixed -z-10 inset-0 overflow-hidden">
        <div className="absolute -top-24 -left-12 h-72 w-72 rounded-full bg-fuchsia-500/25 blur-3xl animate-float"></div>
        <div className="absolute top-1/4 -right-20 h-80 w-80 rounded-full bg-violet-500/20 blur-3xl animate-float" style={{ animationDelay: "1s" }}></div>
        <div className="absolute -bottom-16 left-1/3 h-72 w-72 rounded-full bg-blue-500/20 blur-3xl animate-float" style={{ animationDelay: "2s" }}></div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <aside className="rounded-[2rem] border border-white/10 bg-white/[0.08] p-5 shadow-neon backdrop-blur-xl lg:fixed lg:bottom-6 lg:left-8 lg:top-6 lg:w-[260px] lg:p-6">
          <div>
            <h2 className="font-display text-2xl text-white">GlowWell 💜</h2>
            <p className="mt-1 text-xs uppercase tracking-[0.2em] text-glow-200/75">Health companion</p>
          </div>

          <div className="mt-6 rounded-2xl border border-white/10 bg-black/20 p-4">
            <p className="text-sm font-semibold text-white">{displayName}</p>
            <p className="mt-1 text-sm text-glow-100/80">Day {cycleDay} of cycle</p>
          </div>

          <nav className="mt-6 grid gap-2 text-sm font-medium">
            <button
              type="button"
              onClick={() => setActiveTab("sanctuary")}
              className={
                activeTab === "sanctuary"
                  ? "rounded-xl border border-fuchsia-300/40 bg-fuchsia-400/20 px-4 py-2 text-left text-white shadow-neon transition"
                  : "rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-left text-glow-100/80 transition hover:border-violet-300/40 hover:bg-violet-400/10"
              }
            >
              Sanctuary
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("cycle")}
              className={
                activeTab === "cycle"
                  ? "rounded-xl border border-fuchsia-300/40 bg-fuchsia-400/20 px-4 py-2 text-left text-white shadow-neon transition"
                  : "rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-left text-glow-100/80 transition hover:border-violet-300/40 hover:bg-violet-400/10"
              }
            >
              Cycle
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("vibe")}
              className={
                activeTab === "vibe"
                  ? "rounded-xl border border-fuchsia-300/40 bg-fuchsia-400/20 px-4 py-2 text-left text-white shadow-neon transition"
                  : "rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-left text-glow-100/80 transition hover:border-violet-300/40 hover:bg-violet-400/10"
              }
            >
              Vibe & Wellbeing
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("ai")}
              className={
                activeTab === "ai"
                  ? "rounded-xl border border-fuchsia-300/40 bg-fuchsia-400/20 px-4 py-2 text-left text-white shadow-neon transition"
                  : "rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-left text-glow-100/80 transition hover:border-violet-300/40 hover:bg-violet-400/10"
              }
            >
              AI Health Assistant
            </button>
          </nav>

          <button type="button" className="mt-6 w-full rounded-full border border-fuchsia-200/35 bg-gradient-to-r from-violet-500/85 via-fuchsia-500/80 to-pink-500/80 px-4 py-2.5 text-sm font-semibold text-white shadow-neonStrong transition hover:scale-[1.02]">
            Log Symptoms
          </button>
        </aside>

        <main className="mt-6 lg:ml-[290px] lg:mt-0">
          <header className="rounded-[1.8rem] border border-white/10 bg-white/[0.08] p-4 shadow-neon backdrop-blur-xl sm:p-5">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="relative w-full sm:max-w-md">
                <input
                  type="text"
                  placeholder="Search insights, tips, symptoms..."
                  className="w-full rounded-2xl border border-white/10 bg-black/20 px-4 py-2.5 text-sm text-glow-100 outline-none transition placeholder:text-glow-200/50 focus:border-fuchsia-300/50 focus:shadow-neon"
                />
              </div>

              <div className="flex items-center gap-3 self-end sm:self-auto">
                <button type="button" className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/10 text-lg transition hover:scale-105 hover:border-fuchsia-300/50 hover:shadow-neon">
                  🔔
                </button>
                <div className="flex h-10 w-10 items-center justify-center rounded-full border border-fuchsia-300/40 bg-gradient-to-br from-violet-400 to-fuchsia-400 text-sm font-bold text-white shadow-neon">
                  {(displayName?.[0] || "A").toUpperCase()}
                </div>
              </div>
            </div>
          </header>

          {activeTab === "sanctuary" && (
            <SanctuaryContent
              displayName={displayName}
              cycleDay={cycleDay}
              insight={insight}
              score={score}
              scoreDegrees={scoreDegrees}
              water={water}
              sleep={sleep}
              steps={steps}
              waterProgress={waterProgress}
              sleepProgress={sleepProgress}
              stepsProgress={stepsProgress}
              setWater={setWater}
              setSleep={setSleep}
              setSteps={setSteps}
            />
          )}

          {activeTab === "cycle" && <CycleContent />}
          {activeTab === "vibe" && <VibeContent />}
          {activeTab === "ai" && <AIHealthAssistant />}
        </main>
      </div>
    </div>
  );
}
