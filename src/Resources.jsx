import { useEffect, useState } from "react";
import { Info, Search } from "lucide-react";
import { categories } from "./gear";
import { glossary, requiredOutput, setups } from "./audio";
import { Title, Flow, includes, Save, Checklist } from "./shared";
import { SetupLink } from "./Moonriver.jsx";
import Listening from "./Listening.jsx";
import Matching from "./Matching.jsx";
import { aria2, dt770Limited, headphones } from "./matching";
import { PeakGuide, PowerGuide } from "./PowerGuide.jsx";
import Measurements from "./Measurements.jsx";
import { brands } from "./brands";

function Tabs({ items, selected, base }) {
  return (
    <div className="tabs">
      {items.map(({ name }, i) => (
        <a
          key={name}
          aria-current={selected === i ? "page" : undefined}
          href={`#${base}/${i}`}
        >
          {name}
        </a>
      ))}
    </div>
  );
}

export function Gear({ category, tier, target }) {
  const item = categories[category];
  const level = item.tiers[tier];
  useEffect(() => {
    if (target)
      document
        .getElementById(`focus-${target}`)
        ?.scrollIntoView({ block: "center" });
  }, [category, tier, target]);
  return (
    <div className="narrow">
      <Title label="Gear guide" title="장비 가이드">
        장비별로 예산을 정하고, 내 환경에 맞는 가성비 추천 TOP 3를 비교해
        보세요.
      </Title>
      <div className="tabs">
        <a href="#gear" aria-current="page">
          예산별 추천
        </a>
        <a href="#brands">브랜드 도감</a>
        <a href="#lab/match">장비 조합</a>
      </div>
      <SetupLink />
      <label className="field">
        장비 종류
        <select
          value={category}
          onChange={(e) => (location.hash = `gear/${e.target.value}/0`)}
        >
          {categories.map(({ name }, i) => (
            <option value={i} key={name}>
              {name}
            </option>
          ))}
        </select>
      </label>
      <Tabs base={`gear/${category}`} items={item.tiers} selected={tier} />
      <h2>
        {item.name} <small>{level.budget}</small>
      </h2>
      <p>{item.criterion}</p>
      {level.picks.map(({ brand, model, why, caution }, i) => (
        <section
          id={`focus-${i}`}
          key={model}
          className={`panel pick ${String(i) === target ? "target" : ""}`}
        >
          <span className="rank">{i + 1}</span>
          <div>
            <small>{brand}</small>
            <h3>{model}</h3>
            <p>{why}</p>
            <p>
              <Info size={16} />
              {caution}
            </p>
            {headphones.map(
              (headphone, index) =>
                headphone.name === `${brand} ${model}` && (
                  <a
                    key={index}
                    className="related"
                    href={`#lab/match/${index}`}
                  >
                    {headphone.ohms} Ω 조합 보기 →
                  </a>
                ),
            )}
          </div>
          <Save link={`gear/${category}/${tier}/${i}`} />
        </section>
      ))}
      <aside>
        <Info size={20} />
        실시간 판매가나 판매량 순위가 아닌 편집 추천입니다. 예산은 국내 신품
        기준의 대략적인 범위예요. 구매 전 구성품, 수입·배송비, 국내 보증과 실제
        가격을 확인하세요.
      </aside>
      <section className="panel brands" id="focus-brands">
        <h3>함께 살펴볼 브랜드 · {item.brands.length}</h3>
        <div className="brand-links">
          {item.brands.map((name) => {
            const index = brands.findIndex((brand) => brand.name === name);
            return index < 0 ? (
              <span key={name}>{name}</span>
            ) : (
              <a href={`#brands/${index}`} key={name}>
                {name}
              </a>
            );
          })}
        </div>
      </section>
    </div>
  );
}

