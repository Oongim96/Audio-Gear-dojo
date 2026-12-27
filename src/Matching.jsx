import { useState } from "react";
import {
  ExternalLink,
  Info,
  Laptop,
  SlidersHorizontal,
  AudioLines,
  Usb,
} from "lucide-react";
import { estimate, headphones, outputs } from "./matching.js";
import { PeakGuide, PowerGuide } from "./PowerGuide.jsx";
import "./matching.css";

const icons = {
  direct: Laptop,
  ka11: Usb,
  k7: SlidersHorizontal,
  moonriver: AudioLines,
};
const format = (value) =>
  value.toLocaleString("ko-KR", { maximumSignificantDigits: 3 });
const budget = ([low, high]) => (high ? `${low}~${high}만 원` : "0원");

function Source({ item }) {
  return (
    <a
      className="match-source"
      href={item.source}
      target="_blank"
      rel="noopener noreferrer"
    >
      {item.name} 공식 사양{item.source.endsWith(".pdf") && " (PDF)"}
      <ExternalLink size={14} aria-hidden />
    </a>
  );
}

function comparisonNote({ rating, meetsPeak, required }, ohms, output, power) {
  if (meetsPeak === null) {
    if (output.ratings)
      return `연결된 사양표에는 ${ohms} Ω 출력이 없어 판단을 보류해요. 다른 임피던스의 출력으로 대체할 수 없어요.`;
    return power === ""
      ? "같은 임피던스에서 전압과 전류를 모두 낼 수 있는지 확인하세요."
      : "출력은 0보다 큰 수로 입력하세요.";
  }
  const comparison = `${ohms} Ω에서 필요 전력은 약 ${format(required.milliwatts)} mW, 기기 출력은 ${format(rating)} mW예요.`;
  return meetsPeak
    ? `${comparison} 계산상 설정한 피크를 낼 수 있어요.`
    : `${comparison} 설정한 피크에 못 미치지만 평소 작은 음량에는 충분할 수 있어요.`;
}

function Comparison({ output, ohms, result, power, setPower }) {
  if (output.lineOut)
    return (
      <>
        <div className="match-spec">
          <span>Line Out · {output.lineOut}</span>
          <Source item={output} />
        </div>
        <p role="status">
          제조사의 라인 출력 전압은 {ohms} Ω을 연결했을 때의 보장 출력이
          아니에요. 같은 부하에서의 전력 자료가 없어 충족 여부는 단정하지
          않아요. 우선 3.5 mm로 시작해 편안한 크기에서 소리가 깨지지 않는지
          확인하세요.
        </p>
        <a className="related" href="#gear/moonriver">
          문리버 3 연결과 기기 교체 순서 보기 →
        </a>
      </>
    );
  return (
    <>
      {output.ratings ? (
        <div className="match-spec">
          <span>
            {output.jack} mm · 채널당{" "}
            {Object.entries(output.ratings)
              .map(([load, mw]) => `${load} Ω에서 ${format(mw)} mW`)
              .join(" / ")}{" "}
            (THD+N &lt; 1%)
          </span>
          <Source item={output} />
        </div>
      ) : (
        <label className="field">
          내 기기의 {ohms} Ω 채널당 출력 (mW, 선택)
          <input
            type="number"
            min="0"
            step="any"
            inputMode="decimal"
            placeholder="사양을 모르면 비워 두세요"
            value={power}
            onChange={(e) => setPower(e.target.value)}
          />
        </label>
      )}
      <p role="status">{comparisonNote(result, ohms, output, power)}</p>
    </>
  );
}

