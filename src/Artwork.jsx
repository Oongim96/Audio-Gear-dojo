const range = (n, draw) =>
  Array.from({ length: n }, (_, i) => <g key={i}>{draw(i)}</g>);

function Wave() {
  return (
    <>
      <path d="M-10 92H410M200 20v142" strokeDasharray="3 4" opacity=".42" />
      {range(27, (i) => {
        const points = [];
        for (let x = -10; x <= 410; x += 2) {
          const t = (x - 200) / 45;
          const amp = Math.exp(-0.22 * t * t);
          const y =
            92 +
            amp *
              (Math.sin(t * 2.45 + 0.7 + 0.072 * i) * 54 +
                Math.sin(t * 3.8 - 0.13 * i) * 10);
          points.push(`${x},${y}`);
        }
        return (
          <polyline
            points={points.join(" ")}
            opacity={i === 0 || i === 26 ? 1 : 0.64}
            strokeWidth={i % 13 === 0 ? 1.7 : 0.8}
          />
        );
      })}
    </>
  );
}

function Converter({ recording = false }) {
  return (
    <g transform="translate(195 92) scale(1.08)">
      <g transform="matrix(.88 .18 -.78 .35 -45 -58)">
        <rect width="176" height="90" rx="4" fill="var(--surface)" />
        <rect x="3" y="3" width="170" height="85" rx="2" opacity=".48" />
        {range(24, (i) => (
          <path d={`M${26 + i * 5} 12v18`} strokeWidth="1.6" opacity=".6" />
        ))}
        <path d="M8 83h160M0 90h176" />
      </g>
      <g transform="matrix(.78 -.35 0 1 39.7 5.18)">
        <rect width="90" height="42" rx="3" fill="var(--surface)" />
        <path d="M5 0v42M85 0v42M0 38h90" opacity=".6" />
        {range(18, (i) => (
          <path d={`M${10 + i * 4} 8v24`} opacity=".45" />
        ))}
        <path d="M5 42v5h13v-5m47 0v5h14v-5" />
      </g>
      <g transform="matrix(.88 .18 0 1 -115.2 -26.5)">
        <rect width="176" height="42" rx="3" fill="var(--surface)" />
        <rect x="2" y="2" width="172" height="38" rx="2" opacity=".5" />
        <path d="M13 42v5h17v-5m107 0v5h17v-5" />
        {recording ? (
          <>
            {range(2, (i) => (
              <g transform={`translate(${22 + i * 40} 21)`}>
                <circle r="14" />
                <circle r="11" />
                <circle r="4" />
                <path d="M-9 0h5M4 0h5M0-4v-6" />
              </g>
            ))}
            {range(3, (i) => (
              <g transform={`translate(${92 + i * 16} 19)`}>
                <circle r="6" />
                <path d="M0-6v4M-3 12h6" />
              </g>
            ))}
          </>
        ) : (
          <>
            <circle cx="17" cy="21" r="7" />
            <circle cx="16" cy="21" r="5" />
            <rect x="32" y="9" width="67" height="24" rx="2" />
            <path
              d="M37 15h11m-11 4h7m-7 3h9m-9 4h5M83 16h11M87 20h7m-7 3h7m-7 3h7"
              opacity=".7"
            />
            <text
              x="51"
              y="25"
              fontSize="12"
              fontFamily="monospace"
              strokeWidth=".35"
              fill="currentColor"
            >
              96.0
            </text>
            <circle cx="111" cy="21" r="3" />
            <circle cx="122" cy="21" r="3" />
          </>
        )}
        <circle cx="152" cy="21" r="16" />
        {range(7, (i) => (
          <circle cx={151 - i} cy={21 + i * 0.32} r="14" opacity=".7" />
        ))}
        <circle cx="144" cy="23.5" r="14" fill="var(--surface)" />
        <circle cx="144" cy="23.5" r="12" />
        <path d="M136 14l4 5" />
      </g>
    </g>
  );
}

