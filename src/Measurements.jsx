import { useState } from "react";
import {
  response,
  axialMode,
  sinadFromPercent,
  voltageLoss,
} from "./measurements";

const frequency = (hz) => (hz >= 1000 ? `${hz / 1000} kHz` : `${hz} Hz`);
const signed = (value) =>
  `${value > 0 ? "+" : ""}${Number(value.toFixed(2))} dB`;
const x = (hz) => 48 + (528 * Math.log10(hz / 20)) / 3;
const y = (db) => 126 - 9 * db;

function Slider({ label, value, set, min, max, step, display }) {
  return (
    <label className="meter-control">
      <span className="row">
        {label}
        <b>{display}</b>
      </span>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        aria-valuetext={display}
        onChange={(event) => set(+event.target.value)}
      />
    </label>
  );
}

function FrequencyResponse() {
  const [index, select] = useState(3);
  const [relative, compare] = useState(false);
  const [hz, ref, sample] = response[index];
  const delta = sample - ref;
  return (
    <>
      <h3>주파수 응답 그래프 읽기</h3>
      <p>
        가상의 헤드폰을 같은 인공 귀에 장착한 예시예요. 가로축은 주파수가 10배씩
        커지는 로그 눈금, 세로축은 1 kHz에 맞춘 상대 레벨이에요.
      </p>
      <div className="switcher">
        <button aria-pressed={!relative} onClick={() => compare(false)}>
          원본과 타깃
        </button>
        <button aria-pressed={relative} onClick={() => compare(true)}>
          타깃과의 차이
        </button>
      </div>
      <svg
        className="response-plot"
        viewBox="0 0 616 266"
        role="img"
        aria-label={`예시 주파수 응답. ${frequency(hz)}에서 타깃 대비 ${signed(delta)}`}
      >
        {[-12, -6, 0, 6, 12].map((db) => (
          <g key={db}>
            <path stroke="#424347" d={`M48 ${y(db)}h528`} />
            <text x="37" y={y(db) + 5} textAnchor="end">
              {db}
            </text>
          </g>
        ))}
        {[20, 100, 1000, 10000, 20000].map((f) => (
          <g key={f}>
            <path stroke="#38393c" d={`M${x(f)} 18v216`} />
            <text x={x(f)} y="258" textAnchor="middle">
              {f >= 1000 ? `${f / 1000}k` : f}
            </text>
          </g>
        ))}
        <polyline
          stroke="#75bcff"
          strokeWidth="2.5"
          strokeDasharray="7 5"
          points={response
            .map(([f, t]) => `${x(f)},${y(relative ? 0 : t)}`)
            .join(" ")}
        />
        <polyline
          stroke="var(--accent)"
          strokeWidth="3.5"
          points={response
            .map(([f, t, s]) => `${x(f)},${y(relative ? s - t : s)}`)
            .join(" ")}
        />
        <path stroke="#eee" strokeDasharray="3 3" d={`M${x(hz)} 18v216`} />
        <circle
          cx={x(hz)}
          cy={y(relative ? delta : sample)}
          r="6"
          stroke="white"
          strokeWidth="2"
          fill="var(--accent)"
        />
      </svg>
      <div className="plot-key">
        <span>예시 헤드폰</span>
        <span>타깃</span>
        <small>세로 dB · 가로 Hz</small>
      </div>
      <Slider
        label="측정 지점"
        value={index}
        set={select}
        min={0}
        max={response.length - 1}
        step={1}
        display={frequency(hz)}
      />
      <p>
        원본 {signed(sample)} − 타깃 ({signed(ref)}) = <b>{signed(delta)}</b>.{" "}
        {hz >= 8000
          ? "이 대역은 장착 위치에 따른 차이가 커요. 피크 하나로 EQ를 단정하지 마세요."
          : delta === 0
            ? "두 곡선이 만나는 지점이에요. 무음이라는 뜻은 아니에요."
            : `타깃보다 이 대역의 에너지가 ${delta > 0 ? "많아요" : "적어요"}. ${hz <= 200 ? "베이스와 킥의 무게감" : hz < 1500 ? "보컬의 두께" : "자음과 악기의 선명함"}을 단서로 비교해 보세요.`}
      </p>
    </>
  );
}

