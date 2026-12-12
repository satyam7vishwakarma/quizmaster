import { useEffect, useState } from "react";
import {
  Brain, Zap, Code, Database, Globe, Palette,
  Trophy, Timer, ArrowRight, RotateCcw, CheckCircle,
  XCircle, Sun, Moon, History, Target, Home,
  Check, BookOpen
} from "lucide-react";
import { questions } from "./questions";
import type { Question, Difficulty } from "./questions";

type HistoryItem = {
  date: string;
  category: string;
  difficulty: string;
  score: number;
  total: number;
};

type Answer = {
  selected: number;
  correct: boolean;
};

const categories = [
  {name:"All Topics",icon:Brain,color:"#a78bfa"},
  {name:"HTML",icon:Globe,color:"#fb923c"},
  {name:"CSS",icon:Palette,color:"#38bdf8"},
  {name:"JavaScript",icon:Code,color:"#facc15"},
  {name:"React",icon:Zap,color:"#22d3ee"},
  {name:"General IT",icon:Database,color:"#34d399"}
];

function stored<T,>(key:string, fallback:T):T {
  try {
    return JSON.parse(localStorage.getItem(key)||"null") ?? fallback;
  } catch {
    return fallback;
  }
}

function shuffle<T,>(items:T[]):T[] {
  const copy=[...items];

  for(let i=copy.length-1;i>0;i--){
    const j=Math.floor(Math.random()*(i+1));
    [copy[i],copy[j]]=[copy[j],copy[i]];
  }

  return copy;
}

