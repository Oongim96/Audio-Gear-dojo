import { useState } from "react";
import { Bell, Library, MessagesSquare, Wind } from "lucide-react";

const mint = "#62d9c2";
const axis = "#65707c";

function Trace({ cycles, height, width = 250, samples = false }) {
  const y = (fraction) => -height * Math.sin(fraction * Math.PI * 2 * cycles);
  return (
    <>
      <path stroke={axis} strokeDasharray="3 4" d={`M0 0h${width}`} />
      <polyline
        opacity={samples ? 0.35 : 1}
        points={Array.from(
          { length: 161 },
          (_, i) => `${(i * width) / 160},${y(i / 160)}`,
        ).join(" ")}
      />
      {samples &&
        Array.from({ length: 17 }, (_, i) => (
          <g
            key={i}
            transform={`translate(${(i * width) / 16} 0)`}
            stroke={mint}
          >
            <path d={`M0 0V${y(i / 16)}`} opacity=".5" />
            <circle cy={y(i / 16)} r="2" fill={mint} />
          </g>
        ))}
    </>
  );
}

function Playback() {
  return (
    <figure className="lesson-figure">
      <svg viewBox="0 0 360 166" aria-hidden="true">
        <g fill="#20272d">
          <rect x="14" y="31" width="49" height="89" rx="8" />
          <rect x="19" y="37" width="39" height="75" rx="4" stroke={axis} />
          <rect x="90" y="22" width="139" height="105" rx="11" />
        </g>
        <path d="M42 32h-8M26 98h25M63 76h27m-6-5 6 5-6 5M161 48v57" />
        <text x="38" y="69">
          0110
        </text>
        <text x="38" y="85">
          1001
        </text>
        <text x="159" y="41">
          문리버 3 내부
        </text>
        <g transform="translate(102 76)">
          <Trace cycles={2} height={9} width={50} />
        </g>
        <g transform="translate(170 76)" stroke={mint}>
          <Trace cycles={2} height={21} width={49} />
        </g>
        <text x="126" y="116">
          DAC
        </text>
        <text x="195" y="116">
          앰프
        </text>
        <g stroke={mint}>
          <path
            d="M229 76h25m-6-5 6 5-6 5M259 66h8l11-21v62l-11-21h-8z"
            fill="#22403c"
          />
          <path d="M284 67q6 9 0 18m6-26q11 17 0 34m6-41q16 24 0 48" />
          <path d="M310 72c-3-26 36-35 36-7 0 18-13 22-14 32-2 14-18 13-18-1m3-27c-1-15 21-17 21-4 0 8-8 12-8 17m-12-8c10 1 11 13 0 14" />
        </g>
        <text x="39" y="145">
          숫자
        </text>
        <text x="159" y="145">
          전기 신호
        </text>
        <text x="300" y="145">
          공기의 떨림
        </text>
      </svg>
      <figcaption>
        한 상자에 두 가지 역할이 있어요. DAC가 파형을 복원하고, 앰프가 헤드폰의
        진동판을 움직일 힘을 보태요.
      </figcaption>
    </figure>
  );
}

function Waveforms({ recording }) {
  const rows = recording
    ? [
        ["연속 신호", 2, 20],
        ["기록한 값", 2, 20],
        ["복원 신호", 2, 20],
      ]
    : [
        ["낮은 음", 2, 13],
        ["높은 음", 4, 13],
        ["더 큰 음", 4, 22],
      ];
  return (
    <figure className="lesson-figure">
      <svg viewBox="0 0 360 207" aria-hidden="true">
        {rows.map(([title, cycles, height], i) => (
          <g
            key={title}
            transform={`translate(0 ${36 + i * 56})`}
            stroke={i === 1 ? mint : undefined}
          >
            <text x="44" y="4">
              {title}
            </text>
            <g transform="translate(90 0)">
              <Trace
                cycles={cycles}
                height={height}
                samples={recording && i === 1}
              />
            </g>
          </g>
        ))}
        <path d="M90 181h250m-5-4 5 4-5 4" stroke={axis} />
        <text x="215" y="199">
          같은 길이의 시간
        </text>
      </svg>
      <figcaption>
        {recording
          ? "가운데 점만 숫자로 기록해요. 충분히 자주 기록한 대역 내 신호를 이상적으로 복원하면 아래처럼 매끈한 파형이 돼요."
          : "위에서 가운데로 가면 더 자주 떨려 음이 높아져요. 가운데에서 아래로 가면 횟수는 같고 폭만 커져요."}
      </figcaption>
    </figure>
  );
}

// WHO safe-listening examples, not calibrated measurements of the listener.
const scenes = [
  [40, Library, "도서관", "종이 넘기는 소리도 잘 들릴 만큼 조용한 곳이에요."],
  [
    60,
    MessagesSquare,
    "일상 대화",
    "가까이서 목소리를 높이지 않고 이야기하는 정도예요.",
  ],
  [
    80,
    Bell,
    "초인종",
    "짧게 울려도 주의를 끌 만한 소리예요. 이 정도가 계속되면 노출 시간을 살펴야 해요.",
  ],
  [
    100,
    Wind,
    "큰 헤어드라이어",
    "옆 사람과 말하기도 어려울 정도예요. 음악의 평균을 여기에 맞추면 청력이 위험해요.",
  ],
];

function SoundScale() {
  const [selected, select] = useState(3);
  const [db, , name, description] = scenes[selected];
  return (
    <figure className="lesson-figure">
      <div className="figure-body">
        <strong>생활 속 소리로 가늠하기</strong>
        <div
          role="group"
          aria-label="생활 소음 크기 선택"
          className="sound-scale"
        >
          {scenes.map(([value, Icon, title], i) => (
            <button
              key={value}
              aria-pressed={i === selected}
              onClick={() => select(i)}
            >
              <Icon size={25} aria-hidden />
              <b>{value} dB</b>
              {title}
            </button>
          ))}
        </div>
        <div aria-live="polite">
          <b>
            {name} · 약 {db} dB
          </b>{" "}
          — {description}
        </div>
      </div>
      <figcaption>
        눌러도 소리는 나지 않아요. WHO가 든 대략적인 예로, 같은 물건도 거리와
        기종에 따라 달라져요.
      </figcaption>
    </figure>
  );
}

export default function Basics({ id }) {
  if (id === 0) return <Playback />;
  if (id === 3) return <SoundScale />;
  return <Waveforms recording={id === 2} />;
}
