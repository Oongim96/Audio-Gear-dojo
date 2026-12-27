import { createContext, useContext, useState } from "react";
import { Bookmark, Check, ChevronRight } from "lucide-react";
import { chapters } from "./course";
import { categories } from "./gear";
import { glossary } from "./audio";
import { brands } from "./brands";
import { aria2, dt770Limited, headphones } from "./matching";

export const Study = createContext(null);
export const pad = (n) => String(n).padStart(2, "0");
export const lessons = chapters.flatMap((chapter, c) =>
  chapter.lessons.map((lesson, l) => ({ ...lesson, c, l })),
);
export const lessonId = (c, l) =>
  lessons.findIndex((item) => item.c === c && item.l === l);
export const includes = (text, q) =>
  text
    .toLowerCase()
    .replaceAll(/\s/g, "")
    .includes(q.toLowerCase().replaceAll(/\s/g, ""));

export const directory = [
  {
    type: "연결 실습",
    title: "MOONRIVER 3 · ARIA 2와 DT 770 PRO X 100주년",
    link: "gear/moonriver",
    keywords: `수월우 문리버 3 ${aria2.alias} ${dt770Limited.alias} ${dt770Limited.name} 4.4 mm`,
  },
  { type: "커리큘럼", title: "심화 과정", link: "course/advanced" },
  ...chapters.map(({ title, intro }, i) => ({
    type: "챕터",
    title,
    link: `chapter/${i}`,
    keywords: intro,
  })),
  ...lessons.map(({ title, lead, steps, detail }, i) => ({
    type: "레슨",
    title,
    link: `lesson/${i}`,
    keywords: [lead, ...steps.flat(), ...(detail ?? [])].join(" "),
  })),
  ...glossary.map(([term, name], i) => ({
    type: "용어",
    title: `${term} · ${name}`,
    link: `terms/${i}`,
  })),
  ...categories.flatMap((cat, i) => [
    { type: "장비 가이드", title: cat.name, link: `gear/${i}/0` },
    ...cat.tiers.flatMap((tier, t) =>
      tier.picks.map(({ brand, model }, p) => ({
        type: cat.name,
        title: `${brand} ${model}`,
        link: `gear/${i}/${t}/${p}`,
      })),
    ),
  ]),
  {
    type: "장비 가이드",
    title: "브랜드 도감",
    link: "brands",
    keywords: "역사 계보 라인업",
  },
  ...brands.map(({ name, alias, topic, lineup }, i) => ({
    type: "브랜드",
    title: name,
    link: `brands/${i}`,
    keywords: [alias, topic, ...(lineup?.map(([model]) => model) ?? [])].join(
      " ",
    ),
  })),
  {
    type: "실습실",
    title: "장비 조합 시뮬레이터",
    link: "lab/match",
    keywords: "헤드폰 앰프 매칭 케이블 예산",
  },
  ...headphones.map(({ name, ohms, alias }, i) => ({
    type: "장비 조합",
    title: `${name} · ${ohms} Ω`,
    link: `lab/match/${i}`,
    keywords: alias,
  })),
  {
    type: "실습실",
    title: "측정 실습",
    link: "lab/measure",
    keywords: "주파수 응답 그래프 FR SINAD THD+N 댐핑 팩터 임피던스 룸 모드",
  },
  {
    type: "실습실",
    title: "청음 · EQ · ABX 블라인드 테스트",
    link: "lab/listen",
    keywords: "주파수 듣기 이퀄라이저 체험",
  },
  {
    type: "실습실",
    title: "헤드폰 출력 계산기",
    link: "lab",
    keywords: "앰프 매칭",
  },
  {
    type: "실습실",
    title: "장비 연결 체크리스트",
    link: "lab/setup",
    keywords: "세팅",
  },
];

export function Save({ link }) {
  const { saved, toggle } = useContext(Study);
  const on = saved.includes(link);
  const label = `${directory.find((item) => item.link === link)?.title} 북마크 ${on ? "해제" : "추가"}`;
  return (
    <button
      className={`icon save ${on ? "on" : ""}`}
      aria-label={label}
      title={label}
      aria-pressed={on}
      onClick={() => toggle(link)}
    >
      <Bookmark size={20} fill={on ? "currentColor" : "none"} />
    </button>
  );
}

export function Flow({ items }) {
  return (
    <div className="flow">
      {items.map((item, i) => (
        <span key={i}>
          {i > 0 && <ChevronRight size={16} />}
          <strong>{item}</strong>
        </span>
      ))}
    </div>
  );
}

export function Checklist({ steps }) {
  const [checked, update] = useState([]);
  return (
    <>
      <div className="row">
        <h3>
          연결 순서 · {checked.length} / {steps.length}
        </h3>
        <button onClick={() => update([])}>다시 시작</button>
      </div>
      {steps.map((step, i) => (
        <label key={i} className="check">
          <input
            type="checkbox"
            checked={checked.includes(i)}
            onChange={(e) =>
              update(
                e.target.checked
                  ? [...checked, i]
                  : checked.filter((k) => k !== i),
              )
            }
          />
          {step}
        </label>
      ))}
      {checked.length === steps.length && (
        <aside>
          <Check />
          모든 단계를 확인했어요. 셋업을 바꿀 때도 음량부터 낮춰 주세요.
        </aside>
      )}
    </>
  );
}

export function Title({ label, title, children }) {
  return (
    <div className="title">
      <div className="mono">{label}</div>
      <h1>{title}</h1>
      {children && <p>{children}</p>}
    </div>
  );
}

export function Results({ list, close, removable = false }) {
  return (
    <div className="results">
      {list.map(({ type, title, link }) => (
        <div className="result" key={link + title}>
          <a href={`#${link}`} onClick={close}>
            <small>{type}</small>
            {title}
            <ChevronRight size={18} />
          </a>
          {removable && <Save link={link} />}
        </div>
      ))}
    </div>
  );
}