export default function App(){
  const [dark,setDark]=useState(()=>stored("qm-dark",true));
  const [history,setHistory]=useState<HistoryItem[]>(
    ()=>stored("qm-history",[])
  );

  const [screen,setScreen]=useState<"home"|"quiz"|"result"|"history">("home");
  const [category,setCategory]=useState("All Topics");
  const [difficulty,setDifficulty]=useState<Difficulty|"Mixed">("Mixed");
  const [questionCount,setQuestionCount]=useState(10);
  const [quiz,setQuiz]=useState<Question[]>([]);
  const [index,setIndex]=useState(0);
  const [answers,setAnswers]=useState<Answer[]>([]);
  const [seconds,setSeconds]=useState(30);

  const current=quiz[index];
  const answered=answers.length>index;
  const score=answers.filter(a=>a.correct).length;
  const accuracy=quiz.length ? Math.round(score/quiz.length*100) : 0;

  const available=questions.filter(q=>
    (category==="All Topics"||q.category===category)&&
    (difficulty==="Mixed"||q.difficulty===difficulty)
  );

  useEffect(()=>{
    localStorage.setItem("qm-dark",JSON.stringify(dark));
    localStorage.setItem("qm-history",JSON.stringify(history));
  },[dark,history]);

  useEffect(()=>{
    if(screen!=="quiz"||answered)return;

    const timer=window.setInterval(()=>{
      setSeconds(s=>Math.max(0,s-1));
    },1000);

    return ()=>window.clearInterval(timer);
  },[screen,index,answered]);

  useEffect(()=>{
    if(screen==="quiz"&&seconds===0&&!answered){
      setAnswers(old=>old.length>index ? old : [
        ...old,{selected:-1,correct:false}
      ]);
    }
  },[seconds,screen,answered,index]);

  function start(){
    const selected=shuffle(available).slice(
      0,Math.min(questionCount,available.length)
    );

    if(!selected.length)return;

    setQuiz(selected);
    setIndex(0);
    setAnswers([]);
    setSeconds(30);
    setScreen("quiz");
  }

  function choose(option:number){
    if(answered||seconds===0)return;

    setAnswers(old=>old.length>index ? old : [
      ...old,{selected:option,correct:option===current.answer}
    ]);
  }

  function next(){
    if(!answered)return;

    if(index===quiz.length-1){
      const item:HistoryItem={
        date:new Date().toISOString(),
        category,difficulty,score,total:quiz.length
      };

      setHistory(old=>[item,...old].slice(0,100));
      setScreen("result");
      return;
    }

    setIndex(i=>i+1);
    setSeconds(30);
  }

  function goHome(){
    if(screen==="quiz"&&!window.confirm("Leave this quiz? Current progress will be lost.")){
      return;
    }

    setScreen("home");
  }

  const best=history.length
    ? Math.max(...history.map(h=>Math.round(h.score/h.total*100)))
    : 0;

  return (
    <div className={`app ${dark?"":"light"}`}>
      <header>
        <button className="brand" onClick={goHome}>
          <span className="logo"><Brain size={27}/></span>
          <span>Quiz<strong>Master</strong><small>LEARN. PLAY. LEVEL UP.</small></span>
        </button>
        <nav>
          <button className="icon" aria-label="Home" title="Home" onClick={goHome}><Home size={19}/></button>
          <button className="icon" aria-label="Quiz history" title="Quiz history" onClick={()=>{
            if(screen==="quiz"&&!window.confirm("Leave this quiz?"))return;
            setScreen("history");
          }}><History size={19}/></button>
          <button className="icon" aria-label="Toggle theme" onClick={()=>setDark(!dark)}>
            {dark?<Sun size={19}/>:<Moon size={19}/>}
          </button>
        </nav>
      </header>

      <main>
        {screen==="home"&&<>
          <section className="hero">
            <div>
              <span className="badge"><Zap size={15}/> THE KNOWLEDGE CHALLENGE</span>
              <h1>Challenge your mind.<br/><em>Level up your skills.</em></h1>
              <p>Practice programming concepts, improve your knowledge and track your progress.</p>
            </div>
            <div className="hero-icon"><Brain size={100} strokeWidth={1.2}/></div>
          </section>

          <section className="stats">
            <article className="panel"><BookOpen/><div><strong>{questions.length}</strong><small>Questions</small></div></article>
            <article className="panel"><Target/><div><strong>{history.length}</strong><small>Quizzes completed</small></div></article>
            <article className="panel"><Trophy/><div><strong>{best}%</strong><small>Personal best</small></div></article>
          </section>

          <h2>Choose your topic</h2>

          <div className="categories">
            {categories.map(({name,icon:Icon,color})=>(
              <button className={`panel category ${category===name?"selected":""}`}
                key={name} onClick={()=>setCategory(name)}>
                <span className="topic-icon" style={{color,background:color+"18"}}><Icon size={28}/></span>
                <strong>{name}</strong>
                <small>{name==="All Topics"?questions.length:questions.filter(q=>q.category===name).length} questions</small>
                {category===name&&<Check className="selected-icon" size={19}/>}
              </button>
            ))}
          </div>

          <section className="panel setup">
            <h2>Customize your quiz</h2>

            <label>Difficulty</label>
            <div className="choices">
              {(["Mixed","Easy","Medium","Hard"] as const).map(level=>(
                <button key={level} className={difficulty===level?"active":""}
                  onClick={()=>setDifficulty(level)}>{level}</button>
              ))}
            </div>

            <label>Number of questions</label>
            <div className="choices">
              {[5,10,15,20].map(count=>(
                <button key={count} className={questionCount===count?"active":""}
                  onClick={()=>setQuestionCount(count)}>{count}</button>
              ))}
            </div>

            <div className="setup-bottom">
              <p>{Math.min(available.length,questionCount)} questions available | 30 seconds each</p>
              <button className="primary" disabled={!available.length} onClick={start}>
                Start quiz <ArrowRight size={19}/>
              </button>
            </div>
          </section>
        </>}

        {screen==="quiz"&&current&&(
          <div className="quiz-container">
            <div className="quiz-top">
              <span className="badge">{current.category} / {current.difficulty}</span>
              <span className={`timer ${seconds<=10?"urgent":""}`}><Timer size={19}/>{seconds}s</span>
            </div>
            <div className="progress"><i style={{width:`${(index+1)/quiz.length*100}%`}}/></div>
            <div className="quiz-top muted"><span>Question {index+1} of {quiz.length}</span><span>Score: {score}</span></div>

            <section className="panel question">
              <small>SELECT ONE ANSWER</small>
              <h2>{current.question}</h2>

              <div className="options">
                {current.options.map((option,i)=>{
                  const status=answered
                    ? i===current.answer?"correct":
                      answers[index].selected===i?"wrong":""
                    : "";

                  return <button key={i}
                    disabled={answered||seconds===0}
                    className={`option ${status}`}
                    onClick={()=>choose(i)}>
                    <b>{String.fromCharCode(65+i)}</b>
                    <span>{option}</span>
                    {status==="correct"&&<CheckCircle size={22}/>}
                    {status==="wrong"&&<XCircle size={22}/>}
                  </button>;
                })}
              </div>

              {answered&&<div className="explanation">
                <strong>
                  {answers[index].correct?"Correct!":
                    answers[index].selected===-1?"Time is up!":"Not quite right"}
                </strong>
                <p>{current.explanation}</p>
              </div>}

              <button className="primary full" disabled={!answered} onClick={next}>
                {index===quiz.length-1?"View results":"Next question"}<ArrowRight size={19}/>
              </button>
            </section>
          </div>
        )}

        {screen==="result"&&(
          <div className="quiz-container">
            <section className="panel result">
              <div className="trophy"><Trophy size={54}/></div>
              <span className="badge">QUIZ COMPLETE</span>
              <h1>{accuracy>=80?"Excellent work!":accuracy>=50?"Good effort!":"Keep practicing!"}</h1>
              <div className="score-ring" style={{
                background:`conic-gradient(#8b5cf6 ${accuracy}%,var(--border) 0)`
              }}><div>{accuracy}%<small>Accuracy</small></div></div>
              <div className="result-stats">
                <div><strong>{score}</strong><small>Correct</small></div>
                <div><strong>{quiz.length-score}</strong><small>Incorrect / skipped</small></div>
                <div><strong>{quiz.length}</strong><small>Total questions</small></div>
              </div>
              <div className="choices center">
                <button className="primary" onClick={start}><RotateCcw size={17}/> Try again</button>
                <button className="secondary" onClick={()=>setScreen("home")}><Home size={17}/> Home</button>
              </div>
            </section>

            <h2>Answer review</h2>
            <div className="review">
              {quiz.map((q,i)=><article className="panel" key={i}>
                <div className="review-title">
                  {answers[i]?.correct?<CheckCircle color="#10b981"/>:<XCircle color="#fb7185"/>}
                  <strong>{i+1}. {q.question}</strong>
                </div>
                <p>Your answer: {answers[i]?.selected>=0?q.options[answers[i].selected]:"Timed out"}</p>
                <p>Correct answer: <b>{q.options[q.answer]}</b></p>
                <p>{q.explanation}</p>
              </article>)}
            </div>
          </div>
        )}

        {screen==="history"&&(
          <section className="panel history">
            <div className="quiz-top">
              <h2>Quiz history</h2>
              <button className="secondary" onClick={()=>setScreen("home")}>Back home</button>
            </div>
            {!history.length?<div className="empty"><History size={45}/><p>No quizzes completed yet.</p></div>:
              history.map((item,i)=>(
                <article className="history-row" key={`${item.date}-${i}`}>
                  <span className="topic-icon"><Trophy size={23}/></span>
                  <div><strong>{item.category}</strong><small>{item.difficulty} - {new Date(item.date).toLocaleString()}</small></div>
                  <strong>{item.score}/{item.total}</strong>
                  <span className="badge">{Math.round(item.score/item.total*100)}%</span>
                </article>
              ))
            }
          </section>
        )}

        <footer>
          <span>QuizMaster - Built by Satyam Vishwakarma</span>
          <a href="https://github.com/satyam7vishwakarma" target="_blank" rel="noreferrer">GitHub</a>
        </footer>
      </main>
    </div>
  );
}