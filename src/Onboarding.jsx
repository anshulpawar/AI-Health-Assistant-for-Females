import { useState } from "react";
import { doc, setDoc } from "firebase/firestore";
import { useNavigate } from "react-router-dom";
import { db } from "./firebase";

const saveUserData = async (formData) => {
  try {
    await setDoc(doc(db, "users", "demoUser"), formData);
    console.log("Data written successfully ✅");
  } catch (error) {
    console.error("Error writing data ❌", error);
  }
};

const formatDate = (dateStr) => {
  const [day, month, year] = dateStr.split("-");
  return `${year}-${month}-${day}`;
};

const normalizeDateToISO = (dateStr) => {
  if (!dateStr) return "";

  if (/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) {
    return dateStr;
  }

  if (/^\d{2}-\d{2}-\d{4}$/.test(dateStr)) {
    return formatDate(dateStr);
  }

  const parsed = new Date(dateStr);
  if (!Number.isNaN(parsed.getTime())) {
    return parsed.toISOString().slice(0, 10);
  }

  return dateStr;
};

const messages = [
  "Hi! Let\'s get to know you 💜",
  "Your cycle helps me understand you better 🌸",
  "Tell me about your daily habits 🌿",
  "I\'m here for you 💜",
];

const activityLevels = ["Low", "Medium", "High"];
const concernOptions = ["PCOS", "Irregular periods", "Acne", "Mood swings", "Fatigue"];

function CharacterMood({ step }) {
  const moods = {
    1: { title: "smiling", emoji: "😊", mouth: "M56 76c6 6 16 6 22 0" },
    2: { title: "calm", emoji: "🌸", mouth: "M56 76c7 2 15 2 22 0" },
    3: { title: "thinking", emoji: "🤔", mouth: "M56 78h22" },
    4: { title: "supportive", emoji: "💜", mouth: "M54 75c8 8 18 8 26 0" },
  };

  const mood = moods[step] ?? moods[1];

  return (
    <div className="relative flex flex-col items-center rounded-[1.6rem] border border-white/10 bg-black/30 p-5 shadow-softCard backdrop-blur-xl animate-fadeUp">
      <div className="pointer-events-none absolute -left-6 top-8 h-16 w-16 rounded-full bg-fuchsia-500/30 blur-2xl"></div>
      <div className="pointer-events-none absolute -right-6 bottom-6 h-16 w-16 rounded-full bg-violet-500/35 blur-2xl"></div>

      <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-glow-300/35 bg-glow-500/15 px-3 py-1 text-xs uppercase tracking-[0.2em] text-glow-100/85">
        <span>{mood.emoji}</span>
        {mood.title}
      </div>

      <div className="relative flex h-48 w-48 items-center justify-center">
        <div className="absolute inset-0 rounded-full bg-fuchsia-400/20 blur-2xl"></div>
        <div className="relative h-44 w-44 rounded-full border border-white/15 bg-black/50 p-3 shadow-neon animate-float">
          <div className="absolute inset-3 rounded-full border-4 border-glow-400/25"></div>
          <div className="absolute inset-3 rounded-full border-4 border-transparent border-t-fuchsia-300 border-r-violet-300 animate-spinSlow"></div>

          <div className="relative z-10 flex h-full w-full items-center justify-center rounded-full bg-gradient-to-br from-[#2a1240] via-[#261334] to-[#160b21]">
            <svg width="96" height="96" viewBox="0 0 96 96" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="onboarding avatar">
              <circle cx="48" cy="48" r="46" fill="url(#onboardFaceBg)" />
              <ellipse cx="48" cy="56" rx="22" ry="18" fill="#F4B3C2" />
              <path d="M29 47C29 35.9543 37.9543 27 49 27H50C61.0457 27 70 35.9543 70 47V53H29V47Z" fill="#3E1D67" />
              <circle cx="40" cy="56" r="2.8" fill="#2A173D" />
              <circle cx="56" cy="56" r="2.8" fill="#2A173D" />
              <path d={mood.mouth} stroke="#8B3A66" strokeWidth="2.8" strokeLinecap="round" />
              <circle cx="34" cy="60" r="3" fill="#EF9DB0" fillOpacity="0.8" />
              <circle cx="62" cy="60" r="3" fill="#EF9DB0" fillOpacity="0.8" />
              <defs>
                <linearGradient id="onboardFaceBg" x1="48" y1="2" x2="48" y2="94" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#B16BFF" />
                  <stop offset="1" stopColor="#6E2DC1" />
                </linearGradient>
              </defs>
            </svg>
          </div>
        </div>
      </div>

      <p className="mt-4 max-w-xs text-center text-sm text-glow-100/85">{messages[step - 1]}</p>
    </div>
  );
}