function Tube({ transform }) {
  return (
    <g transform={transform}>
      <path
        d="M-30 48V-30C-30-50-8-50-4-55L0-61 4-55C8-50 30-50 30-30V48Z"
        fill="var(--surface)"
      />
      {range(7, (i) => (
        <path d={`M${i * 7 - 21} 65v16`} strokeWidth="2.5" />
      ))}
      <path d="M-30 46v17a30 6 0 0 0 60 0V46M-30 59a30 6 0 0 0 60 0M-30 50a30 6 0 0 0 60 0" />
      <ellipse cy="46" rx="30" ry="6" />
      <path d="M-25 32V-30Q-25-44-10-47M25 32V-30Q25-44 10-47M-22-33h44M-21-28h42M-20 30h40M-20 33h40M-17-27v56m34-56v56M-12-26V28M12-26V28M-8-34v-6h16v6M-7-25v52m14-52v52" />
      {range(12, (i) => (
        <path d={`M-12 ${i * 4 - 24}l24 3`} opacity=".84" />
      ))}
      {range(5, (i) => (
        <path d={`M${i * 7 - 14} 33v13`} />
      ))}
      <path d="M-2-27v54m4 0v-54" strokeWidth="1.6" />
    </g>
  );
}

function Headset() {
  return (
    <g transform="translate(200 90) rotate(-12)">
      {range(3, (i) => (
        <path
          d={`M${-65 + i * 4} 20v-21a${65 - i * 4} 62 0 0 1 ${130 - i * 8} 0v21`}
        />
      ))}
      <path d="M-47-36Q0-74 47-36M-67-4h12m110 0h12" />
      {[-1, 1].map((sign) => (
        <g
          key={sign}
          transform={`scale(${sign} 1) translate(53 31) rotate(14)`}
        >
          <rect
            x="-21"
            y="-34"
            width="27"
            height="68"
            rx="12"
            fill="var(--surface)"
          />
          {range(3, (i) => (
            <ellipse cx={6 + i * 5} rx="15" ry="33" fill="var(--surface)" />
          ))}
          <ellipse cx="16" rx="12" ry="28" />
          {range(8, (i) => (
            <path d={`M8 ${i * 5 - 17}h16`} />
          ))}
        </g>
      ))}
    </g>
  );
}

function Speakers() {
  return [-1, 1].map((sign) => (
    <g
      key={sign}
      transform={`translate(${200 + sign * 50} 92) scale(${sign} 1)`}
    >
      <path d="M-38-50l20-9 70 5v98l-20 10zM32-45l20-9M32-45v99M-38-50l70 5M-38-50v98" />
      <g transform="translate(-3 0) skewY(4)">
        <rect x="-32" y="-44" width="64" height="94" rx="3" />
        <circle cy="-24" r="14" />
        <circle cy="-24" r="7" />
        {[9, 20, 24, 27].map((r) => (
          <circle key={r} cy="19" r={r} />
        ))}
        {range(8, (i) => (
          <circle
            cx={Math.sin((i * pi) / 4) * 25.5}
            cy={19 + Math.cos((i * pi) / 4) * 25.5}
            r=".7"
          />
        ))}
      </g>
    </g>
  ));
}
const pi = Math.PI;

function ResponseCurve() {
  return (
    <g transform="translate(86 42)">
      {range(6, (i) => (
        <path d={`M0 ${20 * i}h228`} opacity=".32" />
      ))}
      {range(13, (i) => (
        <path d={`M${19 * i} 0v100`} opacity=".24" />
      ))}
      <path
        d="M0 52Q44 48 71 57T138 49T175 29T222 75"
        strokeDasharray="5 5"
        opacity=".85"
      />
      <path
        d="M0 39Q28 25 59 44T108 60T152 44Q164 25 177 18T193 56L203 41L212 78L220 63L228 83"
        strokeWidth="2.5"
      />
      <circle cx="177" cy="18" r="4" fill="var(--surface)" />
      <path d="M177 0v100" strokeDasharray="3 4" />
    </g>
  );
}

function Chip() {
  return (
    <g transform="translate(200 94) scale(1 .7) rotate(36)">
      {range(4, (i) => (
        <g transform={`rotate(${90 * i})`}>
          {range(10, (j) => (
            <g transform={`translate(${j * 9 - 40.5} -50)`}>
              <rect x="-2" y="-12" width="4" height="12" />
              <path d={`M0-12 v-${(j % 3) * 5 + 6} l${j < 5 ? -10 : 10}-10`} />
              <circle cx={j < 5 ? -11 : 11} cy={-29 - (j % 3) * 5} r="2" />
            </g>
          ))}
        </g>
      ))}
      <rect
        x="-50"
        y="-50"
        width="100"
        height="100"
        rx="5"
        fill="var(--surface)"
      />
      <rect x="-45" y="-45" width="90" height="90" rx="6" />
      <circle cx="-35" cy="-35" r="4" />
      <text x="-24" y="4" fontSize="22" fontFamily="monospace">
        DAC
      </text>
      {range(3, (i) => (
        <path d={`M-24 ${13 + 5 * i} h${46 - i * 8}`} />
      ))}
    </g>
  );
}

