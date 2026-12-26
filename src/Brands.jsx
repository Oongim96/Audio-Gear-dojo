import { useState } from "react";
import { ArrowLeft, ChevronRight, ExternalLink, Search } from "lucide-react";
import { brands, brandCategories, filterBrands } from "./brands.js";
import { Title } from "./shared";
import { SetupLink } from "./Moonriver.jsx";
import "./brands.css";

function BrandList({ items, title }) {
  if (!items.length) return null;
  return (
    <section className="brand-list">
      <h2>
        {title}
        <small>{items.length}개</small>
      </h2>
      <div className="brand-grid">
        {items.map(({ name, alias, index, groups, lineup, topic }) => (
          <a key={name} href={`#brands/${index}`}>
            <div>
              <strong>{name}</strong>
              {alias && <small>{alias}</small>}
              {lineup ? (
                <div className="brand-highlight">
                  {topic} · {lineup[1][0]}
                </div>
              ) : (
                <small className="brand-groups">
                  {groups.map((group) => group.name).join(" · ")}
                </small>
              )}
            </div>
            <ChevronRight size={18} />
          </a>
        ))}
      </div>
    </section>
  );
}

function BrandProfile({ brand }) {
  const { name, story, feature, url, lineup, picks, groups } = brand;
  return (
    <>
      {lineup && (
        <>
          <section className="panel">
            <h2>역사와 제품 계보</h2>
            <p>{story}</p>
            <h3>이런 점이 달라요</h3>
            <p>{feature}</p>
            <a className="related" href={url} target="_blank" rel="noreferrer">
              {name} 공식 자료 <ExternalLink size={16} />
            </a>
          </section>
          {(name === "MOONDROP" || name === "Beyerdynamic") && <SetupLink />}
          <h2>대표 라인업</h2>
          <p>
            이 제품군 안에서 용도와 예산에 따라 고른 예시예요. 출시 순서나 음질
            순위는 아니며 단종된 모델도 포함해요.
          </p>
          <ol className="brand-lineup">
            {lineup.map(([model, description], i) => (
              <li key={model}>
                <span>{["입문", "대표작", "상급기"][i]}</span>
                <div>
                  <h3>{model}</h3>
                  <p>{description}</p>
                </div>
              </li>
            ))}
          </ol>
        </>
      )}
      {picks.length > 0 && (
        <>
          <h2>장비 가이드 추천 모델</h2>
          {picks.map(({ model, category, tier, why, link }) => (
            <a className="lesson-link brand-pick" key={link} href={`#${link}`}>
              <div>
                <small>
                  {category} · {tier}
                </small>
                {model}
                <p>{why}</p>
              </div>
              <ChevronRight size={18} />
            </a>
          ))}
        </>
      )}
      <h2>장비별로 예산 비교하기</h2>
      <div className="tabs brand-categories">
        {groups.map((group) => (
          <a key={group.link} href={`#${group.link}`}>
            {group.name}
          </a>
        ))}
      </div>
      {!lineup && (
        <BrandList
          title="같은 분야의 브랜드 이야기"
          items={brands.filter(
            (other) =>
              other.lineup &&
              other.groups.some((a) => groups.some((b) => a.name === b.name)),
          )}
        />
      )}
      <a className="back" href="#brands">
        <ArrowLeft size={18} /> 브랜드 목록으로
      </a>
    </>
  );
}

export default function Brands({ selected }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");
  const brand = brands[selected];
  const matches = brand ? [] : filterBrands(query, category);
  return (
    <div className="narrow brand-guide">
      <Title label="Brand guide" title={brand?.name ?? "브랜드 도감"}>
        {brand
          ? [
              brand.alias,
              brand.topic || brand.groups.map((g) => g.name).join(" · "),
            ]
              .filter(Boolean)
              .join(" · ")
          : `${brands.length}개 브랜드를 장비별로 찾아보세요. 주요 브랜드는 역사와 대표작부터 가성비 모델과 플래그십의 차이까지 짚어 봐요.`}
      </Title>
      <div className="tabs">
        <a href="#gear">예산별 추천</a>
        <a href="#brands" aria-current="page">
          브랜드 도감
        </a>
        <a href="#lab/match">장비 조합</a>
      </div>
      {brand ? (
        <BrandProfile brand={brand} />
      ) : (
        <>
          <div className="brand-filters">
            <label className="search">
              <Search size={20} />
              <input
                type="search"
                aria-label="브랜드 또는 모델 검색"
                placeholder="예: 젠하이저, HD 600, 워크맨"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
              />
            </label>
            <select
              aria-label="장비 종류"
              value={category}
              onChange={(event) => setCategory(event.target.value)}
            >
              <option value="">모든 장비</option>
              {brandCategories.map((group) => (
                <option key={group}>{group}</option>
              ))}
            </select>
          </div>
          <div className="row">
            <small role="status">브랜드 {matches.length}개</small>
            {(query || category) && (
              <button
                onClick={() => {
                  setQuery("");
                  setCategory("");
                }}
              >
                검색 조건 초기화
              </button>
            )}
          </div>
          {!matches.length && (
            <p>검색 결과가 없어요. 장비 종류나 검색어를 바꿔 보세요.</p>
          )}
          <BrandList
            title="브랜드 이야기"
            items={matches.filter((item) => item.lineup)}
          />
          <BrandList
            title="더 찾아볼 브랜드"
            items={matches
              .filter((item) => !item.lineup)
              .sort((a, b) => a.name.localeCompare(b.name, "en"))}
          />
        </>
      )}
    </div>
  );
}
