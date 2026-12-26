import { requiredOutput } from "./audio.js";

// Price ranges are illustrative budgets in 만 원, not live quotes.
const he400se = {
  name: "HIFIMAN HE400se",
  type: "개방형 평판형",
  sensitivity: 91,
  unit: "mW",
  assumed: true,
  plug: 3.5,
  price: [9, 15],
};

export const aria2 = {
  name: "MOONDROP ARIA 2",
  alias: "아리아 2",
  cable:
    "기본 케이블의 교체식 플러그 중 3.5 mm를 장착하고 같은 크기의 단자에 꽂아요.",
  separateAdapter: true,
  type: "인이어 · 싱글 다이내믹",
  ohms: 33,
  sensitivity: 122,
  unit: "V",
  frequency: "1 kHz",
  plug: 3.5,
  initial: "moonriver",
  source: "https://moondroplab.com/en/products/aria2",
  tip: "감도 122 dB는 1 mW가 아니라 1 V 기준이에요. 이어팁이 잘 밀착돼야 저음이 제대로 나요. 소리가 가볍다면 음량을 올리기 전에 양쪽 팁 크기를 바꿔 보세요.",
};

export const dt770Limited = {
  name: "beyerdynamic DT 770 PRO X Limited Edition",
  alias: "베이어다이나믹 770 100주년 한정판",
  cable:
    "3핀 미니 XLR을 왼쪽 이어컵에 잠길 때까지 꽂아요. 반대쪽 6.35 mm 나사식 젠더를 돌려 빼고 3.5 mm 플러그를 연결해요. 공통 접지인 기본 케이블에는 4.4 mm 변환 젠더를 쓰지 마세요.",
  type: "100주년 밀폐형 · STELLAR.45",
  ohms: 48,
  sensitivity: 98,
  unit: "mW",
  frequency: "500 Hz",
  plug: 3.5,
  initial: "moonriver",
  source: "https://api.beyerdynamic.de/amfile/file/download/file/1742/",
  tip: "일반 DT 770 PRO 80 Ω과 다른 모델이에요. 100주년판은 48 Ω에 분리형 3핀 미니 XLR 케이블을 써요. 안경다리나 머리카락으로 패드에 틈이 생기면 저음이 약해질 수 있어요.",
};

export const headphones = [
  {
    ...he400se,
    ohms: 32,
    source:
      "https://hifiman.com/attachments/file/20250211/20250211035004_73539.pdf",
    initial: "ka11",
    tip: "스텔스 마그넷 설명서 기준이에요. 낮은 임피던스라도 감도가 낮으면 전류가 많이 필요해요. 출력이 아쉽다면 USB 동글부터 비교해 보세요.",
  },
  {
    ...he400se,
    ohms: 25,
    source:
      "https://hifiman.com/attachments/file/20250219/20250219095709_76080.pdf",
    initial: "direct",
    tip: "25 Ω 설명서 기준이에요. 같은 전력에도 32 Ω 모델보다 더 많은 전류가 필요해요. 내 기기의 25 Ω 출력 사양을 먼저 확인하세요.",
  },
  {
    name: "Sennheiser HD 650",
    type: "개방형 다이내믹 · 고임피던스",
    ohms: 300,
    sensitivity: 103,
    unit: "V",
    frequency: "1 kHz",
    plug: 6.35,
    price: [38, 55],
    source:
      "https://cdn.sennheiser-hearing.com/product-documents/product-downloads/hd-650/instruction_manual/Instruction_manual_HD_650.pdf",
    initial: "k7",
    tip: "300 Ω에서는 전압 여유가 중요해요. 내 기기로 음량이 부족하다면 300 Ω 출력이 명시된 K7과 비교해 보세요.",
  },
  {
    name: "FiiO FT1",
    type: "밀폐형 다이내믹",
    ohms: 32,
    sensitivity: 98,
    unit: "mW",
    frequency: "1 kHz",
    plug: 3.5,
    price: [16, 24],
    source: "https://www.fiio.com/ft1",
    initial: "direct",
    tip: "제조사가 적은 113 dB/V와 98 dB/mW는 기준만 다른 같은 감도예요. 먼저 기본 3.5 mm 케이블로 연결해 보세요.",
  },
  {
    name: "Audio-Technica ATH-M40x",
    type: "밀폐형 다이내믹",
    ohms: 35,
    sensitivity: 98,
    unit: "mW",
    plug: 3.5,
    price: [12, 16],
    source: "https://www.audio-technica.co.jp/product/ATH-M40x",
    initial: "direct",
    tip: "먼저 노트북에 직접 연결해 보세요. 헤드폰의 최대 입력은 견딜 수 있는 한도이지, 앰프가 내야 할 출력이 아니에요.",
  },
  aria2,
  dt770Limited,
];

