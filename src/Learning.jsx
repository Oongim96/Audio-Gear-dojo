import { lazy, Suspense, useContext, useEffect, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Check,
  ChevronRight,
  CircleCheck,
  Clock3,
  Lightbulb,
  Play,
  RotateCcw,
  Signal,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import { chapters, advancedStart } from "./course";
import Artwork from "./Artwork";
import Measurements from "./Measurements.jsx";
import Basics from "./figures/Basics.jsx";
import { Coil, Drum, ImpedanceDemo, PowerDemo } from "./figures/Power.jsx";
import "./figures/figures.css";
import { Study, Save, Flow, Title, lessons, lessonId, pad } from "./shared";

const Foundation = lazy(() => import("./figures/Foundation.jsx"));
const Advanced = lazy(() => import("./figures/Advanced.jsx"));

function Illustration({ id }) {
  const [zoom, setZoom] = useState(false);
  if (id === 3) return <Basics id={id} />;
  if (id === 24) return <Measurements lesson={id} />;
  const ZoomIcon = zoom ? ZoomOut : ZoomIn;
  return (
    <div className={`diagram${zoom ? " enlarged" : ""}`}>
      <button
        className="diagram-zoom"
        aria-pressed={zoom}
        onClick={() => setZoom(!zoom)}
      >
        <ZoomIcon size={18} aria-hidden />
        {zoom ? "원래 크기로 · 그림을 좌우로 밀어 보세요" : "그림 확대"}
      </button>
      <DiagramContent id={id} />
    </div>
  );
}

function DiagramContent({ id }) {
  if (id < 4) return <Basics id={id} />;
  if (id === 8) return <Coil />;
  if (id === 9) return <Drum />;
  const Diagram = id < 24 ? Foundation : Advanced;
  return (
    <Suspense fallback={<div className="lesson-figure" aria-busy="true" />}>
      <Diagram id={id} />
    </Suspense>
  );
}

function chapterProgress(c, done) {
  return lessons.filter((item, i) => item.c === c && done.includes(i)).length;
}

function TrackSwitcher({ track, select, all = false }) {
  const options = all ? ["전체", "기본", "심화"] : ["기본", "심화"];
  return (
    <div className="switcher" role="group" aria-label="학습 과정 선택">
      {options.map((name) => (
        <button
          key={name}
          aria-pressed={track === name}
          onClick={() => select(name)}
        >
          {name}
        </button>
      ))}
    </div>
  );
}
function trackOf(index) {
  return index >= advancedStart ? "심화" : "기본";
}

export function Home() {
  const { done, resume, last } = useContext(Study);
  const lesson = lessons[resume];
  const finished = done.length === lessons.length;
  const [track, select] = useState(trackOf(lesson.c));
  return (
    <>
      <section className="hero">
        <div className="eyebrow mono">
          <span>CHAPTER {pad(lesson.c + 1)}</span>
          <i /> LESSON {pad(lesson.l + 1)}
        </div>
        <h1 className={lesson.title.length > 17 ? "long" : ""}>
          {finished ? "모든 레슨을 마쳤어요!" : lesson.title}
        </h1>
        <p>
          {finished ? (
            "어려웠던 개념을 다시 살펴보고 내 장비에 적용해 보세요."
          ) : resume === 0 ? (
            <>
              음원부터 DAC, 앰프, 헤드폰까지.
              <br />
              소리가 전달되는 과정을 한 단계씩 알아보세요.
            </>
          ) : (
            lesson.lead
          )}
        </p>
        <div className="hero-actions">
          <a href={`#lesson/${resume}`} className="primary">
            <Play fill="currentColor" size={17} />
            {finished
              ? "다시 복습하기"
              : last === null && !done.length
                ? "학습 시작하기"
                : "이어서 학습하기"}
          </a>
          <span>
            <Clock3 size={17} />약 5분
          </span>
        </div>
      </section>
      <div className="section-bar">
        <div className="course-heading">
          <h2>학습 커리큘럼</h2>
          <TrackSwitcher track={track} select={select} />
        </div>
        <a href="#course">
          전체 보기 <ChevronRight size={17} />
        </a>
      </div>
      <div className="cards">
        {chapters.map(({ title, lessons }, i) => {
          if (trackOf(i) !== track) return null;
          const count = chapterProgress(i, done);
          return (
            <article className={`card c${i}`} key={title}>
              <a href={`#chapter/${i}`}>
                <div className="art">
                  <div className="mono">CHAPTER {pad(i + 1)}</div>
                  <Artwork index={i} />
                </div>
                <div className="card-detail">
                  <h3>{title}</h3>
                  <div className="meta">
                    <span>
                      <BookOpen />
                      {lessons.length}개 레슨
                    </span>
                    <i />
                    <span>
                      <Clock3 />
                      {lessons.length * 5}분
                    </span>
                    {count === lessons.length ? (
                      <span className="success">
                        <CircleCheck />
                        완료
                      </span>
                    ) : (
                      <span className="level">
                        <Signal />
                        {i < 2
                          ? "입문"
                          : i < 4
                            ? "기초"
                            : i < advancedStart
                              ? "응용"
                              : "심화"}
                      </span>
                    )}
                  </div>
                  <progress
                    value={count}
                    max={lessons.length}
                    aria-label={`${title} 진도`}
                  />
                </div>
              </a>
              <Save link={`chapter/${i}`} />
            </article>
          );
        })}
      </div>
    </>
  );
}

export function Progress() {
  const { done, resume } = useContext(Study);
  return (
    <section className="panel progress">
      <div className="row">
        <h3>전체 학습 진도</h3>
        <b>{Math.round((done.length * 100) / lessons.length)}%</b>
      </div>
      <progress
        value={done.length}
        max={lessons.length}
        aria-label="전체 학습 진도"
      />
      <div className="row">
        <span>
          {done.length} / {lessons.length} 레슨 완료
        </span>
        <a href={`#lesson/${resume}`}>
          {done.length === lessons.length
            ? "다시 복습하기"
            : done.length
              ? "이어서 학습하기"
              : "학습 시작하기"}{" "}
          <ArrowRight size={17} />
        </a>
      </div>
    </section>
  );
}
export function Curriculum({ index, initialTrack = "전체" }) {
  const [track, select] = useState(initialTrack);
  return (
    <div className="narrow">
      {index === undefined ? (
        <>
          <Title label="Curriculum" title="커리큘럼">
            {chapters.length}개 챕터 · {lessons.length}개 레슨 · 약{" "}
            {lessons.length * 5}분
          </Title>
          <Progress />
          <TrackSwitcher track={track} select={select} all />
        </>
      ) : (
        <a href="#course" className="back">
          <ArrowLeft size={17} /> 전체 커리큘럼
        </a>
      )}
      {chapters.map(
        (_, i) =>
          (index === undefined
            ? track === "전체" || trackOf(i) === track
            : index === i) && (
            <Chapter key={i} index={i} standalone={index !== undefined} />
          ),
      )}
    </div>
  );
}
function Chapter({ index, standalone }) {
  const { done } = useContext(Study);
  const chapter = chapters[index];
  const Heading = standalone ? "h1" : "h2";
  return (
    <section className={`panel chapter c${index}`}>
      <div className="row">
        <span className="mono">
          CHAPTER {pad(index + 1)} · {trackOf(index)}
        </span>
        <Save link={`chapter/${index}`} />
      </div>
      <Heading>{chapter.title}</Heading>
      <p>{chapter.intro}</p>
      {chapter.lessons.map(({ title }, i) => {
        const id = lessonId(index, i);
        return (
          <a key={id} href={`#lesson/${id}`} className="lesson-link">
            {done.includes(id) ? (
              <CircleCheck className="success" aria-label="학습 완료" />
            ) : (
              <small>{pad(i + 1)}</small>
            )}
            {title}
            <ChevronRight size={18} />
          </a>
        );
      })}
    </section>
  );
}

const references = {
  3: [
    "WHO · 안전한 청취 습관",
    "https://www.who.int/news-room/questions-and-answers/item/deafness-and-hearing-loss-safe-listening",
  ],
  9: [
    "Audeze · 감도, 임피던스와 앰프 출력",
    "https://www.audeze.com/blogs/technology-and-innovation/sensitivity-impedance-and-amplifier-power",
  ],
  19: [
    "Focusrite · 직접 모니터링",
    "https://support.focusrite.com/hc/en-gb/articles/207546305-What-is-direct-monitoring",
  ],
  21: [
    "Genelec · 모니터 스피커 배치",
    "https://www.genelec.com/monitor-placement",
  ],
  34: ["Audeze · LCD-5 제조사 사양", "https://www.audeze.com/products/lcd-5"],
};

const practice = {
  1: ["lab/setup", "연결 체크리스트 열기"],
  2: ["lab", "출력 계산기로 실습하기"],
  3: ["lab/listen", "주파수와 EQ 비교하기"],
  4: ["lab/setup", "연결 체크리스트 열기"],
  5: ["lab/setup", "연결 체크리스트 열기"],
  6: ["lab/measure", "측정값 비교하기"],
  7: ["lab/match", "헤드폰과 앰프 조합하기"],
  8: ["lab/match", "헤드폰과 앰프 조합하기"],
  9: ["brands", "브랜드와 제품 계보 살펴보기"],
  10: ["lab/measure", "측정값 비교하기"],
  11: ["lab/listen", "EQ·블라인드 청음 실습하기"],
};

export function Lesson({ id }) {
  const { done, visit, complete } = useContext(Study);
  const [choice, choose] = useState(null);
  const item = lessons[id];
  const related =
    id === 34 ? ["lab", "출력 계산기로 실습하기"] : practice[item.c];
  useEffect(() => {
    visit(id);
  }, [id, visit]);
  const correct = choice === item.answer;
  const next = lessons.findIndex((_, i) => !done.includes(i));
  const destination = lessons.findIndex((_, i) => i > id && !done.includes(i));
  const courseDone = next === -1;
  return (
    <article className="reader narrow">
      <div className="row">
        <a className="back" href={`#chapter/${item.c}`}>
          <ArrowLeft size={17} />
          {chapters[item.c].title}
        </a>
        <Save link={`lesson/${id}`} />
      </div>
      <Title
        label={`CHAPTER ${pad(item.c + 1)}  /  LESSON ${pad(item.l + 1)}`}
        title={item.title}
      >
        {item.lead}
      </Title>
      <Illustration id={id} />
      {item.steps.map(([title, body], i) => (
        <section key={title}>
          <h2>
            <span>{pad(i + 1)}</span>
            {title}
          </h2>
          <p>{body}</p>
          {id === 8 && i === 3 && <ImpedanceDemo />}
          {id === 9 && i === 1 && <PowerDemo />}
        </section>
      ))}
      {item.detail && (
        <details>
          <summary>{item.detail[0]}</summary>
          <p>{item.detail[1]}</p>
        </details>
      )}
      <Flow items={item.flow} />
      <aside>
        <Lightbulb size={20} />
        {item.tip}
      </aside>
      {id !== 24 && <Measurements lesson={id} />}
      {(id === 8 || id === 9) && (
        <a className="related" href="#gear/moonriver">
          아리아 2와 770의 음량 차이 살펴보기 <ArrowRight size={17} />
        </a>
      )}
      {related && (
        <a className="related" href={`#${related[0]}`}>
          {related[1]}
          <ArrowRight size={17} />
        </a>
      )}
      <section className="panel quiz">
        <div className="mono">CHECK POINT</div>
        <h3>{item.question}</h3>
        {item.choices.map((text, i) => (
          <button
            key={text}
            aria-pressed={choice === i}
            className={choice === i ? (correct ? "right" : "wrong") : ""}
            disabled={correct}
            onClick={() => {
              choose(i);
              if (i === item.answer) complete(id);
            }}
          >
            <span>{i + 1}</span>
            {text}
            {choice === i && correct && <Check size={18} />}
          </button>
        ))}
        <div aria-live="polite">
          {choice !== null && (
            <p>
              <strong>
                {correct
                  ? "정답이에요! 레슨을 완료했어요."
                  : "다시 생각해 보세요."}
              </strong>
              {correct ? item.explanation : (item.hint ?? item.explanation)}
            </p>
          )}
        </div>
        {correct && (
          <button className="retry" onClick={() => choose(null)}>
            <RotateCcw size={16} /> 다시 풀기
          </button>
        )}
      </section>
      <div className="row lesson-nav">
        {id > 0 ? (
          <a href={`#lesson/${id - 1}`}>
            <ArrowLeft size={16} />
            이전 레슨
          </a>
        ) : (
          <span />
        )}
        {done.includes(id) ? (
          <a
            className="primary"
            href={
              courseDone
                ? "#me"
                : `#lesson/${destination < 0 ? next : destination}`
            }
          >
            {courseDone
              ? "완료 기록 보기"
              : destination === id + 1
                ? "다음 레슨"
                : "남은 레슨 보기"}
            <ArrowRight size={18} />
          </a>
        ) : (
          <small>정답을 맞히면 완료로 기록돼요.</small>
        )}
      </div>
      {references[id] && (
        <p>
          <a
            className="back"
            target="_blank"
            rel="noreferrer"
            href={references[id][1]}
          >
            더 읽기 · {references[id][0]} (영문)
            <ArrowUpRight size={16} />
          </a>
        </p>
      )}
    </article>
  );
}