export function Glossary({ selected }) {
  const [q, setQ] = useState("");
  const matches = glossary
    .map(([term, name, body], i) => ({ term, name, body, i }))
    .filter(({ term, name, body }) => includes(`${term} ${name} ${body}`, q));
  useEffect(() => {
    if (selected !== undefined)
      document
        .getElementById(`term-${selected}`)
        ?.scrollIntoView({ block: "center" });
  }, [selected]);
  return (
    <div className="narrow">
      <Title label="Glossary" title="용어사전">
        낯선 오디오 용어를 우리말과 영문 약어로 찾아보세요.
      </Title>
      <label className="search">
        <Search size={20} />
        <input
          type="search"
          placeholder="예: 게인, DAC, 임피던스"
          aria-label="용어 검색"
          value={q}
          onChange={(e) => setQ(e.target.value)}
        />
      </label>
      {matches.map(({ term, name, body, i }) => (
        <details key={term} id={`term-${i}`} open={selected === i || !!q}>
          <summary>
            {term}
            <small>{name}</small>
          </summary>
          <p>{body}</p>
        </details>
      ))}
      {!matches.length && (
        <p>일치하는 용어가 없어요. 다른 표현으로 검색해 보세요.</p>
      )}
    </div>
  );
}

const labTools = [
  ["", "출력 계산기", Calculator],
  ["setup", "연결 점검", Connections],
  ["match", "장비 조합", Matching],
  ["measure", "측정 실습", Measurements],
  ["listen", "청음 · EQ", Listening],
];

export function Lab({ page, model }) {
  const [active, , Tool] =
    labTools.find(([key]) => key === page) ?? labTools[0];
  return (
    <div className="narrow">
      <Title label="Audio lab" title="실습실">
        장비의 사양과 연결을 확인하고, 측정값과 실제로 들리는 차이를 비교해
        보세요.
      </Title>
      <div className="tabs lab-tabs">
        {labTools.map(([key, name]) => (
          <a
            key={key}
            href={key ? `#lab/${key}` : "#lab"}
            aria-current={active === key ? "page" : undefined}
          >
            {name}
          </a>
        ))}
      </div>
      <Tool
        selected={Number.isInteger(model) && headphones[model] ? model : 0}
      />
    </div>
  );
}

const examples = [
  { name: "저감도 평판형", ohms: 32, sensitivity: 90, unit: "mW" },
  { ...aria2, name: "아리아 2" },
  { ...dt770Limited, name: "770 100주년" },
  { name: "고임피던스형", ohms: 300, sensitivity: 103, unit: "V" },
  { name: "고감도 이어폰", ohms: 16, sensitivity: 110, unit: "mW" },
];
const display = (n) =>
  n.toLocaleString("ko-KR", { maximumSignificantDigits: 3 });