// Only single-ended ratings at loads listed in the linked specifications.
export const outputs = {
  direct: {
    name: "기존 단자",
    type: "직결",
    jack: 3.5,
    price: [0, 0],
    input:
      "노트북의 3.5 mm 헤드폰 단자를 써요. 내장 DAC와 앰프가 이미 소리를 내므로 별도 USB 케이블은 필요 없어요.",
    setup:
      "소리 설정에서 ‘헤드폰’을 선택해요. 단자가 없다면 USB 오디오를 지원하는 동글을 검토하세요.",
  },
  ka11: {
    name: "FiiO KA11",
    type: "USB 동글",
    jack: 3.5,
    price: [4, 6],
    ratings: { 32: 200 },
    source: "https://fiio.jp/products/ka11",
    input:
      "KA11 USB-C 버전의 일체형 케이블을 USB 오디오를 지원하는 PC나 휴대폰에 꽂아요. 전원도 여기서 받아요.",
    setup:
      "소리 설정에서 USB 오디오 장치를 선택하고 기기 음량이 최소인지 다시 확인하세요. 연결 전과 음량이 다를 수 있어요.",
  },
  k7: {
    name: "FiiO K7",
    type: "데스크톱",
    jack: 6.35,
    price: [24, 35],
    ratings: { 32: 1220, 300: 140 },
    source: "https://www.fiio.com/k7_parameters",
    input:
      "K7을 끄고 PC의 USB-A와 뒷면 USB-B를 동봉 데이터 케이블로 연결해요. 전용 전원 어댑터를 연결하고 게인은 L로 두세요.",
    setup:
      "볼륨을 최소로 두고 K7을 켜세요. 입력은 USB, 출력은 PO(헤드폰), PC 소리 출력은 K7으로 맞춰요.",
  },
  moonriver: {
    name: "MOONRIVER 3",
    type: "USB DAC·앰프",
    jack: 3.5,
    source: "https://moondroplab.com/en/products/moonriver3",
    // These are LineOut values, not power ratings into a headphone load.
    lineOut: "3.5 mm: 2 Vrms · 4.4 mm: 4 Vrms",
    input:
      "동봉된 USB-C 데이터 케이블로 PC나 휴대폰을 문리버 3의 USB 오디오 입력에 연결해요. PD 충전 단자와 구분하세요.",
    setup:
      "PC나 휴대폰의 소리 출력에서 USB DAC가 선택됐는지 확인해요. 문리버 3에는 독립적인 100단계 볼륨 조절기가 있어요. 재생 기기와 문리버 3 양쪽 모두 최소로 낮춰요.",
  },
};

export function estimate(headphone, output, peak, existingPower = "") {
  const required = requiredOutput({ ...headphone, peak });
  if (!required) return null;

  const { ohms, price, plug } = headphone;
  const rating =
    output === outputs.direct &&
    Number.isFinite(+existingPower) &&
    +existingPower > 0
      ? +existingPower
      : output.ratings?.[ohms];
  return {
    required,
    rating,
    meetsPeak:
      rating == null ? null : rating >= required.milliwatts * (1 - 1e-10),
    total:
      price && output.price
        ? price.map((amount, i) => amount + output.price[i])
        : null,
    cable:
      plug === output.jack
        ? (headphone.cable ??
          `기본 ${plug} mm 케이블을 헤드폰 출력에 바로 꽂아요.`)
        : `기본 ${plug} mm 케이블에 ${headphone.separateAdapter ? "별도의" : "동봉된"} ${plug} → ${output.jack} mm 변환 젠더를 끼워 헤드폰 출력에 꽂아요.`,
  };
}
