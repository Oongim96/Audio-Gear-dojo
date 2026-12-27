const orange = "#ff9668";
const mint = "#62d9c2";
const grey = "#9299a6";
const panel = "#20252a";
const paper = "#f1f2f5";

const repeat = (n, draw) =>
  Array.from({ length: n }, (_, i) => <g key={i}>{draw(i)}</g>);

const label = (x, y, text, fill = paper) => (
  <text x={x} y={y} style={{ fill, fontSize: 14 }}>
    {text}
  </text>
);

function Pair({ children }) {
  return (
    <>
      <path d="M180 16v122" stroke={grey} opacity=".35" />
      {repeat(2, (i) => (
        <g transform={`translate(${90 + i * 180} 0)`}>{children(i)}</g>
      ))}
    </>
  );
}

function Files() {
  return (
    <>
      {label(116, 25, "저장 용량 예시")}
      {label(267, 25, "재생할 때의 PCM")}
      {repeat(3, (i) => (
        <g transform={`translate(0 ${51 + i * 38})`}>
          {label(38, 5, ["WAV", "FLAC", "MP3"][i])}
          <rect
            x="73"
            y="-7"
            width={[89, 54, 16][i]}
            height="14"
            rx="3"
            stroke="none"
            fill={i === 2 ? orange : mint}
          />
          <path d="M173 0h16m-5-5 5 5-5 5" stroke={grey} />
          {repeat(5, (j) => {
            const changed = i === 2 && (j === 1 || j === 3);
            return label(
              212 + 28 * j,
              5,
              [2, 6, 8, 5, 1][j] + (changed ? 1 : 0),
              changed ? orange : mint,
            );
          })}
        </g>
      ))}
    </>
  );
}

function Sampling() {
  return (
    <>
      <g stroke={grey} opacity=".42">
        {repeat(8, (i) => (
          <path d={`M79 ${22 + i * 12}h256`} />
        ))}
        {repeat(13, (i) => (
          <path d={`M${87 + i * 20} 22v84`} strokeDasharray="2 4" />
        ))}
      </g>
      <path d="M87 64C127 8 167 8 207 64S287 120 327 64" stroke={paper} />
      {repeat(13, (i) => (
        <circle
          cx={87 + i * 20}
          cy={22 + 12 * [4, 2, 1, 0, 1, 2, 4, 5, 6, 7, 6, 5, 4][i]}
          r="3.6"
          fill={orange}
          stroke="none"
        />
      ))}
      <path d="M76 22h-6v84h6" stroke={mint} />
      {label(37, 60, "크기", mint)}
      {label(37, 78, "8단계", mint)}
      <path d="M87 114v6h20v-6" />
      {label(98, 140, "샘플 간격", orange)}
      <path d="M186 135h86m-5-5 5 5-5 5" stroke={grey} />
      {label(307, 140, "시간")}
    </>
  );
}

function Headphones({ x, y }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d="M-20 8V0a20 20 0 0 1 40 0v8M-16-4a16 16 0 0 1 32 0" />
      {repeat(2, (i) => (
        <g transform={`scale(${i ? -1 : 1} 1)`}>
          <path d="M-14 1q-13 0-6 15l6 2Z" fill={panel} />
          <rect x="-15" y="-1" width="5" height="21" rx="2" fill={panel} />
        </g>
      ))}
    </g>
  );
}

function Dac() {
  return (
    <>
      {label(70, 24, "외장 DAC")}
      {label(228, 24, "헤드폰 앰프")}
      <g fill={panel} stroke={grey}>
        <rect x="13" y="36" width="114" height="95" rx="7" />
        <rect x="177" y="36" width="103" height="95" rx="7" />
      </g>
      {label(70, 57, "LINE OUT")}
      {label(228, 57, "LINE IN")}
      {repeat(2, (i) => (
        <g
          transform={`translate(0 ${79 + 31 * i})`}
          stroke={i ? "#ff8079" : paper}
        >
          <path d="M102 0h100" strokeWidth="3" />
          {repeat(2, (j) => (
            <g transform={`translate(${102 + 100 * j} 0)`}>
              <circle r="10" fill={panel} />
              <circle r="4" />
              {label(j ? 22 : -22, 5, i ? "R" : "L")}
            </g>
          ))}
        </g>
      ))}
      <rect x="24" y="84" width="26" height="11" rx="5" />
      <path d="M31 89.5h12" />
      {label(37, 116, "USB")}
      <circle cx="257" cy="91" r="10" />
      <path d="M257 91v17q0 10 10 10h28q12 0 12-12V89" />
      <Headphones x={321} y={69} />
    </>
  );
}

