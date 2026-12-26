import { useEffect, useState } from "react";
import { Check, Info, Search } from "lucide-react";
import { categories } from "./gear";
import { glossary, requiredOutput, setups } from "./audio";
import { Title, Flow, includes, Save } from "./shared";
import Listening from "./Listening.jsx";
import Matching from "./Matching.jsx";
import { headphones } from "./matching";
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
  { name: "고임피던스형", ohms: 300, sensitivity: 103, unit: "V" },
  { name: "고감도 이어폰", ohms: 16, sensitivity: 110, unit: "mW" },
];
const display = (n) =>
  Number(n.toPrecision(4)).toLocaleString("ko-KR", {
    maximumSignificantDigits: 4,
  });
function Calculator() {
  const [values, setValues] = useState({
    ...examples[0],
    peak: 100,
    power: "",
  });
  const set = (key) => (e) => setValues({ ...values, [key]: e.target.value });
  const { ohms, sensitivity, unit, peak, power } = values;
  const result = requiredOutput(values);
  const sufficient = result && Number(power) >= result.milliwatts * (1 - 1e-10);
  return (
    <>
      <h2>헤드폰에 필요한 출력은?</h2>
      <p>
        예시를 선택하거나 제조사 사양표에서 임피던스와 감도를 찾아 입력하세요.
        감도의 기준 단위까지 같아야 해요.
      </p>
      <div className="examples">
        {examples.map((item) => (
          <button
            key={item.name}
            onClick={() => setValues({ ...item, peak: 100, power: "" })}
          >
            {item.name} 예시
          </button>
        ))}
      </div>
      <div className="panel">
        <div className="fields">
          <label className="field">
            임피던스 (Ω)
            <input type="number" value={ohms} onChange={set("ohms")} />
          </label>
          <label className="field">
            감도 기준
            <select value={unit} onChange={set("unit")}>
              <option value="mW">dB SPL / mW</option>
              <option value="V">dB SPL / V</option>
            </select>
          </label>
          <label className="field">
            감도 (dB)
            <input
              type="number"
              value={sensitivity}
              onChange={set("sensitivity")}
            />
          </label>
          <label className="field">
            순간 피크 (dB SPL)
            <input type="number" value={peak} onChange={set("peak")} />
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
        <div aria-live="polite">
          {result ? (
            <>
              <div className="readout">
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
              <p>
                {power === ""
                  ? `${ohms} Ω에서 위 전압과 전류를 모두 공급할 수 있는지 확인하세요. 다른 임피던스에서 잰 출력은 직접 비교할 수 없어요.`
                  : power <= 0
                    ? "앰프 출력은 0보다 큰 값으로 입력하세요."
                    : sufficient
                      ? "입력한 사양상 목표 피크에 도달할 수 있어요. 게인은 낮게, 음량은 최소에서 시작하세요."
                      : "지정한 피크에는 출력이 부족해요. 원하는 음량에서 왜곡이 있는지 먼저 확인하고, 게인만 높여도 최대 출력 한계를 넘을 수 없다는 점을 기억하세요."}
              </p>
            </>
          ) : (
            <p>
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
      <details>
        <summary>어떻게 계산하나요?</summary>
        <p>
          목표 피크에서 감도를 뺀 값을 Δ라고 해요. 1 mW 기준이면 전력(mW) =
          10^(Δ/10), 1 V 기준이면 전압(V) = 10^(Δ/20)입니다. 공칭 임피던스를
          저항 R로 가정하고 P(W) = V²/R, I(A) = V/R로 나머지를 구해요.
        </p>
        <p>
          예를 들어 32 Ω, 90 dB/mW에서 100 dB 피크에는 약 10 mW, 0.566 V, 17.7
          mA가 필요해요. 감도가 같다면 임피던스가 높을수록 같은 전력에 더 높은
          전압이 필요해요.
        </p>
      </details>
    </>
  );
}
function Connections() {
  const [index, select] = useState(1);
  const [checked, update] = useState([]);
  const { flow, steps } = setups[index];
  return (
    <>
      <label className="field">
        어떤 장비를 연결하나요?
        <select
          value={index}
          onChange={(e) => {
            select(+e.target.value);
            update([]);
          }}
        >
          {setups.map(({ name }, i) => (
            <option key={name} value={i}>
              {name}
            </option>
          ))}
        </select>
      </label>
      <Flow items={flow} />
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