function Distortion() {
  const [scale, setScale] = useState(-3);
  const percent = 10 ** scale;
  return (
    <>
      <h3>THD+N을 SINAD로 읽기</h3>
      <p>
        같은 신호와 같은 대역에서 기준 신호의 실효값 대비 왜곡·잡음의 비율을
        바꿔 보세요. 한 칸마다 비율이 10배씩 변해요.
      </p>
      <Slider
        label="THD+N"
        value={scale}
        set={setScale}
        min={-6}
        max={0}
        step={1}
        display={`${percent.toFixed(-scale)} %`}
      />
      <p>
        SINAD ≈ −20 log₁₀(THD+N % ÷ 100) ={" "}
        <b>{sinadFromPercent(percent).toFixed(0)} dB</b>. 비율이 10분의 1이면
        SINAD는 20 dB 커져요. 기준 전압, 부하, 측정 대역과 가중 필터가 다르면
        순위를 매기지 마세요.
      </p>
    </>
  );
}

function Divider() {
  const [source, setSource] = useState(4);
  const bass = voltageLoss(source, 64);
  const mid = voltageLoss(source, 16);
  return (
    <>
      <h3>출력 임피던스와 음색</h3>
      <p>
        100 Hz에서 64 Ω, 1 kHz에서 16 Ω인 가상 이어폰을 연결했어요. 두 지점의
        임피던스를 순수 저항으로 근사해 앰프 내부에서 빠지는 전압의 영향을
        볼게요.
      </p>
      <Slider
        label="앰프 출력 임피던스"
        value={source}
        set={setSource}
        min={0.5}
        max={32}
        step={0.5}
        display={`${source} Ω`}
      />
      <p>
        1 kHz 댐핑 팩터는 16 ÷ {source} ≈{" "}
        <b>{Number((16 / source).toFixed(2))}</b>입니다. 무부하 기준에서 100
        Hz는 {signed(bass)}, 1 kHz는 {signed(mid)}만큼 변해요.
      </p>
      <p>
        1 kHz 음량을 다시 맞추면 저역이 상대적으로 <b>{signed(bass - mid)}</b>{" "}
        변해요. 임피던스가 두 대역에서 같았다면 이 차이는 0 dB예요.
      </p>
    </>
  );
}

function Room() {
  const [length, resize] = useState(4);
  return (
    <>
      <h3>내 방의 축 모드 찾기</h3>
      <p>
        직사각형 방에서 서로 마주 보는 두 벽 사이의 거리를 넣어 보세요. 음속을
        343 m/s로 가정하면 첫 공진은 343 ÷ (2 × 거리)예요.
      </p>
      <Slider
        label="벽 사이 거리"
        value={length}
        set={resize}
        min={2}
        max={10}
        step={0.1}
        display={`${length.toFixed(1)} m`}
      />
      <div className="readout">
        {[1, 2, 3].map((n) => (
          <div key={n}>
            {n}차<b>{axialMode(length, n).toFixed(1)}</b>Hz
          </div>
        ))}
      </div>
      <p>
        폭·길이·높이를 한 번씩 넣고 겹치는 주파수를 찾아보세요. 실제로 얼마나
        커지거나 작아질지는 위치와 재질에 따라 달라져요. 특정 자리의 깊은 골은
        EQ로 크게 올리기 전에 의자 위치부터 바꿔 보세요.
      </p>
    </>
  );
}

const tools = [
  { name: "주파수 응답", view: FrequencyResponse, lesson: 24 },
  { name: "왜곡과 잡음", view: Distortion, lesson: 25 },
  { name: "임피던스", view: Divider, lesson: 28 },
  { name: "룸 모드", view: Room, lesson: 40 },
];

export default function Measurements({ lesson }) {
  const [index, select] = useState(0);
  const embedded = lesson !== undefined;
  const tool = embedded ? tools.find((t) => t.lesson === lesson) : tools[index];
  if (!tool) return null;
  const View = tool.view;
  return (
    <div className="panel meters">
      {embedded ? (
        <div className="mono">Mini lab</div>
      ) : (
        <div className="examples">
          {tools.map(({ name }, i) => (
            <button
              key={name}
              aria-pressed={index === i}
              onClick={() => select(i)}
            >
              {name}
            </button>
          ))}
        </div>
      )}
      <View />
      {!embedded && (
        <a href={`#lesson/${tool.lesson}`} className="related">
          관련 레슨 읽기 →
        </a>
      )}
    </div>
  );
}