function Output() {
  return (
    <Pair>
      {(app) => (
        <>
          {label(0, 25, app ? "음악 앱 출력" : "시스템 출력")}
          <rect
            x="-73"
            y="38"
            width="146"
            height="92"
            rx="8"
            fill={panel}
            stroke={grey}
          />
          <path d="M-73 84H73" stroke={grey} opacity=".5" />
          <circle cx="-54" cy="61" r="7" stroke={grey} />
          {label(11, 66, app ? "시스템 기본값" : "내장 스피커")}
          <circle cx="-54" cy="107" r="7" stroke={mint} />
          <circle cx="-54" cy="107" r="3" fill={mint} stroke="none" />
          {label(11, 112, "USB DAC", mint)}
        </>
      )}
    </Pair>
  );
}

function Knob({ x, y }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      {repeat(11, (i) => (
        <path
          d="M0-20v-3"
          transform={`rotate(${i * 26 - 130})`}
          stroke={grey}
        />
      ))}
      <circle r="16" fill={panel} />
      <path d="M-10-10l6 6" strokeWidth="3" />
    </g>
  );
}

function Gain() {
  return (
    <>
      {label(49, 23, "게인")}
      {label(128, 23, "볼륨")}
      {label(258, 23, "출력 파형")}
      {repeat(2, (i) => (
        <g transform={`translate(0 ${56 + 59 * i})`}>
          {label(49, 5, i ? "HIGH" : "LOW", i ? orange : mint)}
          <Knob x={128} y={0} />
          <path d="M180 0h156" stroke={grey} opacity=".55" />
          <path
            d="M180 0q9.75-22 19.5 0t19.5 0t19.5 0t19.5 0t19.5 0t19.5 0t19.5 0t19.5 0"
            transform={`scale(1 ${i + 1})`}
            stroke={i ? orange : mint}
          />
        </g>
      ))}
    </>
  );
}

function Plugs() {
  return repeat(2, (i) => {
    const contacts = i
      ? ["L+", "L−", "R+", "R−", "접지"]
      : ["L", "R", "공통선"];
    const width = 200 / contacts.length;
    return (
      <g transform={`translate(84 ${52 + 71 * i})`}>
        {label(-48, 5, i ? "4.4 mm" : "3.5 mm")}
        <path
          d="M200-17h40l8 6v22l-8 6h-40ZM211-16v32m6-32v32m31-23h18m-18 14h18"
          stroke={grey}
          fill={panel}
        />
        {contacts.map((name, j) => {
          const color = { L: orange, R: mint }[name[0]] ?? grey;
          return (
            <g
              key={name}
              transform={`translate(${width * j} 0)`}
              stroke={color}
            >
              {label(width / 2, -21, name, color === grey ? paper : color)}
              <path d={`M${width / 2}-15v6`} />
              <path
                d={`M2-8H${width - 2}v16H2${j ? "Z" : "l-6-3-4 3-9-8 9-8 4 3Z"}`}
                fill={color}
                fillOpacity=".28"
              />
            </g>
          );
        })}
      </g>
    );
  });
}

function Drivers() {
  return (
    <Pair>
      {(planar) => (
        <>
          {label(0, 22, planar ? "평판형" : "다이내믹")}
          {planar ? (
            <>
              <rect
                x="-53"
                y="34"
                width="106"
                height="78"
                rx="8"
                stroke={grey}
                fill={panel}
              />
              <path
                d="M-52 42h92v10h-80v10h80v10h-80v10h80v10h-80v10h92"
                strokeWidth="3"
              />
            </>
          ) : (
            <>
              <circle cy="73" r="41" stroke={grey} fill={panel} />
              <circle cy="73" r="35" stroke={grey} />
              {repeat(4, (i) => (
                <circle cy="73" r={11 + 3 * i} />
              ))}
              <path d="M-40 67l20 6m40 0 20 6" />
            </>
          )}
          {label(
            0,
            140,
            planar ? "막에 펼친 도선" : "가운데 감은 코일",
            orange,
          )}
        </>
      )}
    </Pair>
  );
}

