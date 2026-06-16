import React, { useState } from "react";
import { BookOpen, Key, Wifi, Award, Server, Cpu, Cloud, Compass, FileCode2, Play } from "lucide-react";

export default function AcademyGuide() {
  const [activeLesson, setActiveLesson] = useState<string>("lesson1");

  const LESSONS = [
    {
      id: "lesson1",
      icon: <Server className="h-5 w-5 text-amber-400 shrink-0" />,
      title: "What is an 'Infinity Fee' Stack?",
      tagline: "How to host and store data for $0.00, forever.",
    },
    {
      id: "lesson2",
      icon: <Cpu className="h-5 w-5 text-blue-400 shrink-0" />,
      title: "How LocalStorage Keeps Your Data",
      tagline: "No servers, no SQL tables—just simple client keys.",
    },
    {
      id: "lesson3",
      icon: <FileCode2 className="h-5 w-5 text-emerald-400 shrink-0" />,
      title: "React Component Math & Pacing",
      tagline: "Calculating 'connections needed per day' in live code.",
    },
    {
      id: "lesson4",
      icon: <Compass className="h-5 w-5 text-purple-400 shrink-0" />,
      title: "How to Deploy Live (For Free!)",
      tagline: "Launch your custom website to the team in 3 minutes.",
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-4 select-none">
      
      {/* Lesson Navigation sidebar */}
      <div className="lg:col-span-1 space-y-3">
        <div className="rounded-2xl border border-slate-850 bg-slate-900/40 p-5">
          <div className="flex items-center gap-1.5 text-white">
            <BookOpen className="h-5 w-5 text-amber-400" />
            <h3 className="font-sans text-sm font-black uppercase tracking-wider text-slate-300">
              Dev Academy 🎓
            </h3>
          </div>
          <p className="mt-2 text-xs text-slate-400 leading-relaxed">
            Welcome to coding, friend! We were all beginners once. Click on a lesson to learn how the magic works.
          </p>
        </div>

        <div className="flex flex-col gap-1.5">
          {LESSONS.map((lesson) => (
            <button
              key={lesson.id}
              onClick={() => setActiveLesson(lesson.id)}
              className={`flex items-start gap-4 rounded-2xl border p-4 text-left transition-all duration-200 cursor-pointer ${
                activeLesson === lesson.id
                  ? "border-amber-400/40 bg-slate-900/60 shadow-lg"
                  : "border-slate-900 bg-slate-950/40 hover:border-slate-800 hover:bg-slate-950"
              }`}
            >
              <div className="mt-0.5">{lesson.icon}</div>
              <div className="min-w-0">
                <span className="block text-sm font-bold text-white leading-tight">
                  {lesson.title}
                </span>
                <span className="block text-xs text-slate-500 truncate mt-1">
                  {lesson.tagline}
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lesson Content Viewer */}
      <div className="lg:col-span-3">
        <div className="rounded-2xl border border-slate-850 bg-slate-950/40 p-6 backdrop-blur-md lg:p-8">
          
          {/* Lesson 1: Infinity Fee explaining */}
          {activeLesson === "lesson1" && (
            <div className="space-y-6 animate-[fadeInUp_0.2s_ease-out]">
              <div>
                <span className="rounded-full bg-amber-400/15 px-3 py-1 text-xs font-bold text-amber-400">
                  Lesson 1 of 4
                </span>
                <h3 className="mt-3 font-sans text-2xl font-black text-white">
                  The Secrets of the "Infinity Fee" Stack
                </h3>
                <p className="mt-2 text-sm text-slate-400 leading-relaxed">
                  When you are starting out, complex web hosting bills, database licenses, and subscriptions look scary. 
                  An <strong>"Infinity Fee" Stack</strong> means writing self-contained code that is hosted to customers 
                  for 100% free with no servers or backend maintenance bills.
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-slate-900 bg-slate-900/20 p-4">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-400/10 text-amber-400 font-bold">
                    $0
                  </div>
                  <h4 className="mt-3 text-sm font-bold text-white">Free Dynamic Storage</h4>
                  <p className="mt-1 text-xs text-slate-400 leading-relaxed">
                    Instead of a SQL server costing $15/month, we store records directly inside the client's web browser 
                    using browser standard API caches.
                  </p>
                </div>

                <div className="rounded-xl border border-slate-900 bg-slate-900/20 p-4">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-pink-400/10 text-pink-400 font-bold">
                    $0
                  </div>
                  <h4 className="mt-3 text-sm font-bold text-white">Free Global Hosting</h4>
                  <p className="mt-1 text-xs text-slate-400 leading-relaxed">
                    Modern services compile React static assets and serve them globally from high-speed Content Delivery Networks (CDNs) for nothing.
                  </p>
                </div>
              </div>

              <div className="rounded-xl border border-slate-900 bg-slate-900/40 p-5 space-y-3">
                <h4 className="text-sm font-bold text-white flex items-center gap-1">
                  <Key className="h-4 w-4 text-amber-400 shrink-0" />
                  Understanding Content & Static Structure
                </h4>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Typically, dynamic websites fetch data through slow databases. Our application stores a initial template of competitors 
                  inside our files, and merges them with user edits. This makes the page load in milliseconds!
                </p>
              </div>
            </div>
          )}

          {/* Lesson 2: LocalStorage */}
          {activeLesson === "lesson2" && (
            <div className="space-y-6 animate-[fadeInUp_0.2s_ease-out]">
              <div>
                <span className="rounded-full bg-blue-400/15 px-3 py-1 text-xs font-bold text-blue-400">
                  Lesson 2 of 4
                </span>
                <h3 className="mt-3 font-sans text-2xl font-black text-white">
                  How LocalStorage Keeps Your Data Saved
                </h3>
                <p className="mt-2 text-sm text-slate-400 leading-relaxed">
                  The client browser provides a mini safe storage unit called <code>localStorage</code>. It keeps keys and strings 
                  even when users exit or refresh their chrome tabs!
                </p>
              </div>

              <div className="space-y-3">
                <h4 className="text-sm font-bold text-white">How it works in this application:</h4>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Inside <code>src/App.tsx</code>, we use a React hook called <code>useEffect</code> that triggers every time 
                  our staff array changes, writing the new list to disk.
                </p>

                {/* Micro code snippet visualization */}
                <div className="rounded-xl border border-slate-900 bg-slate-950 p-4 font-mono text-xs text-emerald-400 overflow-x-auto leading-relaxed">
                  <div>
                    <span className="text-slate-500">// Read from disk on app boot</span>
                  </div>
                  <div>
                    <span className="text-purple-400">const</span> saved = localStorage.getItem(<span className="text-amber-300">"key"</span>);
                  </div>
                  <div className="mt-2">
                    <span className="text-slate-500">// Write to disk when counts increase</span>
                  </div>
                  <div>
                    localStorage.setItem(<span className="text-amber-300">"key"</span>, JSON.stringify(staffList));
                  </div>
                </div>
              </div>

              <div className="rounded-xl border border-emerald-500/10 bg-emerald-500/[0.02] p-4 text-xs text-slate-400 leading-relaxed">
                <strong className="text-emerald-400 block mb-1">💡 Super Tip:</strong>
                This means whoever modifies the scores in your branch on their smartphone owns that localized dataset.
                To sync scores across multiple staff screens worldwide, managers can easily set up our integrated Firebase skill which hooks this exact data hook with live firestore sync!
              </div>
            </div>
          )}

          {/* Lesson 3: code maths */}
          {activeLesson === "lesson3" && (
            <div className="space-y-6 animate-[fadeInUp_0.2s_ease-out]">
              <div>
                <span className="rounded-full bg-emerald-400/15 px-3 py-1 text-xs font-bold text-emerald-400">
                  Lesson 3 of 4
                </span>
                <h3 className="mt-3 font-sans text-2xl font-black text-white">
                  Dynamic Sales Pacing Calculations
                </h3>
                <p className="mt-2 text-sm text-slate-400 leading-relaxed">
                  Your team wants to know: <em>"How many postpaid connections do I need per day to achieve 60 before the deadline?"</em>
                  Let's dissect the exact math we coded inside the algorithm:
                </p>
              </div>

              <div className="relative border-l-2 border-slate-800 pl-4 space-y-4">
                <div>
                  <h4 className="text-sm font-bold text-white">1. Find Days Left</h4>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    We evaluate the target competition end date and convert it from strings to days. If today is June 15, and the competition ends on June 18, we calculate 3 days remaining.
                  </p>
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white">2. Connections Remaining</h4>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    We subtract current connection count from 60 (e.g. 60 - 45 = 15 connections remaining).
                  </p>
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white">3. Pacing Velocity formula</h4>
                  <p className="text-xs text-slate-400 font-semibold text-amber-400">
                    Pacing = (Connections Remaining) / (Days Left)
                  </p>
                  <p className="text-xs text-slate-400 leading-relaxed mt-1">
                    Dividing 15 needed connections by 3 days tells the dashboard that the agent needs exactly <strong>5.0 connections per day</strong> to qualify!
                  </p>
                </div>
              </div>

              {/* Code Math box */}
              <div className="rounded-xl border border-slate-900 bg-slate-900/40 p-4 font-mono text-xs text-slate-300">
                <span className="text-slate-500">// JavaScript implementation:</span>
                <p className="mt-1">
                  <span className="text-purple-400">function</span> <span className="text-blue-400">pacing</span>(count, target, days) &#123;
                </p>
                <p className="pl-4">
                  <span className="text-purple-400">const</span> diff = target - count;
                </p>
                <p className="pl-4">
                  <span className="text-purple-400">return</span> diff &lt;= 0 ? 0 : Math.ceil((diff / days) * 10) / 10;
                </p>
                <p>&#125;</p>
              </div>
            </div>
          )}

          {/* Lesson 4: Free deployment */}
          {activeLesson === "lesson4" && (
            <div className="space-y-6 animate-[fadeInUp_0.2s_ease-out]">
              <div>
                <span className="rounded-full bg-purple-400/15 px-3 py-1 text-xs font-bold text-purple-400">
                  Lesson 4 of 4
                </span>
                <h3 className="mt-3 font-sans text-2xl font-black text-white">
                  Deploy to Your Company (For Free!)
                </h3>
                <p className="mt-2 text-sm text-slate-400 leading-relaxed">
                  Once your website is verified inside the AI Studio simulator, posting it online for your active staff takes less than 3 minutes. Here are the 2 easiest providers:
                </p>
              </div>

              <div className="space-y-4">
                <div className="rounded-xl border border-slate-900 bg-slate-900/20 p-4 flex items-start gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-teal-400/10 text-teal-400 font-bold shrink-0">
                    N
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white">Deploy on Netlify (Easiest)</h4>
                    <ul className="mt-1 list-disc list-inside text-xs text-slate-400 space-y-1">
                      <li>Configure your production build (runs <code>npm run build</code>)</li>
                      <li>Export or download your code directory as a ZIP file.</li>
                      <li>Drag and drop the folder into the Netlify Dashboard.</li>
                      <li>Receive a live link (e.g. <code>https://softlogic-star-performers.netlify.app</code>)!</li>
                    </ul>
                  </div>
                </div>

                <div className="rounded-xl border border-slate-900 bg-slate-900/20 p-4 flex items-start gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-100/10 text-white font-bold shrink-0">
                    ▲
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white">Deploy on Vercel</h4>
                    <ul className="mt-1 list-disc list-inside text-xs text-slate-400 space-y-1">
                      <li>Create a free Vercel developer account.</li>
                      <li>Push your repository to GitHub.</li>
                      <li>Connect GitHub to Vercel, and click "Deploy".</li>
                      <li>Every edit you push to GitHub updates the living website instantly!</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="rounded-xl border border-amber-400/20 bg-amber-400/5 p-4 text-xs font-semibold text-slate-400 flex items-center gap-2.5">
                <Award className="h-5 w-5 text-amber-400 shrink-0" />
                Congratulations! You are no longer a beginners. You have learned the architecture of cloud applications!
              </div>
            </div>
          )}

        </div>
      </div>

    </div>
  );
}
