const orange = "#ff9668";
const mint = "#62d9c2";
const grey = "#9299a6";
const tau = 2 * Math.PI;

function Figure({ caption, children }) {
  return (
    <figure className="lesson-figure">
      <svg viewBox="0 0 360 154" aria-hidden="true">
        {children}
      </svg>
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

function Label({ x, y, color, children }) {
  return (
    <text x={x} y={y} style={{ fill: color, fontSize: 15 }}>
      {children}
    </text>
  );
}

function Guide({ d }) {
  return <path d={d} stroke={grey} strokeDasharray="4 5" opacity=".65" />;
}

function Dot({ x, y, color = orange }) {
  return <circle cx={x} cy={y} r="3.6" fill={color} stroke="none" />;
}

// Sample a continuous trace over a normalized horizontal interval.
function Trace({ x, width, y, color = orange, samples = 120 }) {
  const points = Array.from({ length: samples + 1 }, (_, i) => {
    const t = i / samples;
    return `${(x + width * t).toFixed(1)},${y(t).toFixed(1)}`;
  });
  return (
    <polyline points={points.join(" ")} stroke={color} strokeWidth="2.2" />
  );
}

function Spectrum() {
  return (
    <Figure caption="1 kHz 기본음을 빼면 고조파와 바닥에 깔린 잡음이 남아요.">
      <path d="M30 16V121H336" stroke={grey} />
      <Trace
        x={31}
        width={303}
        color={mint}
        y={(t) => 108 + 4 * Math.sin(245 * t) + 3 * Math.cos(77 * t)}
      />
      <path d="M99 106L103 33L107 108" strokeWidth="2.6" />
      <path
        d="M172 109L176 72L180 108M245 107L249 83L253 110"
        stroke={mint}
        strokeWidth="2.6"
      />
      <Label x={103} y={23} color={orange}>
        기본음
      </Label>
      <Label x={212} y={50} color={mint}>
        고조파
      </Label>
      <path d="M195 54L177 65M229 54L248 76" stroke={grey} />
      <Label x={308} y={94} color={mint}>
        잡음
      </Label>
      {[1, 2, 3, 4].map((k) => (
        <Label key={k} x={30 + k * 73} y={143}>
          {k} kHz
        </Label>
      ))}
    </Figure>
  );
}

function Noise() {
  return (
    <Figure caption="SNR이 100 dB로 같아도 기준 전압이 두 배면 잡음 전압도 두 배예요.">
      <Label x={61} y={24}>
        기준 전압
      </Label>
      <Label x={214} y={24}>
        잔류 잡음 확대 · 같은 눈금
      </Label>
      {[1, 2].map((n) => (
        <g key={n} transform={`translate(0 ${n * 55})`}>
          <Label x={61} y={5}>
            {2 * n} V
          </Label>
          <Guide d="M104 0H259" />
          <Trace
            x={104}
            width={155}
            color={n === 1 ? mint : orange}
            y={(t) =>
              n *
              (5 * Math.sin(194 * t) +
                4 * Math.cos(95 * t) +
                3 * Math.sin(67 * t))
            }
          />
          <Label x={304} y={5} color={n === 1 ? mint : orange}>
            {20 * n} µV
          </Label>
        </g>
      ))}
    </Figure>
  );
}

function PowerLimit() {
  return (
    <Figure caption="같은 32 Ω 부하에서 같은 왜곡 한도에 닿는 출력을 비교해요.">
      <path d="M60 17V119H339" stroke={grey} />
      <Label x={109} y={25}>
        THD+N
      </Label>
      <Label x={30} y={64}>
        0.1%
      </Label>
      <Guide d="M60 59H339M171 59V119M282 59V119" />
      <path d="M64 80Q96 112 140 98Q162 94 171 59L179 17" strokeWidth="2.5" />
      <path
        d="M64 90Q117 117 245 104Q273 101 282 59L290 17"
        stroke={mint}
        strokeWidth="2.5"
      />
      <Dot x={171} y={59} />
      <Dot x={282} y={59} color={mint} />
      <Label x={154} y={47} color={orange}>
        A
      </Label>
      <Label x={265} y={47} color={mint}>
        B
      </Label>
      <Label x={171} y={141}>
        300 mW
      </Label>
      <Label x={282} y={141}>
        600 mW
      </Label>
    </Figure>
  );
}

function VoltageDivider() {
  return (
    <Figure caption="앰프의 출력 저항이 8 Ω이면 이 이어폰에는 저역보다 고역 전압이 더 많이 걸려요.">
      <Label x={99} y={26} color={orange}>
        앰프 내부 전압 강하
      </Label>
      <Label x={253} y={26} color={mint}>
        이어폰 전압
      </Label>
      {[16, 32].map((ohms, i) => {
        const split = (240 * 8) / (8 + ohms);
        return (
          <g key={ohms} transform={`translate(97 ${44 + 52 * i})`}>
            <Label x={-49} y={22}>
              {i ? "고역" : "저역"} {ohms} Ω
            </Label>
            <rect width={split} height="34" fill={orange} fillOpacity=".15" />
            <rect
              x={split}
              width={240 - split}
              height="34"
              stroke={mint}
              fill={mint}
              fillOpacity=".15"
            />
            <Label x={split / 2} y={22}>
              {Math.round(split / 2.4)}%
            </Label>
            <Label x={120 + split / 2} y={22}>
              {Math.round(100 - split / 2.4)}%
            </Label>
          </g>
        );
      })}
    </Figure>
  );
}

function Equalizer() {
  const shelf = (t) => 4 / (1 + Math.exp(23 * (t - 0.6)));
  const bell = (t) => 3 * Math.exp(-(((t - 0.5) / 0.157) ** 2));
  return (
    <Figure caption="80 Hz에서는 두 필터의 효과가 약 +4 dB와 +2 dB라서 합이 +6 dB예요.">
      <path d="M51 17V120H337" stroke={grey} />
      <Guide d="M51 48H165V120" />
      <Label x={29} y={53}>
        +6
      </Label>
      <Label x={29} y={125}>
        0
      </Label>
      <Label x={27} y={22}>
        dB
      </Label>
      <Trace x={51} width={285} color={grey} y={(t) => 120 - 12 * shelf(t)} />
      <Trace x={51} width={285} color={mint} y={(t) => 120 - 12 * bell(t)} />
      <Trace x={51} width={285} y={(t) => 120 - 12 * (bell(t) + shelf(t))} />
      <Dot x={165} y={48} />
      <Label x={165} y={142}>
        80 Hz
      </Label>
      <Label x={286} y={29} color={orange}>
        합산 응답
      </Label>
      <Label x={284} y={56} color={grey}>
        저음 셸프
      </Label>
      <Label x={278} y={83} color={mint}>
        벨 필터
      </Label>
    </Figure>
  );
}

function AmplifierClasses() {
  const sine = (t) => Math.sin(tau * t);
  return (
    <Figure caption="A·AB·D는 음질 순위가 아니라 출력 소자가 전류를 흘리는 방식을 나타내요.">
      <Label x={30} y={31}>
        A
      </Label>
      <Label x={30} y={79}>
        AB
      </Label>
      <Label x={30} y={128}>
        D
      </Label>
      <Guide d="M56 45H230M56 92H230M56 138H230" />
      <Trace x={56} width={174} y={(t) => 25 - 13 * sine(t)} />
      <Trace
        x={56}
        width={174}
        y={(t) => 92 - 25 * Math.max(0, 0.25 + sine(t))}
      />
      <Trace
        x={56}
        width={174}
        color={mint}
        y={(t) => 92 - 25 * Math.max(0, 0.25 - sine(t))}
      />
      {Array.from({ length: 12 }, (_, i) => (
        <path
          key={i}
          d={`M${56 + 14.5 * i} 138v-28h${7.25 + 5 * sine((i + 0.5) / 12)}V138H${56 + 14.5 * (i + 1)}`}
        />
      ))}
      <Label x={291} y={31}>
        계속 흐름
      </Label>
      <Label x={291} y={79}>
        교대로 흐름
      </Label>
      <Label x={291} y={128}>
        펄스 폭 변화
      </Label>
    </Figure>
  );
}

function Ladder() {
  return (
    <Figure caption="R-2R 사다리에서 출력 쪽부터 한 자리씩 멀어질 때마다 비트의 기여도는 절반이 돼요.">
      <Label x={38} y={28}>
        출력
      </Label>
      <path
        d="M23 43H311V62M311 96V110m-13 0h26m-22 6h18m-13 6h8"
        stroke={grey}
      />
      {[0, 1, 2].map((i) => (
        <g key={i} transform={`translate(${80 + 80 * i} 43)`}>
          {i < 2 && (
            <>
              <rect x="20" y="-6" width="40" height="12" fill="#16191c" />
              <Label x={40} y={-18}>
                R
              </Label>
            </>
          )}
          <Dot x={0} y={0} />
          <path d="M0 0V19M0 53V71" stroke={mint} />
          <rect x="-6" y="19" width="12" height="34" stroke={mint} />
          <Label x={25} y={41} color={mint}>
            2R
          </Label>
          <Dot x={0} y={71} color={mint} />
          <Label x={0} y={94}>
            1/{2 ** (i + 1)}
          </Label>
        </g>
      ))}
      <rect x="305" y="62" width="12" height="34" stroke={mint} />
      <Label x={335} y={84} color={mint}>
        2R
      </Label>
      <Label x={34} y={137}>
        비중
      </Label>
    </Figure>
  );
}

function Coaxial() {
  return (
    <Figure caption="다이내믹과 BA를 함께 쓰면 하이브리드, 두 유닛의 소리 축까지 같으면 동축이에요.">
      <path
        d="M128 32H72Q36 32 36 78T72 124H128L223 98H310V58H223Z"
        stroke={grey}
      />
      <path
        d="M53 49H89V65H53ZM53 91H89V107H53ZM60 71H96V85H60Z"
        fill={orange}
        fillOpacity=".2"
      />
      <path
        d="M121 36L98 65Q119 78 98 91L121 120M98 65H75V69H98M98 91H75V87H98"
        strokeWidth="2.5"
      />
      <g stroke={mint}>
        <rect x="155" y="61" width="67" height="34" rx="4" />
        <path d="M222 71H243V85H222M163 87H207V69M162 69H214M174 79V92M181 79V92M188 79V92" />
      </g>
      <Guide d="M16 78H340" />
      <path d="M333 72L340 78L333 84" stroke={grey} />
      <Label x={92} y={22} color={orange}>
        다이내믹 · 저역
      </Label>
      <Label x={218} y={22} color={mint}>
        BA · 고역
      </Label>
      <Label x={287} y={122}>
        공통 소리 축
      </Label>
    </Figure>
  );
}

function Crossover() {
  const woofer = (t) => 1 / (1 + 2 ** (16 * (t - 0.5)));
  return (
    <Figure caption="위상이 같으면 교차점에서 우퍼와 트위터가 낸 절반씩의 음압이 더해져요.">
      <Label x={80} y={23} color={orange}>
        우퍼
      </Label>
      <Label x={195} y={23}>
        합친 음압
      </Label>
      <Label x={304} y={23} color={mint}>
        트위터
      </Label>
      <path d="M50 36V118H340" stroke={grey} />
      <path d="M50 36H340" stroke="#f1f2f5" strokeDasharray="5 4" />
      <Guide d="M50 77H195V118" />
      <Label x={25} y={41}>
        1
      </Label>
      <Label x={25} y={82}>
        0.5
      </Label>
      <Label x={25} y={123}>
        0
      </Label>
      <Trace x={50} width={290} y={(t) => 118 - 82 * woofer(t)} />
      <Trace x={50} width={290} color={mint} y={(t) => 36 + 82 * woofer(t)} />
      <Dot x={195} y={77} color="#f1f2f5" />
      <Label x={80} y={141}>
        저역
      </Label>
      <Label x={195} y={141}>
        2 kHz
      </Label>
      <Label x={304} y={141}>
        고역
      </Label>
    </Figure>
  );
}

function CurrentLimit() {
  return (
    <Figure caption="14 Ω에서 전류가 20 mA로 제한되면 최대 5.6 mW라서 계산에 필요한 10 mW에 못 미쳐요.">
      <path d="M54 18V119H338" stroke={grey} />
      <Label x={78} y={22}>
        14 Ω 부하
      </Label>
      <Guide d="M54 74.2H234V119M54 39H294.5V119" />
      <Trace x={54} width={180} color={mint} y={(t) => 119 - 44.8 * t * t} />
      <path
        d="M234 74.2Q264.25 59.15 294.5 39"
        strokeDasharray="5 4"
        strokeWidth="2.3"
      />
      <Dot x={234} y={74.2} color={mint} />
      <Dot x={294.5} y={39} />
      <Label x={170} y={64} color={mint}>
        한도 5.6 mW
      </Label>
      <Label x={250} y={28} color={orange}>
        필요량 10 mW
      </Label>
      <Label x={54} y={141}>
        0
      </Label>
      <Label x={218} y={141}>
        20 mA
      </Label>
      <Label x={302} y={141}>
        약 27 mA
      </Label>
    </Figure>
  );
}

function Sensitivity() {
  return (
    <Figure caption="같은 전압에서도 이 이어폰은 헤드폰보다 26 dB 크게 울려요. 교체할 땐 음량부터 낮추세요.">
      <Label x={60} y={21}>
        음압 (dB)
      </Label>
      <Label x={178} y={21} color={orange}>
        이어폰
      </Label>
      <Label x={283} y={21} color={mint}>
        300 Ω 헤드폰
      </Label>
      <path d="M52 31V121H322" stroke={grey} />
      <Guide d="M52 36H322V121M52 60.7H322M52 93H322" />
      <path d="M52 93L322 36" strokeWidth="2.5" />
      <path d="M52 117.7L322 60.7" strokeWidth="2.5" stroke={mint} />
      <Label x={26} y={41}>
        120
      </Label>
      <Label x={26} y={66}>
        94
      </Label>
      <Label x={26} y={98}>
        60
      </Label>
      {["1 mV", "10 mV", "100 mV", "1 V"].map((v, i) => (
        <Label key={v} x={52 + 90 * i} y={143}>
          {v}
        </Label>
      ))}
    </Figure>
  );
}

function Player() {
  return (
    <Figure caption="노트북 소리를 받으려면 DAP의 USB DAC 입력을, 외장 DAC로 보내려면 USB 출력을 골라요.">
      <rect x="16" y="51" width="68" height="43" rx="3" stroke={grey} />
      <path
        d="M16 94L9 102H91L84 94M31 73H38L43 66L48 84L54 59L59 73H70"
        stroke={grey}
      />
      <rect x="150" y="29" width="60" height="86" rx="7" />
      <rect x="157" y="38" width="46" height="48" rx="2" stroke={grey} />
      <path d="M174 54L188 62L174 70Z" fill={orange} />
      <circle cx="180" cy="100" r="7" />
      <rect x="273" y="56" width="75" height="40" rx="5" stroke={mint} />
      <circle cx="328" cy="76" r="12" stroke={mint} />
      <path d="M328 76L322 70M281 73H304M281 79H296" stroke={mint} />
      <path d="M85 76H143L136 70M143 76L136 82" />
      <path d="M211 76H266L259 70M266 76L259 82" stroke={mint} />
      <Label x={93} y={30} color={orange}>
        USB 입력
      </Label>
      <Label x={266} y={30} color={mint}>
        USB 출력
      </Label>
      <Label x={50} y={138}>
        노트북
      </Label>
      <Label x={180} y={138}>
        DAP
      </Label>
      <Label x={310} y={138}>
        외장 DAC
      </Label>
    </Figure>
  );
}

function Streamer() {
  return (
    <Figure caption="스트리머가 서버에서 직접 음악을 받으면 휴대폰은 재생 명령만 보내도 돼요.">
      <g stroke={mint}>
        {[16, 36].map((y) => (
          <g key={y} transform={`translate(26 ${y})`}>
            <rect width="55" height="17" rx="3" />
            <path d="M8 9H30M44 9H46" strokeWidth="3" />
          </g>
        ))}
        <path d="M90 35H208Q224 35 224 51V63H249L242 57M249 63L242 69" />
      </g>
      <rect x="38" y="84" width="31" height="55" rx="5" />
      <path d="M49 105L60 112L49 119ZM49 132H58" fill={orange} />
      <path d="M78 112H208Q224 112 224 96V89H249" strokeDasharray="5 5" />
      <path d="M242 83L249 89L242 95" />
      <Label x={54} y={73}>
        서버
      </Label>
      <Label x={153} y={24} color={mint}>
        음악 데이터
      </Label>
      <Label x={149} y={136} color={orange}>
        재생 명령
      </Label>
      <rect x="256" y="51" width="88" height="50" rx="5" stroke={grey} />
      <circle cx="325" cy="76" r="10" stroke={grey} />
      <Trace
        x={266}
        width={39}
        y={(t) => 76 - 8 * Math.sin(2 * tau * t)}
        color={mint}
      />
      <Label x={300} y={125}>
        스트리머
      </Label>
    </Figure>
  );
}

function Latency() {
  return (
    <Figure caption="건반을 누른 순간부터 첫 소리가 들릴 때까지가 지연이에요. 초당 전송량과는 다른 값이에요.">
      <Label x={45} y={50}>
        건반
      </Label>
      <Label x={45} y={113}>
        이어폰
      </Label>
      <path d="M83 56H115V32H274V56H337" strokeWidth="2.2" />
      <Guide d="M115 58V129M208 66V129" />
      <path
        d="M115 72H208M121 67L115 72L121 77M202 67L208 72L202 77"
        stroke={grey}
      />
      <Label x={161} y={64}>
        지연
      </Label>
      <Label x={115} y={22} color={orange}>
        누름
      </Label>
      <path d="M83 108H208" stroke={mint} />
      <Trace
        x={208}
        width={129}
        samples={220}
        color={mint}
        y={(t) => 108 - 24 * Math.sin(13 * tau * t) * Math.exp(-2 * t)}
      />
      <Label x={208} y={145} color={mint}>
        소리 시작
      </Label>
      <Label x={306} y={142}>
        시간 →
      </Label>
    </Figure>
  );
}

function Phono() {
  // RIAA playback time constants (µs), relative to 1 kHz.
  const gain = (hz) => {
    const magnitude = (us) => Math.hypot(1, tau * hz * us * 1e-6);
    return 20 * Math.log10(magnitude(318) / (magnitude(3180) * magnitude(75)));
  };
  const db = (t) => gain(20 * 1000 ** t) - gain(1000);
  return (
    <Figure caption="레코드에 새길 때 바꾼 저음과 고음의 균형은 포노 단에서 한 번만 되돌려요.">
      <Guide d="M24 74H336M201 38V119" />
      <Trace x={24} width={312} y={(t) => 74 + 2.5 * db(t)} />
      <Trace x={24} width={312} color={mint} y={(t) => 74 - 2.5 * db(t)} />
      <Label x={111} y={24} color={mint}>
        재생 보정
      </Label>
      <Label x={263} y={24} color={orange}>
        녹음 보정
      </Label>
      <Dot x={201} y={74} color="#f1f2f5" />
      <Label x={45} y={143}>
        20 Hz
      </Label>
      <Label x={201} y={143}>
        1 kHz 기준
      </Label>
      <Label x={312} y={143}>
        20 kHz
      </Label>
    </Figure>
  );
}

function StandingWave() {
  return (
    <Figure caption="길이 4 m인 방의 첫 축 모드에서는 약 43 Hz의 음압이 양쪽 벽에서 크고 가운데에서 작아요.">
      <path d="M32 24V117H328V24" stroke={grey} strokeWidth="3" />
      <Guide d="M180 75V117" />
      <Trace
        x={32}
        width={296}
        y={(t) => 117 - 78 * Math.abs(Math.cos(Math.PI * t))}
      />
      <Dot x={32} y={39} />
      <Dot x={328} y={39} />
      <Dot x={180} y={117} color={mint} />
      <Label x={180} y={24}>
        43 Hz 음압 크기
      </Label>
      <Label x={180} y={68} color={mint}>
        최소
      </Label>
      <Label x={36} y={140}>
        벽
      </Label>
      <Label x={180} y={140}>
        2 m
      </Label>
      <Label x={317} y={140}>
        벽 · 4 m
      </Label>
    </Figure>
  );
}

function Reflection() {
  return (
    <Figure caption="책상에 반사된 소리가 34.3 cm 더 이동하면 직접음보다 약 1 ms 늦게 도착해요.">
      <path d="M15 117H345M15 123H345" stroke={grey} strokeWidth="2.4" />
      <path
        d="M27 17H54V35H62V48H54V107H27ZM34 107V116M49 107V116"
        stroke={grey}
      />
      <path d="M62 42H298" strokeWidth="2.4" />
      <path
        d="M62 42L180 117L298 42M276 49L287 49L283 59"
        stroke={mint}
        strokeWidth="2.4"
      />
      <path d="M282 36L291 42L282 48" />
      <path
        d="M298 42C298 14 337 21 333 46C330 62 320 58 319 73C316 86 299 80 304 66L310 57Q298 50 309 40Q325 30 324 47"
        stroke={grey}
      />
      <Dot x={180} y={117} color={mint} />
      <Label x={180} y={29} color={orange}>
        직접음
      </Label>
      <Label x={180} y={83} color={mint}>
        반사음
      </Label>
      <Label x={180} y={144}>
        책상
      </Label>
    </Figure>
  );
}

function RoomCorrection() {
  return (
    <Figure caption="공통 봉우리는 EQ로 조금 낮추고, 한 자리에서만 보이는 골은 위치를 바꿔 확인해요.">
      <Guide d="M23 71H337M114 27V122M241 27V122" />
      <Label x={114} y={22} color={orange}>
        공통 봉우리
      </Label>
      <Label x={261} y={22} color={mint}>
        한 자리의 골
      </Label>
      {[grey, orange, mint].map((color, i) => (
        <Trace
          key={color}
          x={23}
          width={314}
          color={color}
          y={(t) =>
            71 +
            5 * Math.sin(18 * t + i * 2) -
            33 * Math.exp(-(((t - 0.29) / 0.1) ** 2)) +
            [6, -3, 51][i] * Math.exp(-(((t - 0.695) / 0.058) ** 2))
          }
        />
      ))}
      <Label x={114} y={143}>
        60 Hz
      </Label>
      <Label x={241} y={143}>
        95 Hz
      </Label>
    </Figure>
  );
}

function Subwoofer() {
  return (
    <Figure caption="80 Hz에서 크기가 같은 두 파형이 반 주기 어긋나면, 함께 틀어도 서로 상쇄돼요.">
      <Guide d="M86 45H339M86 88H339M117 24V106M243 24V106" />
      <Label x={43} y={50} color={orange}>
        메인
      </Label>
      <Label x={43} y={93} color={mint}>
        서브
      </Label>
      <Label x={43} y={136}>
        합산
      </Label>
      <Trace
        x={86}
        width={252}
        y={(t) => 45 - 16 * Math.sin(tau * (t + 0.125))}
      />
      <Trace
        x={86}
        width={252}
        color={mint}
        y={(t) => 88 + 16 * Math.sin(tau * (t + 0.125))}
      />
      <Dot x={117.5} y={29} />
      <Dot x={243.5} y={72} color={mint} />
      <path d="M86 131H338" stroke="#f1f2f5" strokeWidth="2.3" />
      <Label x={180} y={19}>
        ← 6.25 ms →
      </Label>
    </Figure>
  );
}

function ListeningCue() {
  const burst = (t, start, decay) =>
    t < start ? 0 : Math.exp(-(t - start) * decay);
  return (
    <Figure caption="두 번째 화음 뒤에 줄을 두 번 스치는 소리가 같은 시점에 다시 들리는지 확인해요.">
      <Guide d="M20 82H340" />
      <Trace
        x={20}
        width={320}
        samples={500}
        y={(t) =>
          82 -
          (32 * Math.sin(39 * tau * t) + 9 * Math.sin(64 * tau * t)) *
            (burst(t, 0.05, 8) + burst(t, 0.45, 10))
        }
      />
      {[251, 295].map((x) => (
        <g key={x}>
          <Guide d={`M${x} 45V115`} />
          <Trace
            x={x}
            width={26}
            color={mint}
            y={(t) => 82 - 17 * Math.cos(11 * tau * t) * (1 - t)}
          />
        </g>
      ))}
      <Label x={61} y={30}>
        첫 화음
      </Label>
      <Label x={168} y={30}>
        두 번째 화음
      </Label>
      <Label x={276} y={30} color={mint}>
        줄 스침 두 번
      </Label>
      <Label x={36} y={139}>
        0초
      </Label>
      <Label x={323} y={139}>
        10초
      </Label>
    </Figure>
  );
}

function Soundstage() {
  return (
    <Figure caption="무대가 더 넓게 느껴져도 가운데 목소리의 위치는 오히려 흐릿할 수 있어요.">
      {[91, 269].map((x, i) => {
        const halfWidth = i ? 76 : 50;
        return (
          <g key={x} transform={`translate(${x} 0)`}>
            <Label x={0} y={24}>
              {i ? "넓은 무대" : "좁은 무대"}
            </Label>
            <path d={`M${-halfWidth} 78Q0 8 ${halfWidth} 78`} stroke={grey} />
            <Dot x={-halfWidth} y={78} color={mint} />
            <Dot x={halfWidth} y={78} color={mint} />
            <Guide d={`M${-halfWidth} 78L0 124L${halfWidth} 78`} />
            <ellipse
              cy="50"
              rx={i ? 34 : 6}
              ry={i ? 16 : 6}
              fill={orange}
              fillOpacity={i ? ".18" : ".9"}
              strokeDasharray={i ? "3 4" : undefined}
            />
            <Label x={0} y={88} color={orange}>
              {i ? "퍼진 보컬" : "또렷한 보컬"}
            </Label>
            <path
              d="M-14 119A14 14 0 1 0 14 119Q10 108 4 108L0 101L-4 108Q-10 108 -14 119M-18 118V126M18 118V126"
              stroke={grey}
            />
          </g>
        );
      })}
    </Figure>
  );
}

function Separation() {
  return (
    <Figure caption="두 악기가 모두 120 Hz 부근에 에너지를 내면 이 대역을 줄일 때 킥과 베이스가 함께 바뀌어요.">
      <Label x={71} y={24} color={orange}>
        킥 드럼
      </Label>
      <Label x={283} y={24} color={mint}>
        베이스
      </Label>
      <rect
        x="148"
        y="36"
        width="64"
        height="83"
        stroke="none"
        fill={grey}
        fillOpacity=".19"
      />
      <path d="M22 119H338" stroke={grey} />
      <path
        d="M22 119C70 118 72 39 115 39S171 114 310 119Z"
        fill={orange}
        fillOpacity=".14"
        strokeWidth="2.3"
      />
      <path
        d="M53 119C127 118 172 51 226 51S280 115 338 119Z"
        stroke={mint}
        fill={mint}
        fillOpacity=".14"
        strokeWidth="2.3"
      />
      <Guide d="M180 36V119" />
      <Label x={180} y={24}>
        겹치는 대역
      </Label>
      <Label x={180} y={142}>
        120 Hz
      </Label>
    </Figure>
  );
}

function BlindTest() {
  // Binomial probabilities for 16 independent guesses at p = 1/2.
  const counts = [1, 16, 120, 560, 1820, 4368, 8008, 11440, 12870];
  return (
    <Figure caption="16번 모두 무작위로 골랐을 때 12번 이상 맞힐 확률은 약 3.8%예요.">
      <Label x={65} y={24}>
        무작위 추측
      </Label>
      <Label x={285} y={45} color={orange}>
        12회 이상
      </Label>
      <Label x={285} y={67} color={orange}>
        약 3.8%
      </Label>
      <path d="M266 75L255 94M254 87L255 94L262 91" />
      <path d="M18 119H342" stroke={grey} />
      {Array.from({ length: 17 }, (_, k) => {
        const height = (96 * counts[Math.min(k, 16 - k)]) / counts[8];
        return (
          <g key={k} transform={`translate(${28 + k * 19} 119)`}>
            <rect
              x="-7"
              y={-height}
              width="14"
              height={height}
              fill={k >= 12 ? orange : mint}
              stroke="none"
            />
            {k % 4 === 0 && (
              <Label x={0} y={23}>
                {k}회
              </Label>
            )}
          </g>
        );
      })}
    </Figure>
  );
}

// Lesson 24 already has an interactive frequency response plot in Measurements.
const figures = {
  25: Spectrum,
  26: Noise,
  27: PowerLimit,
  28: VoltageDivider,
  29: Equalizer,
  30: AmplifierClasses,
  31: Ladder,
  32: Coaxial,
  33: Crossover,
  34: CurrentLimit,
  35: Sensitivity,
  36: Player,
  37: Streamer,
  38: Latency,
  39: Phono,
  40: StandingWave,
  41: Reflection,
  42: RoomCorrection,
  43: Subwoofer,
  44: ListeningCue,
  45: Soundstage,
  46: Separation,
  47: BlindTest,
};

export default function Advanced({ id }) {
  const Illustration = figures[id];
  return Illustration ? <Illustration /> : null;
}