function Cups() {
  return (
    <Pair>
      {(closed) => (
        <>
          {label(0, 23, closed ? "밀폐형" : "개방형")}
          <path
            d="M-48 50q12-22 35-11l11 9v54l-11 9q-23 11-35-11"
            stroke={grey}
          />
          <path
            d="M-48 50v50"
            strokeDasharray={closed ? undefined : "3 7"}
            strokeWidth="4"
          />
          <path d="M-11 50v50M-16 53q-16 22 0 44" />
          <g stroke={grey} fill={panel}>
            <rect x="0" y="34" width="20" height="21" rx="6" />
            <rect x="0" y="95" width="20" height="21" rx="6" />
            <path d="M26 75c-9-26 24-29 20-5l-5 16c-2 15-16 12-13 3l6-12q7-12-2-14" />
          </g>
          <path
            d="M-28 67q-5 8 0 16m-8-21q-8 13 0 26M-3 66q6 9 0 18m8-22q9 13 0 26"
            stroke={mint}
          />
          {!closed && (
            <path d="M-59 61q-8 14 0 28m-10-34q-11 20 0 40" stroke={mint} />
          )}
          {label(0, 140, closed ? "뒷면이 막혀요" : "뒤로 소리가 새요")}
        </>
      )}
    </Pair>
  );
}

function EarTips() {
  return (
    <Pair>
      {(sealed) => (
        <>
          {label(0, 23, sealed ? "잘 맞는 팁" : "헐거운 팁")}
          <path
            d="M-51 35q15 12 31 12h87M-51 115q15-12 31-12h87"
            stroke={grey}
            strokeWidth="4"
          />
          <path
            d="M-40 66h50v18h-50M-41 65q-34-20-34 10t34 10Z"
            fill={panel}
            stroke={grey}
          />
          <path
            transform={sealed ? undefined : "translate(0 21) scale(1 .72)"}
            d="M-13 66H15Q5 42-24 48L-32 55Q-16 54-13 66ZM-13 84H15Q5 108-24 102L-32 95Q-16 96-13 84Z"
            stroke={sealed ? mint : orange}
            fill={sealed ? mint : orange}
            fillOpacity=".3"
          />
          <path
            d="M24 68q4 7 0 14m10-18q7 11 0 22m10-26q10 15 0 30"
            stroke={mint}
          />
          {!sealed && <path d="M21 64Q11 52 0 52h-39m6-5-6 5 6 5" />}
          {label(
            0,
            140,
            sealed ? "귓구멍에 밀착" : "틈으로 압력이 샘",
            sealed ? mint : orange,
          )}
        </>
      )}
    </Pair>
  );
}

function Equalizer() {
  return (
    <>
      <path
        d="M63 40h270M63 106h270M198 40v66"
        stroke={grey}
        strokeDasharray="4 4"
      />
      {label(33, 45, "0 dB")}
      {label(33, 111, "−2 dB", orange)}
      {label(198, 24, "벨 필터 · Q 1")}
      <path
        d="M63 42C107 44 126 50 153 60S179 106 198 106S216 70 243 60S289 44 333 42"
        strokeWidth="2.8"
      />
      <circle cx="198" cy="106" r="4" fill={orange} />
      {repeat(3, (i) =>
        label(
          108 + 90 * i,
          139,
          `${[62.5, 250, 1000][i]} Hz`,
          i === 1 ? orange : paper,
        ),
      )}
    </>
  );
}

function Mic({ x, y }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x="-12" y="-25" width="24" height="50" rx="11" fill={panel} />
      <path d="M-12-3h24M-11-10h7m-7-6h7m8 0h7m-7 6h7M-6 24v6H6v-6" />
      <circle cy="8" r="2" fill={orange} />
    </g>
  );
}

