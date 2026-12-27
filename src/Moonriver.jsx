import { useState } from "react";
import {
  ArrowLeft,
  Cable,
  ChevronRight,
  Ear,
  Headphones,
  Info,
} from "lucide-react";
import { requiredOutput } from "./audio";
import { aria2, dt770Limited, headphones, outputs } from "./matching";
import { Checklist, Flow, Save, Title } from "./shared";
import "./moonriver.css";

const dac = outputs.moonriver;
const pairs = [
  {
    model: aria2,
    label: "ARIA 2",
    Icon: Ear,
    plug: "3.5 mm부터 시작하세요",
    why: "작은 전압에도 소리가 크게 나는 이어폰이에요. 4.4 mm가 음질을 보장하지는 않아요. 써 보고 싶다면 재생을 멈추고 음량을 내린 뒤 케이블을 뽑아 동봉된 4.4 mm 밸런스 플러그로 교체하세요.",
    fit: "L·R을 확인하고 케이블을 귀 뒤로 넘겨요. 입을 살짝 벌려도 저음이 한쪽만 빠지지 않는지 들어 보세요. 좌우 팁 크기가 달라도 괜찮아요.",
  },
  {
    model: dt770Limited,
    label: "DT 770 PRO X",
    Icon: Headphones,
    plug: "기본 케이블은 3.5 mm로만",
    why: "헤드폰 쪽 3핀 미니 XLR은 좌우의 귀환선을 공유해요. 4.4 mm 밸런스 출력은 두 선을 따로 구동하므로 단순 변환 젠더로 합치면 앰프가 손상될 수 있어요.",
    fit: "패드가 귀를 감싸도록 길이를 맞추고, 안경다리나 머리카락 때문에 패드에 틈이 생기지 않는지 살펴보세요.",
  },
];

export function SetupLink() {
  return (
    <a className="setup-link" href="#gear/moonriver">
      <Cable aria-hidden />
      <span>
        <small>연결 실습 · MOONRIVER 3</small>ARIA 2와 DT 770 PRO X 100주년
        번갈아 쓰기
      </span>
      <ChevronRight size={18} aria-hidden />
    </a>
  );
}