export default function Matching({ selected = 0 }) {
  const [index, setIndex] = useState(selected);
  const [peak, setPeak] = useState(100);
  const [choice, setChoice] = useState(headphones[selected].initial);
  const [power, setPower] = useState("");
  const headphone = headphones[index];
  const output = outputs[choice];
  const result = estimate(headphone, output, peak, power);
  const { milliwatts, volts, milliamps } = result.required;

  function selectModel(e) {
    const next = Number(e.target.value);
    setIndex(next);
    setChoice(headphones[next].initial);
    setPower("");
  }

  return (
    <div className="matching">
      <h2>장비 조합 시뮬레이터</h2>
      <PeakGuide />
      <section className="panel">
        <div className="fields">
          <label className="field">
            이어폰 · 헤드폰 모델
            <select value={index} onChange={selectModel}>
              {headphones.map(({ name, ohms }, i) => (
                <option key={`${name}-${ohms}`} value={i}>
                  {name} · {ohms} Ω
                </option>
              ))}
            </select>
          </label>
          <label className="field">
            계산용 순간 피크
            <select value={peak} onChange={(e) => setPeak(+e.target.value)}>
              {[80, 90, 95, 100, 105].map((value) => (
                <option key={value} value={value}>
                  {value} dB SPL
                </option>
              ))}
            </select>
          </label>
        </div>
        <div className="match-spec">
          <span>
            {headphone.type} · {headphone.sensitivity} dB/{headphone.unit}
            {headphone.assumed && " 가정"} ·{" "}
            {headphone.frequency ?? "측정 주파수 미표기"}
          </span>
          <Source item={headphone} />
        </div>
        {headphone.assumed && (
          <p className="match-note">
            설명서에는 91 dB만 표기돼 1 mW 기준으로 가정했어요. 1 V 기준이면
            결과가 크게 달라져요. 보유한 제품이 32 Ω인지 25 Ω인지 확인하세요.
          </p>
        )}
        <h3>
          채널당 필요 출력 <small>추정치</small>
        </h3>
        <div className="readout" aria-live="polite" aria-atomic="true">
          <div>
            전력<b>{format(milliwatts)}</b>mW
          </div>
          <div>
            전압<b>{format(volts)}</b>Vrms
          </div>
          <div>
            전류<b>{format(milliamps)}</b>mA
          </div>
        </div>
        <PowerGuide specs={headphone} peak={peak} result={result.required} />
        <p>{headphone.tip}</p>
      </section>
      <aside>
        <Info size={20} aria-hidden />
        피크는 권장 청취 음량이 아니니 큰 소리로 시험하지 마세요. 계산에는 공칭
        임피던스를 고정 저항으로 썼지만 실제 임피던스는 주파수에 따라, 음압은
        착용 상태에 따라서도 달라져요.
      </aside>

      <h2>어떻게 연결할까요?</h2>
      <p>
        지금 쓰는 단자로 편안한 음량에서 잡음이나 왜곡이 없다면 추가 기기는 필요
        없어요. 아래 동글과 데스크톱 기기는 모두 DAC·앰프 일체형이에요.
      </p>
      <div className="match-choices" role="group" aria-label="연결 방식">
        {Object.entries(outputs).map(([key, item]) => {
          const Icon = icons[key];
          return (
            <button
              key={key}
              type="button"
              aria-pressed={choice === key}
              onClick={() => setChoice(key)}
            >
              <Icon size={22} aria-hidden />
              <span>
                <small>{item.type}</small>
                <strong>{item.name}</strong>
              </span>
              {item.price && <span>{budget(item.price)}</span>}
            </button>
          );
        })}
      </div>
      <section className="panel">
        <h3>{output.name} · 출력 비교</h3>
        <Comparison
          output={output}
          ohms={headphone.ohms}
          result={result}
          power={power}
          setPower={setPower}
        />
        {result.total && (
          <div className="match-bill" aria-live="polite">
            <div className="row">
              <h3>예상 총비용</h3>
              <strong>약 {budget(result.total)}</strong>
            </div>
            <p>
              {headphone.name} {budget(headphone.price)} + {output.name}{" "}
              {budget(output.price)} + 기본 케이블·젠더 0원
            </p>
            <small>
              신품 예산용 추정가예요. 실시간 판매가가 아니며 재생 기기, 별도
              어댑터, 배송비와 세금은 제외했어요.
            </small>
          </div>
        )}
        <h3>케이블 연결과 첫 설정</h3>
        <ol>
          <li>재생을 멈추고 음량을 최소로 낮춰요. {output.input}</li>
          <li>{output.setup}</li>
          <li>{result.cable}</li>
          <li>
            EQ와 음장 효과를 끄고 익숙한 곡을 작게 틀어요. 편안한 만큼만 천천히
            올리고, 소리가 깨지면 낮추세요.
          </li>
        </ol>
      </section>
    </div>
  );
}