function Driver() {
  return (
    <g transform="translate(194 93) rotate(-12)">
      {range(6, (i) => (
        <g transform={`translate(${i * 32 - 80} 0)`}>
          <ellipse rx="26" ry="57" fill="var(--surface)" />
          <ellipse rx="23" ry="52" />
          {i === 5 ? (
            range(12, (j) => <path d={`M${j * 3.5 - 19} -26v52`} />)
          ) : (
            <ellipse rx={i === 0 ? 10 : 18} ry={i === 0 ? 24 : 41} />
          )}
        </g>
      ))}
      <path d="M-80-60H80M-80 60H80" strokeDasharray="5 5" opacity=".7" />
    </g>
  );
}

function Turntable() {
  return (
    <g transform="translate(201 95) scale(1 .69) rotate(13)">
      <rect
        x="-106"
        y="-76"
        width="212"
        height="152"
        rx="5"
        fill="var(--surface)"
      />
      <rect x="-101" y="-71" width="202" height="142" rx="3" />
      {range(16, (i) => (
        <circle cx="-18" r={63 - i * 2.7} opacity={i % 4 ? 0.44 : 1} />
      ))}
      <circle cx="-18" r="4" />
      <path d="M48-46h29M54-58h17v25H54zM63-34V6L42 42" strokeWidth="3" />
      <path d="M42 34l8 5-12 18-8-5z" fill="var(--surface)" />
      <circle cx="-83" cy="52" r="8" />
      <path d="M-69 52h14" />
    </g>
  );
}

function Room() {
  return (
    <g transform="translate(200 94) scale(1 .55)">
      <path d="M0-110 117-28V41L0 118-117 41V-28ZM0-110V-38M-117 41 0-38 117 41M-117-28 0 51 117-28M0 51V118" />
      {[-1, 1].map((sign) => (
        <g key={sign} transform={`scale(${sign} 1)`}>
          <path d="M60-34 0 73 98 29 60-34" strokeDasharray="4 3" />
          <path
            d="M44-50l19-14 18 12v45L62 5 44-7zM44-50l18 13 19-15M62-37V5"
            fill="var(--surface)"
          />
          <ellipse cx="53" cy="-20" rx="6" ry="10" />
        </g>
      ))}
      <circle cy="73" r="9" />
    </g>
  );
}

function Analyzer() {
  return (
    <g transform="translate(70 95)">
      {range(44, (i) => {
        const h =
          (Math.sin(i * 0.69) * 0.32 + Math.cos(i * 0.28) * 0.3 + 0.72) *
          Math.sin((i * pi) / 44) *
          52;
        return (
          <path
            d={`M${i * 6} ${-h}v${h * 2}`}
            strokeWidth="3"
            strokeLinecap="round"
          />
        );
      })}
      <circle cx="130" r="66" strokeDasharray="2 5" />
      <circle cx="130" r="60" opacity=".5" />
    </g>
  );
}

const drawings = [
  <Wave />,
  <Converter />,
  <>
    <Tube transform="translate(145 95) rotate(-13) scale(.78)" />
    <Tube transform="translate(255 95) rotate(13) scale(.78)" />
    <Tube transform="translate(200 83)" />
  </>,
  <Headset />,
  <Converter recording />,
  <Speakers />,
  <ResponseCurve />,
  <Chip />,
  <Driver />,
  <Turntable />,
  <Room />,
  <Analyzer />,
];

export default function Artwork({ index }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 400 180"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinejoin="round"
    >
      <path
        d="M24 92h352M200 15v146M42 56h8m-4-4v8m304 69h8m-4-4v8m-312-4h8m-4-4v8m304-77h8m-4-4v8"
        opacity=".28"
        strokeDasharray="5 3"
      />
      {drawings[index]}
    </svg>
  );
}