function Calculator() {
  const [values, setValues] = useState({
    ...examples[0],
    peak: 100,
    power: "",
  });
  const set = (key) => (e) =>
    setValues({
      ...values,
      ...(key === "ohms" ? { power: "" } : {}),
      [key]: e.target.value,
    });
  const { ohms, sensitivity, unit, peak, power } = values;
  const result = requiredOutput(values);
  const preset = examples.find(
    (item) =>
      item.ohms === +ohms &&
      item.sensitivity === +sensitivity &&
      item.unit === unit,
  );
  const sufficient = result && Number(power) >= result.milliwatts * (1 - 1e-10);
  return (
    <>
      <h2>내 장비에 필요한 출력은?</h2>
      <PeakGuide />
      <p>
        처음에는 예시를 고르고 피크만 100에서 90으로 바꿔 보세요. 전력이 10분의
        1로 줄어요. 그다음 같은 피크에서 다른 모델을 골라 비교해 보세요.
      </p>
      <div className="examples">
        {examples.map((item) => (
          <button
            key={item.name}
            aria-pressed={preset === item}
            onClick={() => setValues({ ...item, peak: peak || 100, power: "" })}
          >
            {item.name} 예시
          </button>
        ))}
      </div>
      {preset?.source && (
        <p>
          {preset.name} · 감도 측정 주파수 {preset.frequency}. 다른 주파수에서
          측정한 모델과의 차이는 참고로만 보세요.{" "}
          <a
            className="unit-link"
            href={preset.source}
            target="_blank"
            rel="noreferrer"
          >
            제조사 사양 ↗
          </a>
        </p>
      )}
      <div className="panel">
        <div className="fields">
          <label className="field">
            임피던스 (Ω)
            <input type="number" value={ohms} onChange={set("ohms")} />
            <small>헤드폰 사양표의 옴 값이에요. 음질 점수는 아니에요.</small>
          </label>
          <label className="field">
            감도 기준
            <select value={unit} onChange={set("unit")}>
              <option value="mW">dB SPL / mW</option>
              <option value="V">dB SPL / V</option>
            </select>
            <small>감도 숫자 뒤가 /mW인지 /V인지 확인해요.</small>
          </label>
          <label className="field">
            감도 (dB)
            <input
              type="number"
              value={sensitivity}
              onChange={set("sensitivity")}
            />
            <small>1 {unit}를 줬을 때 나는 소리의 크기예요.</small>
          </label>
          <label className="field">
            순간 피크 (dB SPL)
            <input type="number" value={peak} onChange={set("peak")} />
            <small>곡에서 잠깐 가장 크게 울리는 부분을 가정해요.</small>
          </label>
        </div>
        <label className="field">
          같은 임피던스에서 앰프의 채널당 출력 (mW, 선택)
          <input
            type="number"
            placeholder="예: 100"
            value={power}
            onChange={set("power")}
          />
        </label>
        <div>
          {result ? (
            <>
              <div className="readout" aria-live="polite">
                {[
                  ["전력", result.milliwatts, "mW"],
                  ["전압", result.volts, "Vrms"],
                  ["전류", result.milliamps, "mA"],
                ].map(([label, n, u]) => (
                  <div key={u}>
                    {label}
                    <b>{display(n)}</b>
                    {u}
                  </div>
                ))}
              </div>
              <PowerGuide specs={values} peak={peak} result={result} />
              <p role="status">
                {power === ""
                  ? "다른 임피던스에서 잰 출력이나 라인 출력만 안다면 앰프 출력 칸은 비워 두세요. 이 정보만으로는 비교할 수 없어요."
                  : power <= 0
                    ? "앰프 출력은 0보다 큰 값으로 입력하세요."
                    : sufficient
                      ? "입력한 사양상 목표 피크에 도달할 수 있어요. 게인은 낮게, 음량은 최소에서 시작하세요."
                      : "지정한 피크에는 출력이 부족해요. 원하는 음량에서 왜곡이 있는지 먼저 확인하고, 게인만 높여도 최대 출력 한계를 넘을 수 없다는 점을 기억하세요."}
              </p>
            </>
          ) : (
            <p role="status">
              임피던스 1~5,000 Ω, 감도 50~150 dB, 순간 피크 60~115 dB SPL 범위로
              입력하세요.
            </p>
          )}
        </div>
      </div>
      <aside>
        <Info size={20} />
        피크는 짧은 순간의 출력 여유를 계산하기 위한 값이지, 권장 청취 음량이
        아니에요. 실제 음압은 착용·주파수에 따라 달라져요. 볼륨 노브의 위치로
        환산하거나 큰 소리로 시험하지 마세요.
      </aside>
      <a className="related" href="#lesson/8">
        임피던스가 높으면 더 좋을까요? →
      </a>
      <a className="related" href="#lesson/9">
        감도와 필요 전력부터 다시 보기 →
      </a>
    </>
  );
}
function Connections() {
  const [index, select] = useState(1);
  const { flow, steps } = setups[index];
  return (
    <>
      <SetupLink />
      <label className="field">
        어떤 장비를 연결하나요?
        <select value={index} onChange={(e) => select(+e.target.value)}>
          {setups.map(({ name }, i) => (
            <option key={name} value={i}>
              {name}
            </option>
          ))}
        </select>
      </label>
      <Flow items={flow} />
      <Checklist key={index} steps={steps} />
    </>
  );
}