function Interface() {
  return (
    <>
      <rect
        x="80"
        y="39"
        width="200"
        height="81"
        rx="7"
        stroke={grey}
        fill={panel}
      />
      <Mic x={36} y={70} />
      <Headphones x={322} y={69} />
      <path d="M36 100v7q0 7 7 7h14q9 0 9-9V93q0-9 9-9h29M256 84h30q9 0 9 9v11q0 10 8 10h23q10 0 10-10V89" />
      <circle cx="104" cy="84" r="10" />
      <circle cx="256" cy="84" r="10" />
      <path d="M180 39v81" stroke={grey} opacity=".5" />
      <Knob x={146} y={83} />
      <Knob x={214} y={83} />
      {label(132, 26, "GAIN", orange)}
      {label(231, 26, "PHONES", orange)}
      {label(128, 142, "녹음 크기")}
      {label(232, 142, "듣는 크기")}
    </>
  );
}

function Phantom() {
  return (
    <>
      <rect
        x="19"
        y="17"
        width="322"
        height="120"
        rx="10"
        fill={panel}
        stroke={grey}
      />
      {label(97, 42, "마이크 입력 · XLR")}
      <circle cx="97" cy="88" r="36" stroke={grey} />
      <circle cx="97" cy="88" r="30" />
      <path d="M90 58v6h14v-6" stroke={grey} />
      <g fill="#101315" stroke={paper}>
        <circle cx="84" cy="81" r="5" />
        <circle cx="110" cy="81" r="5" />
        <circle cx="97" cy="103" r="5" />
      </g>
      <path d="M179 32v90" stroke={grey} opacity=".5" />
      {label(257, 42, "팬텀 전원")}
      <rect x="216" y="58" width="82" height="31" rx="15" stroke={mint} />
      <circle cx="232" cy="73.5" r="10" fill={mint} stroke="none" />
      {label(270, 79, "OFF", mint)}
      {label(257, 116, "+48 V")}
    </>
  );
}

function Recording() {
  return (
    <>
      <path
        d="M27 15l17 22q3 5-10 7l7 9-5 5q8 3 0 8l2 12q-2 8-21 5M20 54l16 4"
        stroke={paper}
      />
      <path d="M53 50l29-6M53 58h35M53 66l29 6" strokeDasharray="5 4" />
      <ellipse cx="105" cy="56" rx="6" ry="29" stroke={grey} fill={panel} />
      <path d="M105 85q0 13 14 13h25" stroke={grey} />
      <Mic x={144} y={56} />
      <path d="M144 86v16M56 21h76M56 17v8m76-8v8" stroke={grey} />
      {label(90, 131, "입과 마이크는 한 뼘")}
      {label(265, 26, "입력 피크")}
      {repeat(12, (i) => (
        <rect
          x={195 + 12 * i}
          y="59"
          width="8"
          height="23"
          rx="1"
          fill={i < 9 ? mint : grey}
          opacity={i < 9 ? 1 : 0.3}
          stroke="none"
        />
      ))}
      <path d="M301 46v44M337 46v44" />
      {label(301, 107, "−12", mint)}
      {label(336, 107, "0", orange)}
      {label(266, 131, "dBFS")}
    </>
  );
}

function Monitoring() {
  return (
    <>
      <path d="M113 23v103m47-103v103" stroke={grey} strokeDasharray="3 4" />
      <path d="M113 25h47m-41-5-6 5 6 5m35-10 6 5-6 5" />
      {label(208, 30, "시간차", orange)}
      {repeat(2, (i) => (
        <g transform={`translate(0 ${59 + i * 54})`}>
          {label(55, 5, i ? "앱 경유" : "직접 듣기")}
          <path d="M99 0h242" stroke={grey} opacity=".55" />
          <g
            transform={`translate(${113 + 47 * i} 0)`}
            stroke={i ? orange : mint}
            strokeWidth="3"
          >
            {[3, 7, 17, 20, 12, 17, 8, 6, 4, 2, 5, 8, 13, 16, 10, 9, 4, 2].map(
              (h, j) => (
                <path key={j} d={`M${j * 9} ${-h}v${h * 2}`} />
              ),
            )}
          </g>
        </g>
      ))}
    </>
  );
}