export default function Onboarding() {
  const navigate = useNavigate();

  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: "",
    age: "",
    lastPeriodDate: "",
    cycleLength: "",
    sleepHours: "",
    waterIntake: "",
    sleep: "",
    water: "",
    activityLevel: "",
    concerns: [],
  });

  const handleInputChange = (field, value) => {
    setFormData((prev) => {
      const next = { ...prev, [field]: value };

      if (field === "sleepHours") {
        next.sleep = value;
      }

      if (field === "waterIntake") {
        next.water = value;
      }

      return next;
    });
  };

  const toggleConcern = (concern) => {
    setFormData((prev) => {
      const exists = prev.concerns.includes(concern);
      return {
        ...prev,
        concerns: exists ? prev.concerns.filter((item) => item !== concern) : [...prev.concerns, concern],
      };
    });
  };

  const goNext = () => {
    setStep((prev) => Math.min(4, prev + 1));
  };

  const goBack = () => {
    setStep((prev) => Math.max(1, prev - 1));
  };

  const handleFinish = () => {
    const payload = {
      ...formData,
      lastPeriodDate: normalizeDateToISO(formData.lastPeriodDate),
    };

    localStorage.setItem("userData", JSON.stringify(payload));
    navigate("/dashboard");

    // Keep Firebase sync in background so routing is never blocked.
    void saveUserData(payload);
  };

  return (
    <div className="relative min-h-screen overflow-hidden px-5 py-10 text-glow-50 sm:px-8">
      <div className="pointer-events-none fixed inset-0 -z-20 grid-overlay opacity-25"></div>
      <div className="pointer-events-none fixed -z-10 inset-0 overflow-hidden">
        <div className="absolute -top-24 -left-12 h-72 w-72 rounded-full bg-fuchsia-500/25 blur-3xl animate-float"></div>
        <div className="absolute top-1/4 -right-20 h-80 w-80 rounded-full bg-violet-500/20 blur-3xl animate-float" style={{ animationDelay: "1s" }}></div>
        <div className="absolute -bottom-16 left-1/3 h-72 w-72 rounded-full bg-purple-500/25 blur-3xl animate-float" style={{ animationDelay: "2s" }}></div>
      </div>

      <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-center gap-8">
        <div className="w-full max-w-4xl rounded-[2rem] border border-white/10 bg-black/25 p-4 shadow-softCard backdrop-blur-xl sm:p-6 animate-fadeUp">
          <div className="mb-3 flex items-center justify-between text-xs uppercase tracking-[0.2em] text-glow-200/70">
            <span>Onboarding</span>
            <span>Step {step} of 4</span>
          </div>

          <div className="grid grid-cols-4 gap-2">
            {[1, 2, 3, 4].map((index) => {
              const active = step >= index;
              return (
                <div key={index} className={`h-2 rounded-full transition ${active ? "bg-gradient-to-r from-violet-400 to-fuchsia-300 shadow-neon" : "bg-white/10"}`}></div>
              );
            })}
          </div>
        </div>

        <div className="grid w-full max-w-6xl gap-7 lg:grid-cols-[0.9fr_1.1fr]">
          <CharacterMood step={step} />

          <div className="rounded-[1.8rem] border border-white/10 bg-black/25 p-5 shadow-softCard backdrop-blur-xl sm:p-7 animate-fadeUp">
            <div key={step} className="animate-fadeUp">
              {step === 1 && (
                <section>
                  <h2 className="font-display text-3xl text-white sm:text-4xl">Let&apos;s get to know you 💜</h2>
                  <div className="mt-6 space-y-4">
                    <label className="block">
                      <span className="mb-2 block text-sm text-glow-100/80">Name</span>
                      <input
                        type="text"
                        value={formData.name}
                        onChange={(e) => handleInputChange("name", e.target.value)}
                        placeholder="Enter your name"
                        className="w-full rounded-2xl border border-white/15 bg-white/5 px-4 py-3 text-glow-50 outline-none transition focus:border-fuchsia-300/70 focus:shadow-neon"
                      />
                    </label>

                    <label className="block">
                      <span className="mb-2 block text-sm text-glow-100/80">Age (optional)</span>
                      <input
                        type="number"
                        value={formData.age}
                        onChange={(e) => handleInputChange("age", e.target.value)}
                        placeholder="Enter your age"
                        className="w-full rounded-2xl border border-white/15 bg-white/5 px-4 py-3 text-glow-50 outline-none transition focus:border-fuchsia-300/70 focus:shadow-neon"
                      />
                    </label>
                  </div>
                </section>
              )}

              {step === 2 && (
                <section>
                  <h2 className="font-display text-3xl text-white sm:text-4xl">Your cycle info 🌸</h2>
                  <div className="mt-6 space-y-4">
                    <label className="block">
                      <span className="mb-2 block text-sm text-glow-100/80">Last period date</span>
                      <input
                        type="date"
                        value={formData.lastPeriodDate}
                        onChange={(e) => handleInputChange("lastPeriodDate", e.target.value)}
                        className="w-full rounded-2xl border border-white/15 bg-white/5 px-4 py-3 text-glow-50 outline-none transition focus:border-fuchsia-300/70 focus:shadow-neon"
                      />
                    </label>

                    <label className="block">
                      <span className="mb-2 block text-sm text-glow-100/80">Cycle length (days)</span>
                      <input
                        type="number"
                        value={formData.cycleLength}
                        onChange={(e) => handleInputChange("cycleLength", e.target.value)}
                        placeholder="e.g. 28"
                        className="w-full rounded-2xl border border-white/15 bg-white/5 px-4 py-3 text-glow-50 outline-none transition focus:border-fuchsia-300/70 focus:shadow-neon"
                      />
                    </label>
                  </div>
                </section>
              )}

              {step === 3 && (
                <section>
                  <h2 className="font-display text-3xl text-white sm:text-4xl">Your daily habits 🌿</h2>
                  <div className="mt-6 space-y-4">
                    <label className="block">
                      <span className="mb-2 block text-sm text-glow-100/80">Sleep hours</span>
                      <input
                        type="number"
                        step="0.5"
                        value={formData.sleepHours}
                        onChange={(e) => handleInputChange("sleepHours", e.target.value)}
                        placeholder="e.g. 7.5"
                        className="w-full rounded-2xl border border-white/15 bg-white/5 px-4 py-3 text-glow-50 outline-none transition focus:border-fuchsia-300/70 focus:shadow-neon"
                      />
                    </label>

                    <label className="block">
                      <span className="mb-2 block text-sm text-glow-100/80">Water intake (glasses/day)</span>
                      <input
                        type="number"
                        value={formData.waterIntake}
                        onChange={(e) => handleInputChange("waterIntake", e.target.value)}
                        placeholder="e.g. 8"
                        className="w-full rounded-2xl border border-white/15 bg-white/5 px-4 py-3 text-glow-50 outline-none transition focus:border-fuchsia-300/70 focus:shadow-neon"
                      />
                    </label>

                    <div>
                      <span className="mb-2 block text-sm text-glow-100/80">Activity level</span>
                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                        {activityLevels.map((level) => {
                          const active = formData.activityLevel === level;
                          return (
                            <button
                              type="button"
                              key={level}
                              onClick={() => handleInputChange("activityLevel", level)}
                              className={`rounded-2xl border px-4 py-2.5 text-sm font-semibold transition ${
                                active
                                  ? "border-fuchsia-300/70 bg-fuchsia-400/20 text-glow-50 shadow-neon"
                                  : "border-white/15 bg-white/5 text-glow-100/85 hover:border-violet-300/50"
                              }`}
                            >
                              {level}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </section>
              )}

              {step === 4 && (
                <section>
                  <h2 className="font-display text-3xl text-white sm:text-4xl">What concerns you most? ⭐</h2>
                  <p className="mt-3 text-sm text-glow-100/75">Select all that apply. We will personalize your wellness journey.</p>

                  <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {concernOptions.map((concern) => {
                      const selected = formData.concerns.includes(concern);
                      return (
                        <button
                          type="button"
                          key={concern}
                          onClick={() => toggleConcern(concern)}
                          className={`rounded-2xl border px-4 py-3 text-left text-sm font-semibold transition ${
                            selected
                              ? "border-fuchsia-300/70 bg-fuchsia-400/20 text-glow-50 shadow-neon"
                              : "border-white/15 bg-white/5 text-glow-100/85 hover:border-violet-300/50"
                          }`}
                        >
                          {concern}
                        </button>
                      );
                    })}
                  </div>
                </section>
              )}
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-5">
              <button
                type="button"
                onClick={goBack}
                disabled={step === 1}
                className="rounded-full border border-white/20 bg-white/5 px-6 py-2.5 text-sm font-semibold text-glow-100 transition hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Back
              </button>

              {step < 4 ? (
                <button
                  type="button"
                  onClick={goNext}
                  className="rounded-full bg-gradient-to-r from-violet-500 via-fuchsia-500 to-pink-400 px-7 py-2.5 text-sm font-semibold text-white shadow-neonStrong transition hover:-translate-y-0.5"
                >
                  Next
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleFinish}
                  className="rounded-full bg-gradient-to-r from-violet-500 via-fuchsia-500 to-pink-400 px-7 py-2.5 text-sm font-semibold text-white shadow-neonStrong transition hover:-translate-y-0.5"
                >
                  Finish
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
