import { useState } from "react";
import { requiredOutput } from "../audio";

export function Coil() {
  return (
    <figure className="lesson-figure">
      <svg viewBox="0 0 360 150" aria-hidden="true">
        {[7, 18].map((turns, index) => (
          <g key={turns} transform={`translate(${index ? 267 : 93} 71)`}>
            <path
              d="M-75 0v-5h16l15-26h88L59-5h16v5H56L42-26h-84L-56 0z"
              fill="#613821"
            />
            <path
              stroke="#9299a6"
              fill="#303841"
              d="M-58 5h17v38h-17zm116 0H41v38h17zM-20 6h40v37h-40z"
            />
            {[-32, 32].map((x) => (
              <g key={x} stroke="#62d9c2">
                <path d={`M${x} -26v63`} strokeWidth="2" />
                {Array.from({ length: turns }, (_, i) => (
                  <path
                    key={i}
                    strokeWidth={28 / turns}
                    d={`M${x - 4} ${-5 + (i * 40) / turns}h8`}
                  />
                ))}
              </g>
            ))}
            <text y="66">
              {index ? "가늘고 긴 선 · 저항 ↑" : "굵고 짧은 선 · 저항 ↓"}
            </text>
          </g>
        ))}
        <path
          strokeDasharray="3 3"
          d="M160 23H92v15M158 79h-26m70 0h26"
          stroke="#a2aab3"
        />
        <text x="181" y="27">
          진동판
        </text>
        <text x="180" y="83" style={{ fill: "#62d9c2" }}>
          코일
        </text>
      </svg>
      <figcaption>
        다이내믹 헤드폰을 옆에서 자른 모식도예요. 같은 재료라면 선이 가늘고
        길수록 저항이 커져요. 감은 횟수로 음질 순위를 매길 수는 없어요.
      </figcaption>
    </figure>
  );
}

export function Drum() {
  return (
    <figure className="lesson-figure">
      <svg viewBox="0 0 360 169" aria-hidden="true">
        {[false, true].map((clip, i) => (
          <g key={i} transform={`translate(${i * 176 + 13} 86)`}>
            <text x="79" y="-61">
              {clip ? "여유가 부족한 앰프" : "여유가 있는 앰프"}
            </text>
            <path stroke="#697786" d="M0 0h157" />
            <path
              strokeDasharray="3 3"
              stroke="#c3c7ce"
              d={`M0 ${clip ? -21 : -47}h157M0 ${clip ? 21 : 47}h157`}
            />
            <polyline
              strokeWidth="2"
              stroke={clip ? "#ff9668" : "#62d9c2"}
              points={Array.from({ length: 315 }, (_, j) => {
                const x = j / 2;
                const wave =
                  (7 + 36 * Math.exp(-(((x - 73) / 17) ** 2))) *
                  Math.sin(x * 0.37);
                return `${x},${clip ? Math.max(-21, Math.min(21, wave)) : wave}`;
              }).join(" ")}
            />
            <text x="79" y="69">
              {clip ? "위아래가 잘려요" : "드럼의 강약이 살아 있어요"}
            </text>
          </g>
        ))}
      </svg>
      <figcaption>
        같은 곡, 같은 크기의 신호예요. 드럼이 치고 올라올 때 점선으로 표시한
        출력 한계를 넘으면 파형이 잘려 소리가 거칠어질 수 있어요. 이게
        클리핑이에요.
      </figcaption>
    </figure>
  );
}

function Toggle({ label, values, unit, value, set }) {
  return (
    <div className="figure-toggle" role="group" aria-label={label}>
      {values.map((n) => (
        <button key={n} onClick={() => set(n)} aria-pressed={value === n}>
          {n} {unit}
        </button>
      ))}
    </div>
  );
}

function Reading({ label, value, max, unit }) {
  return (
    <div className="figure-reading">
      {label}
      <span>
        <i style={{ width: `${(100 * value) / max}%` }} />
      </span>
      <b>
        {+value.toPrecision(3)} {unit}
      </b>
    </div>
  );
}

export function ImpedanceDemo() {
  const [ohms, set] = useState(300);
  const { volts, milliamps } = requiredOutput({
    ohms,
    sensitivity: 90,
    peak: 90,
    unit: "mW",
  });
  return (
    <figure className="lesson-figure">
      <div className="figure-body">
        <strong>같은 1 mW를 보내려면?</strong>
        감도가 모두 90 dB/mW인 가상 헤드폰이에요. 소리 크기를 똑같이 유지한 채
        Ω만 바꿔 보세요.
        <Toggle
          label="헤드폰의 임피던스"
          values={[16, 32, 80, 300]}
          unit="Ω"
          value={ohms}
          set={set}
        />
        <div aria-live="polite">
          <Reading label="전압" unit="V" value={volts} max={0.55} />
          <Reading label="전류" unit="mA" value={milliamps} max={8} />
          {ohms === 300
            ? "300 Ω은 32 Ω보다 전압은 약 3배, 전류는 약 ⅓만 필요해요."
            : `${ohms} Ω은 300 Ω보다 낮은 전압으로 되지만 더 많은 전류가 흘러요.`}
        </div>
      </div>
      <figcaption>
        한 줄씩 변화를 따라가세요. 전압과 전류는 단위가 달라 두 막대의 길이를
        서로 비교할 수는 없어요.
      </figcaption>
    </figure>
  );
}

export function PowerDemo() {
  const [peak, set] = useState(100);
  const power = (sensitivity) =>
    requiredOutput({ ohms: 32, sensitivity, unit: "mW", peak }).milliwatts;
  return (
    <figure className="lesson-figure">
      <div className="figure-body">
        <strong>같은 32 Ω이라도 감도가 다르면?</strong>
        두 헤드폰으로 같은 드럼 소리를 낸다고 가정해요. 계산할 순간 음압을 골라
        보세요.
        <Toggle
          label="계산용 순간 음압"
          values={[80, 90, 100]}
          unit="dB SPL"
          value={peak}
          set={set}
        />
        <div aria-live="polite">
          <div className="power-steps">
            <span>감도</span>
            <span>필요 전력 (mW) · 한 칸마다 10배 →</span>
          </div>
          {[90, 100].map((sensitivity) => {
            const value = +power(sensitivity).toPrecision(3);
            return (
              <div
                className="power-steps"
                key={sensitivity}
                aria-label={`${sensitivity} dB/mW에서 ${value} mW`}
                role="img"
              >
                <span>{sensitivity} dB/mW</span>
                {[0.01, 0.1, 1, 10].map((n) =>
                  n === value ? <b key={n}>{n}</b> : <span key={n}>{n}</span>,
                )}
              </div>
            );
          })}
          {peak} dB SPL을 내려면 감도가 10 dB 낮은 첫 번째 모델에 전력이 10배 더
          필요해요.
        </div>
      </div>
      <figcaption>
        강조된 숫자를 따라가 보세요. 90에서 100으로 바꾸면 두 모델 모두 한 칸씩
        오른쪽으로 가요. 소리는 재생되지 않아요.
      </figcaption>
    </figure>
  );
}
