import React, { useState, useMemo, useEffect } from "react";
import { Play, Volume2, Lightbulb, CheckCircle, ArrowLeft } from "lucide-react";

const lessons = [
  {
    id: 1,
    subject: "математика",
    title: "простые уравнения",
    theory: "уравнение — это равенство с неизвестным. представь весы: чтобы сохранить равновесие, нужно делать одинаковые действия. x + 5 = 9 → x = 4.",
    questions: [
      { q: "x + 5 = 9. чему равен x?", options: ["2","3","4","5"], correct: 2, hint: "9 − 5" }
    ]
  },
  {
    id: 2,
    subject: "английский",
    title: "present simple",
    theory: "используется для регулярных действий. he, she, it → добавляем s.",
    questions: [
      { q: "he ___ to school", options: ["go","goes","going","gone"], correct: 1, hint: "нужно s" }
    ]
  },
  {
    id: 3,
    subject: "китайский",
    title: "тоны",
    theory: "в китайском 4 тона. 你好 — привет. тон меняет значение слова.",
    questions: [
      { q: "как сказать «здравствуйте»?", options: ["谢谢","你好","再见","是"], correct: 1, hint: "базовое слово" }
    ]
  }
];

export default function App() {
  const [name, setName] = useState(localStorage.getItem("name") || "");
  const [subject, setSubject] = useState("математика");
  const [lesson, setLesson] = useState(null);
  const [selected, setSelected] = useState(null);
  const [hint, setHint] = useState(false);
  const [rate, setRate] = useState(0.7);

  const [progress, setProgress] = useState(Number(localStorage.getItem("progress")) || 0);

  useEffect(() => {
    localStorage.setItem("progress", progress);
  }, [progress]);

  const list = useMemo(() => lessons.filter(l => l.subject === subject), [subject]);

  const speak = (text, subject) => {
    const u = new SpeechSynthesisUtterance(text);
    u.lang = subject === "английский" ? "en-US" : subject === "китайский" ? "zh-CN" : "ru-RU";
    u.rate = rate;
    speechSynthesis.cancel();
    speechSynthesis.speak(u);
  };

  if (!name) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50">
        <input className="border p-2 rounded-lg mb-4" placeholder="имя" onChange={e=>setName(e.target.value)} />
        <button onClick={()=>localStorage.setItem("name", name)} className="bg-blue-600 text-white px-4 py-2 rounded-lg">начать</button>
      </div>
    );
  }

  if (lesson) {
    const q = lesson.questions[0];
    return (
      <div className="min-h-screen bg-slate-50 p-4">
        <div className="max-w-xl mx-auto bg-white p-6 rounded-2xl shadow-sm">

          <button onClick={()=>setLesson(null)} className="mb-3 flex gap-2 text-slate-600"><ArrowLeft /> назад</button>

          <h2 className="font-semibold mb-2">{lesson.title}</h2>
          <p className="mb-3 text-slate-600">{lesson.theory}</p>

          <div className="flex gap-2 mb-3">
            <button onClick={()=>setRate(0.6)} className={`px-2 py-1 border rounded ${rate===0.6?'bg-blue-600 text-white':''}`}>медленно</button>
            <button onClick={()=>setRate(0.9)} className={`px-2 py-1 border rounded ${rate===0.9?'bg-blue-600 text-white':''}`}>быстро</button>
          </div>

          <button onClick={()=>speak(lesson.theory, lesson.subject)} className="mb-4 text-blue-600 flex gap-2">
            <Volume2 /> озвучить
          </button>

          <p className="mb-2">{q.q}</p>

          {q.options.map((o,i)=>(
            <button key={i} onClick={()=>setSelected(i)} className={`block w-full p-2 mb-2 rounded-lg ${selected===i?'bg-blue-100':'bg-slate-100'}`}>{o}</button>
          ))}

          <button onClick={()=>setHint(!hint)} className="text-blue-600 flex gap-2"><Lightbulb /> подсказка</button>
          {hint && <p className="text-slate-500">{q.hint}</p>}

          {selected!==null && (
            <div className="mt-2 flex gap-2">
              <CheckCircle /> {selected===q.correct ? "верно" : "попробуй ещё"}
            </div>
          )}

          <button onClick={()=>{setProgress(p=>p+1);setLesson(null);setSelected(null);}} className="mt-4 bg-blue-600 text-white px-4 py-2 rounded-lg">завершить</button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 p-4">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-xl font-semibold mb-4">привет, {name}</h1>

        <div className="flex gap-2 mb-4">
          {"математика","английский","китайский".map(s=>(
            <button key={s} onClick={()=>setSubject(s)} className={`px-3 py-2 rounded-lg ${subject===s?'bg-blue-600 text-white':'bg-white'}`}> 
              {s}
            </button>
          ))}
        </div>

        <div className="grid md:grid-cols-3 gap-4">
          {list.map(l=>(
            <div key={l.id} className="bg-white p-4 rounded-2xl shadow-sm">
              <h2>{l.title}</h2>

              <div className="w-full bg-slate-200 h-2 rounded-full my-2">
                <div className="bg-blue-600 h-2 rounded-full" style={{width:`${Math.min(progress*20,100)}%`}} />
              </div>

              <button onClick={()=>setLesson(l)} className="bg-blue-600 text-white px-3 py-2 rounded-lg w-full flex justify-center gap-2">
                <Play size={20}/> начать
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}