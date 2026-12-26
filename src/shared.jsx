import { createContext, useContext } from "react";
import { Bookmark, ChevronRight } from "lucide-react";
import { chapters } from "./course";
import { categories } from "./gear";
import { glossary } from "./audio";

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
  ...chapters.map(({ title, intro }, i) => ({
    type: "챕터",
    title,
    link: `chapter/${i}`,
    keywords: intro,
  })),
  ...lessons.map(({ title, lead, steps }, i) => ({
    type: "레슨",
    title,
    link: `lesson/${i}`,
    keywords: [lead, ...steps.flat()].join(" "),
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
    ...cat.brands
      .filter(
        (brand) =>
          !cat.tiers.some((tier) => tier.picks.some((p) => p.brand === brand)),
      )
      .map((brand) => ({
        type: "관련 브랜드",
        title: `${brand} · ${cat.name}`,
        link: `gear/${i}/0/brands`,
      })),
  ]),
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