function Speaker({ x, y, scale = 1 }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <rect
        x="-21"
        y="-32"
        width="42"
        height="64"
        rx="4"
        stroke={grey}
        fill={panel}
      />
      <circle cy="-17" r="7" />
      <circle cy="10" r="15" />
      <circle cy="10" r="6" />
    </g>
  );
}

function Amplifiers() {
  return (
    <Pair>
      {(external) => (
        <>
          {label(0, 23, external ? "패시브" : "액티브")}
          {!external && (
            <rect
              x="-43"
              y="35"
              width="116"
              height="86"
              rx="6"
              stroke={grey}
              strokeDasharray="4 3"
            />
          )}
          <Speaker x={44} y={78} />
          <rect x="-35" y="59" width="45" height="38" rx="4" fill={panel} />
          {label(-13, 83, "앰프", orange)}
          <path d="M-75 78h40m-6-5 6 5-6 5" stroke={mint} />
          <path d="M10 72h13m-13 12h13" />
          {label(-58, 63, "라인", mint)}
          {label(0, 142, external ? "외장 앰프 → 스피커" : "스피커 안에 앰프")}
        </>
      )}
    </Pair>
  );
}

function Placement() {
  return (
    <>
      <path d="M120 29H240L180 133Z" stroke={mint} strokeDasharray="5 4" />
      {repeat(2, (i) => (
        <g transform={`translate(${120 + i * 120} 29) rotate(${i ? 30 : -30})`}>
          <rect x="-18" y="-12" width="36" height="24" rx="3" fill={panel} />
          <path d="M-13 12v4h26v-4M-9 21q9 4 18 0" />
        </g>
      ))}
      <path d="M160 98a40 40 0 0 1 40 0" stroke={grey} />
      {label(180, 85, "60°")}
      {label(180, 21, "1 m", mint)}
      {label(116, 94, "1 m", mint)}
      {label(244, 94, "1 m", mint)}
      <path d="M166 130q-10-6-4 6l5 1m27-7q10-6 4 6l-5 1" stroke={paper} />
      <circle cx="180" cy="133" r="14" fill={panel} stroke={paper} />
      <path d="M176 119l4-6 4 6" stroke={paper} />
    </>
  );
}

function Swap() {
  return (
    <Pair>
      {(swapped) => (
        <>
          {label(0, 22, swapped ? "출력 선 교환 후" : "교환 전")}
          <rect
            x="-62"
            y="32"
            width="124"
            height="27"
            rx="5"
            fill={panel}
            stroke={grey}
          />
          {label(-40, 51, "L", orange)}
          {label(40, 51, "R", mint)}
          <path
            d={swapped ? "M-40 59L40 97" : "M-40 59V97"}
            strokeDasharray="4 4"
          />
          <path
            d={swapped ? "M40 59L-40 97" : "M40 59V97"}
            stroke={mint}
            strokeWidth="2.5"
          />
          {repeat(2, (i) => (
            <g transform={`translate(${i ? 40 : -40} 119)`}>
              <Speaker x={0} y={0} scale={0.7} />
              {i === swapped ? (
                <path d="M-7-7 7 7M-7 7 7-7" stroke={paper} strokeWidth="3" />
              ) : (
                <path d="M21-8q6 8 0 16m7-20q9 12 0 24" stroke={mint} />
              )}
            </g>
          ))}
        </>
      )}
    </Pair>
  );
}

