import { useCallback, useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import { Bookmark, Headphones, Search, X } from "lucide-react";
import "pretendard/dist/web/variable/pretendardvariable.css";
import "./style.css";
import { Home, Lesson, Curriculum, Progress } from "./Learning";
import { Lab, Gear, Glossary } from "./Resources";
import Moonriver from "./Moonriver.jsx";
import Brands from "./Brands.jsx";
import { brands } from "./brands";
import { chapters } from "./course";
import { categories } from "./gear";
import { Study, Title, Results, directory, lessons, includes } from "./shared";

const navigation = {
  home: "학습 홈",
  course: "커리큘럼",
  gear: "장비 가이드",
  lab: "실습실",
  terms: "용어사전",
};
const key = "audio-dojo:v1";
const initial = { done: [], saved: [], last: null };
function load() {
  try {
    const data = JSON.parse(localStorage.getItem(key));
    if (!data) return initial;
    return {
      done: [
        ...new Set(
          data.done.filter((id) => Number.isInteger(id) && lessons[id]),
        ),
      ],
      saved: data.saved.filter((link) =>
        directory.some((item) => item.link === link),
      ),
      last:
        Number.isInteger(data.last) && lessons[data.last] ? data.last : null,
    };
  } catch {
    return initial;
  }
}

function SearchDialog({ close }) {
  const [q, setQ] = useState("");
  const dialog = useRef(null);
  useEffect(() => {
    dialog.current.showModal();
    dialog.current.querySelector("input").focus();
  }, []);
  const results = q.trim()
    ? directory
        .filter((item) =>
          includes(`${item.title} ${item.type} ${item.keywords || ""}`, q),
        )
        .sort(
          (a, b) => Number(includes(b.title, q)) - Number(includes(a.title, q)),
        )
    : [];
  return (
    <dialog
      ref={dialog}
      onClose={close}
      aria-label="통합 검색"
      onClick={(e) => {
        if (e.target === dialog.current) close();
      }}
    >
      <div className="dialog-inner">
        <div className="row">
          <label className="search">
            <Search size={21} />
            <input
              type="search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="레슨, 장비, 브랜드, 용어 검색"
              aria-label="검색어"
            />
          </label>
          <button aria-label="검색 닫기" className="icon" onClick={close}>
            <X />
          </button>
        </div>
        {!q.trim() ? (
          <>
            <h3>추천 검색어</h3>
            <div className="examples">
              {[
                "심화",
                "장비 조합",
                "블라인드",
                "브랜드 도감",
                "DAC",
                "평판형",
                "게인",
                "오디오 인터페이스",
                "출력 계산기",
              ].map((text) => (
                <button key={text} onClick={() => setQ(text)}>
                  {text}
                </button>
              ))}
            </div>
          </>
        ) : results.length ? (
          <Results list={results} close={close} />
        ) : (
          <p>검색 결과가 없어요. 다른 키워드를 입력해 보세요.</p>
        )}
      </div>
    </dialog>
  );
}

function App() {
  const [route, navigate] = useState(location.hash);
  const [search, setSearch] = useState(false);
  const [data, update] = useState(load);
  const [temporary, setTemporary] = useState(false);
  const { done, last, saved } = data;
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(data));
    } catch {
      setTemporary(true);
    }
  }, [data]);
  useEffect(() => {
    function change() {
      window.scrollTo(0, 0);
      navigate(location.hash);
      setSearch(false);
    }
    window.addEventListener("hashchange", change);
    return () => window.removeEventListener("hashchange", change);
  }, []);
  const visit = useCallback(
    (id) => update((prev) => ({ ...prev, last: id })),
    [],
  );
  const complete = (id) =>
    update((prev) =>
      prev.done.includes(id) ? prev : { ...prev, done: [...prev.done, id] },
    );
  const toggle = (link) =>
    update((prev) => ({
      ...prev,
      saved: prev.saved.includes(link)
        ? prev.saved.filter((x) => x !== link)
        : [link, ...prev.saved],
    }));
  const pending = lessons.findIndex((_, i) => !done.includes(i));
  const resume =
    last !== null && !done.includes(last)
      ? last
      : last !== null && lessons[last + 1] && !done.includes(last + 1)
        ? last + 1
        : Math.max(0, pending);
  const [page = "home", a, b, target] = route.slice(1).split("/");
  const active =
    page === "chapter" || page === "lesson"
      ? "course"
      : page === "brands"
        ? "gear"
        : page || "home";
  let content = (
    <div className="narrow">
      <Title label="404" title="페이지를 찾을 수 없어요">
        레슨 주소를 확인하거나 커리큘럼에서 다시 선택해 주세요.
      </Title>
      <a href="#course" className="primary">
        커리큘럼 보기
      </a>
    </div>
  );
  if (!page || page === "home") content = <Home />;
  if (page === "course")
    content = <Curriculum initialTrack={a === "advanced" ? "심화" : "전체"} />;
  if (page === "chapter" && /^\d+$/.test(a) && chapters[+a])
    content = <Curriculum index={+a} />;
  if (page === "lesson" && /^\d+$/.test(a) && lessons[+a])
    content = <Lesson id={+a} />;
  if (page === "gear" && a === "moonriver") content = <Moonriver />;
  else if (page === "gear") {
    const category = Number.isInteger(+a) && categories[+a] ? +a : 0;
    const tier =
      Number.isInteger(+b) && categories[category].tiers[+b] ? +b : 0;
    content = <Gear category={category} tier={tier} target={target} />;
  }
  if (page === "brands")
    content = (
      <Brands selected={Number.isInteger(+a) && brands[+a] ? +a : undefined} />
    );
  if (page === "lab") content = <Lab page={a} model={+b} />;
  if (page === "terms")
    content = <Glossary selected={a === undefined ? undefined : +a} />;
  if (page === "saved" || page === "me")
    content = (
      <div className="narrow">
        <Title
          label={page === "me" ? "My learning" : "Bookmarks"}
          title={page === "me" ? "나의 학습" : "북마크"}
        />
        {page === "me" && (
          <>
            <Progress />
            <p>
              {temporary
                ? "브라우저 저장을 사용할 수 없어 이번 방문에만 기록돼요."
                : "진도와 북마크는 지금 사용하는 브라우저에 저장돼요."}
            </p>
            <h2>북마크</h2>
          </>
        )}
        {saved.length ? (
          <Results
            removable
            list={saved.map((link) =>
              directory.find((item) => item.link === link),
            )}
          />
        ) : (
          <p>챕터와 레슨, 장비 옆의 북마크 아이콘을 눌러 여기에 모아 보세요.</p>
        )}
        {page === "me" && done.length > 0 && (
          <>
            <h2>완료한 레슨</h2>
            <Results
              list={done
                .toReversed()
                .map((i) =>
                  directory.find((item) => item.link === `lesson/${i}`),
                )}
            />
          </>
        )}
      </div>
    );
  return (
    <Study.Provider value={{ ...data, resume, visit, complete, toggle }}>
      <header>
        <div className="shell header">
          <a className="logo" href="#home">
            <img src="./mark.svg" alt="" />
            Audio Dojo
          </a>
          <nav>
            {Object.entries(navigation).map(([key, name]) => (
              <a
                key={key}
                href={`#${key}`}
                aria-current={active === key ? "page" : undefined}
              >
                {name}
              </a>
            ))}
          </nav>
          <div className="tools">
            <button
              className="icon"
              aria-label="통합 검색"
              title="통합 검색"
              onClick={() => setSearch(true)}
            >
              <Search />
            </button>
            <a
              href="#saved"
              className="icon"
              aria-label="북마크"
              title="북마크"
            >
              <Bookmark fill={page === "saved" ? "currentColor" : "none"} />
            </a>
            <a
              href="#me"
              className="avatar icon"
              aria-label="나의 학습"
              title={`나의 학습 · ${done.length}/${lessons.length} 완료`}
            >
              <Headphones />
            </a>
          </div>
        </div>
      </header>
      <main className="shell" key={route}>
        {content}
      </main>
      <footer className="shell">
        <span>Audio Dojo</span>
        <a href="#me">나의 학습</a>
        <a href="#saved">북마크</a>
      </footer>
      {search && <SearchDialog close={() => setSearch(false)} />}
    </Study.Provider>
  );
}

createRoot(document.querySelector("#root")).render(<App />);