export default function Moonriver() {
  const [pair, select] = useState(pairs[0]);
  const { model, label } = pair;
  const steps = [
    `재생을 멈추고 음량을 내려요. ${dac.input}`,
    dac.setup,
    model.cable,
    "플레이어와 문리버 3의 EQ·음장 효과를 꺼요. 익숙한 곡을 틀고 한 번에 한쪽 조절기만 조금씩 올려 작고 편안한 크기를 찾아요.",
    pair.fit,
  ];
  return (
    <div className="narrow moonriver">
      <div className="row">
        <a className="back" href="#gear">
          <ArrowLeft size={18} /> 장비 가이드
        </a>
        <Save link="gear/moonriver" />
      </div>
      <Title
        label="Listening setup"
        title="문리버 3 하나로 두 기기 번갈아 쓰기"
      >
        문리버 3은 USB로 받은 음악을 아날로그 신호로 바꾸고, 그 신호로
        이어폰이나 헤드폰을 직접 울려요. 편안한 음량에서 깨끗하게 들린다면
        앰프를 더 살 필요는 없어요.
      </Title>
      <div className="pair-selector" role="group" aria-label="연결할 장비">
        {pairs.map((item) => (
          <button
            key={item.label}
            aria-pressed={item === pair}
            onClick={() => select(item)}
          >
            <item.Icon size={24} aria-hidden />
            <span>
              {item.label}
              <small>
                {item.model.alias} · {item.model.ohms} Ω
              </small>
            </span>
          </button>
        ))}
      </div>
      <Flow items={["PC · 휴대폰", "MOONRIVER 3", "3.5 mm", label]} />
      <section className="panel" aria-live="polite">
        <small>
          {model.name} · {model.type}
        </small>
        <h2>{pair.plug}</h2>
        <p>{pair.why}</p>
      </section>
      <aside>
        <Info size={20} aria-hidden />
        교체 전에는 재생 정지 → 음량 최소 → 플러그 교체 순서를 지켜요. 특히
        헤드폰에서 아리아 2로 바꿀 때는 같은 설정으로 재생하면 갑자기 크게 들릴
        수 있어요.
      </aside>
      <Checklist key={label} steps={steps} />

      <h2>왜 볼륨을 다시 맞출까요?</h2>
      <p>
        아리아 2는 작은 전압으로도 크게 울려요. 그런데 사양표의 감도는 아리아
        2가 1 V, 100주년판이 1 mW를 넣었을 때의 소리 크기라서 122와 98을 바로
        비교할 수 없어요. 대신 같은 크기의 드럼 소리 하나를 내려면 각각 어느
        정도의 전압이 필요한지 볼게요.
      </p>
      <p>
        여기서 dB SPL은 귀에 닿는 소리의 압력 수준이에요. 100 dB는 큰
        헤어드라이어에 비길 정도라, 잠깐 강한 소리가 나는 상황을 계산으로만
        살펴봐요.{" "}
        <a className="unit-link" href="#lesson/9">
          감도와 전력 그림으로 이해하기 →
        </a>
      </p>
      <small>100 dB SPL 순간 피크 계산 예시 · 권장 청취 음량이 아니에요.</small>
      {pairs.map(({ model, label }) => (
        <a
          className="lesson-link"
          key={label}
          href={`#lab/match/${headphones.indexOf(model)}`}
        >
          <span>
            {label} · {model.ohms} Ω
            <small>
              {model.sensitivity} dB/{model.unit} · {model.frequency}
            </small>
          </span>
          <strong>
            {requiredOutput({ ...model, peak: 100 }).volts.toPrecision(3)} Vrms
          </strong>
          <ChevronRight size={18} aria-hidden />
        </a>
      ))}
      <p>
        이 계산에서는 100주년판이 더 높은 전압을 요구해요. 측정 주파수가 다르고
        밀착 상태도 달라서 두 수치의 비율을 노브 위치로 옮기면 안 돼요. 위
        모델을 눌러 실습실에서 피크를 바꿔 보세요.
      </p>
      <details>
        <summary>문리버 3 사양표의 2 V와 4 V는 무슨 뜻인가요?</summary>
        <p>
          제조사가 표기한 라인 출력 전압이에요({dac.lineOut}). 이어폰이나
          헤드폰을 연결하면 전류가 더 필요해져요. 이 값만으로 33 Ω이나 48 Ω에
          실제로 몇 mW까지 낼 수 있는지는 알 수 없어요.
        </p>
      </details>
      <details>
        <summary>아무 소리도 안 들리면 어디부터 확인하나요?</summary>
        <p>
          음량을 크게 올리지 말고 먼저 USB 장치 목록을 확인해요. 보이지 않으면
          PD 충전 단자 대신 데이터 입력에 연결했는지, 충전 전용 케이블을 쓰고
          있지 않은지 살펴봐요. 목록에 있다면 앱과 운영체제의 출력 장치, 음소거,
          문리버 3의 노브를 차례로 확인해요.
        </p>
      </details>
      <details>
        <summary>제조사 사양과 조작법 확인하기</summary>
        {[
          aria2,
          dt770Limited,
          dac,
          {
            name: "MOONDROP Japan · 볼륨 조절과 DSP",
            source:
              "https://prtimes.jp/main/html/rd/p/000000012.000170901.html",
          },
        ].map((item) => (
          <a
            key={item.source}
            className="related"
            href={item.source}
            target="_blank"
            rel="noreferrer"
          >
            {item.name}
            {item === dt770Limited && " (PDF)"} ↗
          </a>
        ))}
      </details>
    </div>
  );
}