function Tracks() {
  return (
    <>
      <Mic x={41} y={36} />
      <path d="M41 66h25q12 0 12-12V40h24" />
      <g stroke={mint}>
        <path
          d="M26 101q-20 3-11 22t24 6q3-6 12-5t4-11l-6-3 21-16-6-6-22 16q-10-11-16-3Z"
          fill={panel}
        />
        <path d="M27 119l39-28m-42 25 6 7M30 136q33 16 45-11l6-13h21" />
      </g>
      {repeat(2, (i) => (
        <g transform={`translate(0 ${40 + i * 72})`} stroke={i ? mint : orange}>
          <circle cx="116" r="14" fill={panel} />
          {label(116, 5, i + 1)}
          {label(161, 5, i ? "악기" : "마이크")}
          <rect x="200" y="-24" width="142" height="48" rx="4" fill={panel} />
          {repeat(26, (j) => {
            const h = i
              ? 17 * Math.exp(-(j % 9) / 5)
              : 2 + 15 * Math.sin(j * 0.33) ** 2;
            return (
              <path d={`M${209 + 5 * j} ${-h}v${2 * h}`} strokeWidth="2.5" />
            );
          })}
        </g>
      ))}
    </>
  );
}

const figures = {
  4: [
    Files,
    "FLAC은 원래 숫자를 그대로 복원하지만 MP3는 일부 값이 달라질 수 있어요.",
  ],
  5: [
    Sampling,
    "가로 간격은 샘플링 주파수가 정해요. 세로는 3비트라서 8단계로 나뉘어요.",
  ],
  6: [
    Dac,
    "DAC의 좌우 라인 출력을 앰프의 같은 쪽 입력에 잇고, 헤드폰은 앰프에 꽂아요.",
  ],
  7: [
    Output,
    "시스템과 음악 앱에서 같은 USB DAC를 고르세요. 앱이 시스템 기본값을 따라도 돼요.",
  ],
  10: [
    Gain,
    "같은 입력에 볼륨 눈금도 같다면, 게인이 높을수록 출력 파형이 커져요.",
  ],
  11: [
    Plugs,
    "3.5 mm의 공통선과 달리 4.4 mm 밸런스 출력의 L−와 R−는 서로 연결하면 안 돼요.",
  ],
  12: [
    Drivers,
    "다이내믹은 가운데 코일에, 평판형은 막에 넓게 펼친 도선에 힘이 작용해요.",
  ],
  13: [
    Cups,
    "밀폐형은 뒷면이 막혀 있어 소리가 덜 새요. 패드가 잘 맞아야 효과가 커요.",
  ],
  14: [
    EarTips,
    "이어팁 주위로 공기가 새면 저음이 약해져요. 깊이 밀지 말고 크기와 각도를 바꿔 보세요.",
  ],
  15: [Equalizer, "중심인 250 Hz에서 2 dB 줄고, 멀어질수록 변화가 작아져요."],
  16: [
    Interface,
    "입력 게인은 녹음할 신호를 바꾸고, 헤드폰 음량은 내 귀에 들리는 크기만 바꿔요.",
  ],
  17: [
    Phantom,
    "팬텀 전원을 끄고 마이크를 연결하세요. 설명서에서 필요하다고 확인한 뒤에만 켜세요.",
  ],
  18: [
    Recording,
    "팝 필터로 입김을 막고, 가장 크게 말할 때도 피크가 −12 dBFS 근처에 오도록 맞춰 보세요.",
  ],
  19: [
    Monitoring,
    "앱을 거친 목소리는 조금 늦게 도착해요. 두 번 들린다면 듣는 경로를 하나만 남기세요.",
  ],
  20: [
    Amplifiers,
    "액티브에는 라인 신호를 바로 보내요. 패시브에는 외장 앰프의 스피커 출력을 연결해요.",
  ],
  21: [
    Placement,
    "위에서 봤을 때 두 스피커와 머리가 정삼각형을 이루도록 놓고 시작하세요.",
  ],
  22: [
    Swap,
    "전원을 끄고 인터페이스 쪽 선만 맞바꿔요. 무음이 오른쪽으로 옮겨 가면 왼쪽 출력을 확인하세요.",
  ],
  23: [
    Tracks,
    "마이크와 기타를 서로 다른 입력에 꽂고 모노 트랙을 하나씩 배정하면 따로 편집할 수 있어요.",
  ],
};

export default function Foundation({ id }) {
  if (!figures[id]) return null;
  const [Diagram, caption] = figures[id];
  return (
    <figure className="lesson-figure">
      <svg viewBox="0 0 360 154" aria-hidden="true">
        <Diagram />
      </svg>
      <figcaption>{caption}</figcaption>
    </figure>
  );
}
