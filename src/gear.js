// 예산은 신품 구매를 계획할 때 참고할 대략적인 범위이며, 실시간 판매가가 아닙니다.
// 각 등급 안의 추천 순서는 해당 용도에서 가격 대비 장점이 큰 순입니다.
export const categories = [
  {
    name: "헤드폰",
    criterion:
      "유선 다이내믹 헤드폰 중 같은 예산에서 목소리와 악기를 구별하기 쉽고, 오래 쓰기 편하며 추가 장비 부담이 적은 순서예요.",
    tiers: [
      {
        name: "입문",
        budget: "약 5만~18만 원",
        picks: [
          {
            brand: "Audio-Technica",
            model: "ATH-M40x",
            why: "귀를 덮는 밀폐형이라 녹음할 때 반주가 마이크에 덜 들어가요.",
            caution: "귀를 누르는 힘이 강하게 느껴질 수 있어요.",
          },
          {
            brand: "Philips",
            model: "SHP9500",
            why: "귀 주변이 넉넉하고 통풍이 잘돼 집에서 긴 강의를 듣기 좋아요.",
            caution: "뒷면이 열린 구조라 옆 사람에게 소리가 들려요.",
          },
          {
            brand: "Sony",
            model: "MDR-7506",
            why: "말소리의 자음과 잡음이 잘 들려 인터뷰 녹음을 점검하기 좋아요.",
            caution: "고음이 날카롭게 들릴 수 있고 코일형 선이 길어요.",
          },
        ],
      },
      {
        name: "중급",
        budget: "약 18만~55만 원",
        picks: [
          {
            brand: "Sennheiser",
            model: "HD 560S",
            why: "저음이 목소리를 덜 가려 여러 곡의 음량 균형을 비교하기 좋아요.",
            caution: "외부 소리가 그대로 들어와 조용한 방에 잘 맞아요.",
          },
          {
            brand: "Beyerdynamic",
            model: "DT 770 PRO (80Ω)",
            why: "주변 소음을 줄여 주고 저음이 또렷해 드럼 반주에 맞춰 연주하기 좋아요.",
            caution: "휴대 기기에 바로 연결하면 음량이 부족할 수 있어요.",
          },
          {
            brand: "Sennheiser",
            model: "HD 600",
            why: "목소리와 어쿠스틱 악기의 음색을 집중해서 듣기 좋아요.",
            caution: "깊게 울리는 저음을 원한다면 조금 가볍게 들릴 수 있어요.",
          },
        ],
      },
      {
        name: "고급",
        budget: "약 55만~250만 원",
        picks: [
          {
            brand: "Focal",
            model: "Azurys",
            why: "밀폐형이면서 작은 휴대용 기기로도 음량을 내기 쉬워 집과 사무실에서 함께 쓰기 좋아요.",
            caution: "주변 소음을 전자식으로 지워 주는 기능은 없어요.",
          },
          {
            brand: "Meze Audio",
            model: "109 PRO",
            why: "머리 모양에 맞춰지는 밴드가 무게를 분산해 앨범을 길게 듣기 편해요.",
            caution: "심벌 소리처럼 높은 음이 두드러질 수 있어요.",
          },
          {
            brand: "Sennheiser",
            model: "HD 800 S",
            why: "악기 위치가 넓게 펼쳐져 대편성 오케스트라의 각 파트를 따라가기 좋아요.",
            caution: "귀 덮개가 크고 앰프에 따라 확보할 수 있는 음량이 달라요.",
          },
        ],
      },
    ],
    brands: [
      "Sennheiser",
      "Audio-Technica",
      "Sony",
      "Beyerdynamic",
      "Philips",
      "AKG",
      "Focal",
      "Meze Audio",
      "Shure",
      "Grado",
      "Austrian Audio",
      "Fostex",
      "Denon",
      "Bowers & Wilkins",
      "Bose",
      "JBL",
      "Koss",
      "ZMF",
      "Neumann",
      "Yamaha",
      "Final",
      "FiiO",
    ],
  },
  {
    name: "평판형 헤드폰",
    criterion:
      "가격 대비 저음의 선명함과 여러 악기가 겹칠 때의 구별감에 더해, 무게와 별도 앰프 비용까지 고려한 순서예요.",
    tiers: [
      {
        name: "입문",
        budget: "약 10만~40만 원",
        picks: [
          {
            brand: "HIFIMAN",
            model: "HE400se",
            why: "비교적 적은 비용으로 빠른 베이스 연주의 음 하나하나를 들어 보기 좋아요.",
            caution:
              "휴대폰용 작은 변환 어댑터만으로는 음량이 모자랄 수 있어요.",
          },
          {
            brand: "FiiO",
            model: "FT1 Pro",
            why: "비교적 가볍고 음량을 내기 쉬워 책상에서 첫 평판형으로 쓰기 좋아요.",
            caution: "이름이 비슷한 FT1은 밀폐형 다이내믹 모델이에요.",
          },
          {
            brand: "HIFIMAN",
            model: "SUNDARA",
            why: "기타와 타악기가 동시에 나오는 곡에서 각 악기의 윤곽을 듣기 좋아요.",
            caution: "둥근 귀 덮개가 큰 귀에 닿을 수 있어요.",
          },
        ],
      },
      {
        name: "중급",
        budget: "약 40만~100만 원",
        picks: [
          {
            brand: "HIFIMAN",
            model: "ANANDA Nano",
            why: "큰 귀 덮개 안에서 소리가 넓게 펼쳐져 공연 실황을 듣기 좋아요.",
            caution: "세로로 긴 패드가 턱까지 닿을 수 있어요.",
          },
          {
            brand: "Audeze",
            model: "MM-100",
            why: "노래와 반주의 크기 차이를 짚기 쉬워 보컬을 섞는 연습에 잘 맞아요.",
            caution: "머리를 조이는 느낌과 무게를 구매 전에 확인하세요.",
          },
          {
            brand: "FiiO",
            model: "FT5",
            why: "재질이 다른 두 종류의 이어패드로 착용감과 저음 차이를 비교할 수 있어요.",
            caution: "본체가 무거운 편이라 오래 쓰면 목이 피곤할 수 있어요.",
          },
        ],
      },
      {
        name: "고급",
        budget: "약 100만~250만 원",
        picks: [
          {
            brand: "Dan Clark Audio",
            model: "NOIRE X",
            why: "소리가 덜 새는 밀폐형이라 다른 사람과 방을 함께 쓰며 음악에 집중하기 좋아요.",
            caution: "작은 휴대용 앰프라면 충분한 음량이 나오는지 확인하세요.",
          },
          {
            brand: "Audeze",
            model: "LCD-X",
            why: "아주 낮은 음까지 따라가기 쉬워 전자음악에서 킥과 베이스를 구별하기 좋아요.",
            caution: "무게가 상당해 짧게라도 직접 착용해 보는 편이 좋아요.",
          },
          {
            brand: "HIFIMAN",
            model: "Arya Organic",
            why: "겹겹이 녹음된 현악기와 공연장의 잔향을 나눠 듣기 좋아요.",
            caution: "고음에 민감하다면 자주 듣는 곡으로 먼저 들어 보세요.",
          },
        ],
      },
    ],
    brands: [
      "HIFIMAN",
      "Audeze",
      "Dan Clark Audio",
      "FiiO",
      "Meze Audio",
      "MOONDROP",
      "Fostex",
      "Final",
      "Abyss",
      "Sendy Audio",
      "Sivga",
      "Monoprice",
      "ZMF",
      "Yamaha",
      "T+A",
      "Erzetich",
      "SJY Audio",
    ],
  },
  {
    name: "이어폰",
    criterion:
      "유선 커널형 중 같은 예산에서 노래와 반주가 균형 있게 들리고, 귀에 맞추기 쉽고, 휴대 기기로 쓰기 편한 순서예요.",
    tiers: [
      {
        name: "입문",
        budget: "약 2만~10만 원",
        picks: [
          {
            brand: "7Hz",
            model: "Salnotes Zero:2",
            why: "저음에 힘이 있어 출퇴근길에 팝이나 힙합의 박자를 따라가기 좋아요.",
            caution: "각진 본체가 작은 귓바퀴를 누를 수 있어요.",
          },
          {
            brand: "TANGZU",
            model: "WAN'ER S.G",
            why: "목소리가 가까이 들려 가사나 외국어 발음에 집중하기 좋아요.",
            caution:
              "강한 저음의 울림을 좋아하면 다소 얌전하게 들릴 수 있어요.",
          },
          {
            brand: "TRUTHEAR",
            model: "ZERO:RED",
            why: "동봉된 어댑터를 끼웠다 빼며 저음이 늘면 곡이 어떻게 달라지는지 들어 볼 수 있어요.",
            caution:
              "이어팁을 끼우는 부분이 굵어 귓구멍이 작으면 불편할 수 있어요.",
          },
        ],
      },
      {
        name: "중급",
        budget: "약 10만~35만 원",
        picks: [
          {
            brand: "TRUTHEAR",
            model: "HEXA",
            why: "저음이 과하게 부풀지 않아 보컬과 코러스의 차이를 듣기 좋아요.",
            caution:
              "묵직한 드럼 소리를 기대하면 힘이 부족하게 느껴질 수 있어요.",
          },
          {
            brand: "Sennheiser",
            model: "IE 200",
            why: "본체가 작고 가벼워 큰 이어폰이 부담스러운 사람에게 잘 맞아요.",
            caution: "이어팁을 끼우는 위치에 따라 저음의 양이 달라져요.",
          },
          {
            brand: "LETSHUOER",
            model: "S12 Pro",
            why: "빠른 기타 연주와 심벌 소리가 겹치는 록 음악에서 박자를 짚기 좋아요.",
            caution: "고음이 선명한 만큼 큰 음량에서는 피곤할 수 있어요.",
          },
        ],
      },
      {
        name: "고급",
        budget: "약 35만~120만 원",
        picks: [
          {
            brand: "MOONDROP",
            model: "Blessing 3",
            why: "악기가 많은 곡에서도 보컬의 숨소리와 반주를 나눠 듣기 좋아요.",
            caution: "본체가 큰 편이라 귀에 잘 고정되는지 확인하세요.",
          },
          {
            brand: "THIEAUDIO",
            model: "HYPE 4",
            why: "낮게 깔리는 베이스와 높은 전자음의 대비가 뚜렷해 댄스 음악에 잘 맞아요.",
            caution: "저음이 적은 담백한 소리를 원하면 부담스러울 수 있어요.",
          },
          {
            brand: "Sennheiser",
            model: "IE 600",
            why: "작은 금속 본체에 저음과 고음이 또렷해 이동 중에도 즐겨 듣기 좋아요.",
            caution:
              "케이블 단자가 안쪽으로 들어가 있어 교체할 때 호환 여부를 확인하세요.",
          },
        ],
      },
    ],
    brands: [
      "7Hz",
      "TANGZU",
      "TRUTHEAR",
      "Sennheiser",
      "LETSHUOER",
      "MOONDROP",
      "THIEAUDIO",
      "Etymotic",
      "Shure",
      "Westone Audio",
      "Final",
      "Sony",
      "Campfire Audio",
      "64 Audio",
      "DUNU",
      "Kiwi Ears",
      "SIMGOT",
      "KZ",
      "TinHiFi",
      "AFUL",
      "JVC",
      "FiiO",
      "Hidizs",
      "Elysian Acoustic Labs",
    ],
  },
  {
    name: "DAC·앰프 일체형",
    criterion:
      "디지털 소리를 유선 이어폰이나 헤드폰으로 바로 듣는 데 필요한 총비용, 연결 편의성, 음량 조절 범위를 기준으로 골랐어요.",
    tiers: [
      {
        name: "입문",
        budget: "약 1만~12만 원",
        picks: [
          {
            brand: "Apple",
            model: "USB-C-3.5mm 헤드폰 잭 어댑터",
            why: "이어폰 단자가 없는 USB-C 기기에 일반 유선 이어폰을 저렴하게 연결할 수 있어요.",
            caution: "일부 안드로이드 기기에서는 최대 음량이 낮을 수 있어요.",
          },
          {
            brand: "FiiO",
            model: "KA11",
            why: "작은 케이블 형태라 기본 어댑터로 음량이 아쉬울 때 휴대하기 좋아요.",
            caution: "USB-C와 라이트닝 제품 중 휴대폰에 맞는 단자를 고르세요.",
          },
          {
            brand: "MOONDROP",
            model: "DAWN PRO",
            why: "3.5mm와 4.4mm 이어폰을 번갈아 쓰고 본체 버튼으로 음량을 바꿀 수 있어요.",
            caution: "휴대폰에서 전원을 받아 배터리 소모가 늘어요.",
          },
        ],
      },
      {
        name: "중급",
        budget: "약 12만~45만 원",
        picks: [
          {
            brand: "Qudelix",
            model: "Qudelix-5K",
            why: "유선 이어폰을 블루투스로 쓰면서 앱으로 원하는 음역만 골라 조절할 수 있어요.",
            caution: "무선으로 사용할 때는 본체 배터리도 충전해야 해요.",
          },
          {
            brand: "FiiO",
            model: "K11",
            why: "PC와 광출력 기기를 함께 연결해 두고 책상에서 큰 다이얼로 음량을 맞추기 좋아요.",
            caution: "별도 전원이 필요하고 블루투스 입력은 없어요.",
          },
          {
            brand: "TOPPING",
            model: "DX3 Pro+",
            why: "리모컨으로 헤드폰과 액티브 스피커 출력을 전환해 책상과 소파에서 함께 쓰기 좋아요.",
            caution:
              "전면 헤드폰 단자는 3.5mm라 큰 플러그에는 변환 젠더가 필요해요.",
          },
        ],
      },
      {
        name: "고급",
        budget: "약 45만~140만 원",
        picks: [
          {
            brand: "TOPPING",
            model: "DX5 II",
            why: "여러 규격의 헤드폰 단자와 음색 조절 기능이 있어 헤드폰을 바꿔 가며 듣기 좋아요.",
            caution:
              "세밀한 음색 설정을 하려면 전용 프로그램 사용법을 익혀야 해요.",
          },
          {
            brand: "FiiO",
            model: "K9 AKM",
            why: "앞면 스위치로 입력과 증폭 단계를 바꿔 민감한 이어폰과 큰 헤드폰을 함께 쓰기 편해요.",
            caution: "본체가 크고 뒤쪽에 케이블을 꽂을 공간도 필요해요.",
          },
          {
            brand: "Chord Electronics",
            model: "Mojo 2",
            why: "배터리로 작동하고 본체에서 저음과 고음을 조절할 수 있어 장소를 옮겨 가며 듣기 좋아요.",
            caution:
              "버튼 색으로 설정을 표시해 처음에는 설명서를 참고해야 해요.",
          },
        ],
      },
    ],
    brands: [
      "Apple",
      "FiiO",
      "MOONDROP",
      "Qudelix",
      "TOPPING",
      "Chord Electronics",
      "iFi audio",
      "SMSL",
      "Shanling",
      "Questyle",
      "AudioQuest",
      "Hidizs",
      "Cayin",
      "iBasso",
      "Astell&Kern",
      "Luxury & Precision",
      "xDuoo",
      "RME",
      "Grace Design",
      "Burson Audio",
      "EarMen",
      "Fosi Audio",
    ],
  },
  {
    name: "단독 DAC",
    criterion:
      "별도 앰프나 액티브 스피커에 연결하는 용도로, 가격 대비 입력 선택지와 출력 호환성, 음량 조절 편의성을 따졌어요. 헤드폰은 바로 꽂을 수 없어요.",
    tiers: [
      {
        name: "입문",
        budget: "약 8만~30만 원",
        picks: [
          {
            brand: "SMSL",
            model: "SU-1",
            why: "작은 본체에 USB와 광입력이 있어 PC와 TV 소리를 기존 앰프로 보내기 좋아요.",
            caution:
              "출력 음량이 고정돼 있어 앰프나 스피커에서 음량을 조절해야 해요.",
          },
          {
            brand: "TOPPING",
            model: "E30 II Lite",
            why: "리모컨으로 음량을 조절할 수 있어 손이 닿지 않는 액티브 스피커와 쓰기 편해요.",
            caution:
              "스피커에 바로 연결할 때는 음량을 바꿀 수 있는 프리앰프 모드인지 확인하세요.",
          },
          {
            brand: "SMSL",
            model: "D-6s",
            why: "좌우 각각에 XLR 출력이 있어 녹음실용 스피커 두 대에 바로 연결하기 좋아요.",
            caution: "XLR 케이블은 스피커 한 대당 하나씩 필요해요.",
          },
        ],
      },
      {
        name: "중급",
        budget: "약 30만~80만 원",
        picks: [
          {
            brand: "TOPPING",
            model: "D50 III",
            why: "USB로 연결한 PC에서 특정 음역을 조절해 책상에서 부풀어 들리는 저음을 줄일 수 있어요.",
            caution: "밸런스 출력은 XLR이 아니라 6.35mm TRS 단자예요.",
          },
          {
            brand: "SMSL",
            model: "DO100 PRO",
            why: "HDMI ARC를 이용해 TV 소리를 오디오 시스템으로 보내기 편해요.",
            caution:
              "TV의 ARC 표시 단자에 연결하고 디지털 출력을 스테레오 PCM으로 맞추세요.",
          },
          {
            brand: "TOPPING",
            model: "E70",
            why: "전원 연동 단자가 있어 호환되는 앰프와 함께 켜고 끄기 편해요.",
            caution:
              "전원 연동에는 상대 기기의 12V 트리거 단자와 별도 케이블이 필요해요.",
          },
        ],
      },
      {
        name: "고급",
        budget: "약 80만~300만 원",
        picks: [
          {
            brand: "TOPPING",
            model: "D90 III SABRE",
            why: "RCA와 XLR 출력을 선택할 수 있어 헤드폰 앰프와 스피커를 번갈아 쓰기 좋아요.",
            caution:
              "한 가지 입력과 출력만 쓴다면 저렴한 모델로도 충분할 수 있어요.",
          },
          {
            brand: "Gustard",
            model: "R26",
            why: "유선 네트워크 입력이 있어 호환되는 음악 재생 서버를 별도 재생기 없이 연결할 수 있어요.",
            caution:
              "사용하는 앱의 네트워크 재생 방식과 유선 인터넷 환경을 확인하세요.",
          },
          {
            brand: "Chord Electronics",
            model: "Qutest",
            why: "작은 본체에서 출력 전압을 선택할 수 있어 기존 앰프의 입력 감도에 맞추기 좋아요.",
            caution:
              "아날로그 출력은 RCA뿐이고 일상적인 음량 조절은 앰프에서 해야 해요.",
          },
        ],
      },
    ],
    brands: [
      "SMSL",
      "TOPPING",
      "Gustard",
      "Chord Electronics",
      "Schiit Audio",
      "JDS Labs",
      "DENAFRIPS",
      "Holo Audio",
      "Musician Audio",
      "Soekris",
      "Matrix Audio",
      "T+A",
      "Ladder",
      "Ferrum",
      "Weiss Engineering",
      "dCS",
      "PS Audio",
      "Musical Fidelity",
      "Benchmark",
      "Aune",
    ],
  },
  {
    name: "헤드폰 앰프",
    criterion:
      "이미 DAC나 아날로그 출력이 있는 경우를 기준으로, 가격 대비 작은 음량의 조절 편의성, 헤드폰 구동 여유, 연결 단자를 비교했어요.",
    tiers: [
      {
        name: "입문",
        budget: "약 10만~30만 원",
        picks: [
          {
            brand: "TOPPING",
            model: "L30 II",
            why: "증폭 단계를 세 가지로 바꿀 수 있어 민감한 이어폰부터 큰 헤드폰까지 음량을 맞추기 좋아요.",
            caution:
              "입력은 RCA뿐이라 PC의 USB 단자에는 바로 연결할 수 없어요.",
          },
          {
            brand: "JDS Labs",
            model: "Atom Amp 2",
            why: "3.5mm와 RCA 입력을 버튼으로 바꿔 노트북과 DAC를 함께 쓰기 편해요.",
            caution:
              "해외에서 주문한다면 전원 어댑터가 국내 전압에 맞는지 확인하세요.",
          },
          {
            brand: "Schiit Audio",
            model: "Magni Unity (앰프 단독형)",
            why: "헤드폰을 빼면 뒤쪽 스피커 출력으로 전환돼 책상 위 음량 조절기를 하나로 줄일 수 있어요.",
            caution: "앰프 단독형과 USB DAC 내장 옵션을 구분해서 주문하세요.",
          },
        ],
      },
      {
        name: "중급",
        budget: "약 30만~75만 원",
        picks: [
          {
            brand: "iFi audio",
            model: "ZEN CAN 3",
            why: "버튼으로 저음을 보강할 수 있어 저음이 가볍게 들리는 헤드폰에 쓰기 좋아요.",
            caution: "같은 모양의 ZEN DAC와 달리 USB로 음악을 입력받지 않아요.",
          },
          {
            brand: "SMSL",
            model: "SH-9",
            why: "화면에 음량 단계가 표시돼 여러 헤드폰을 바꿔 쓸 때 이전 설정을 찾기 쉬워요.",
            caution: "스피커로 소리를 보낼 프리앰프 출력은 없어요.",
          },
          {
            brand: "Schiit Audio",
            model: "Midgard",
            why: "RCA와 XLR 입력을 모두 받아 가정용 DAC와 녹음 장비를 번갈아 쓰기 좋아요.",
            caution: "앞면 4핀 XLR은 일반적인 밸런스 출력과 구조가 달라요.",
          },
        ],
      },
      {
        name: "고급",
        budget: "약 75만~250만 원",
        picks: [
          {
            brand: "TOPPING",
            model: "A90 Discrete",
            why: "4.4mm와 4핀 XLR 등 여러 단자가 있어 헤드폰마다 케이블을 바꿀 필요가 적어요.",
            caution: "이어폰으로 바꿀 때는 증폭 단계와 음량을 먼저 낮추세요.",
          },
          {
            brand: "SPL",
            model: "Phonitor se",
            why: "좌우 소리를 조금씩 섞어 오래된 음반에서 악기가 한쪽 귀에만 몰리는 느낌을 줄여 줘요.",
            caution:
              "기본형은 아날로그 입력만 갖추고 디지털 입력은 선택 사양이에요.",
          },
          {
            brand: "Violectric",
            model: "HPA V202",
            why: "기본 증폭량을 미리 맞춰 두면 자주 쓰는 헤드폰에서 다이얼을 넓게 돌려 음량을 조절할 수 있어요.",
            caution:
              "기본 증폭량 설정은 뒷면에 있어 헤드폰마다 자주 바꾸기는 불편해요.",
          },
        ],
      },
    ],
    brands: [
      "TOPPING",
      "JDS Labs",
      "Schiit Audio",
      "iFi audio",
      "SMSL",
      "SPL",
      "Violectric",
      "Lake People",
      "Ferrum",
      "Burson Audio",
      "Cayin",
      "Feliks Audio",
      "Woo Audio",
      "xDuoo",
      "Aune",
      "Benchmark",
      "Rupert Neve Designs",
      "HeadAmp",
      "Niimbus",
      "Enleum",
      "Holo Audio",
    ],
  },
  {
    name: "오디오 인터페이스",
    criterion:
      "마이크와 악기를 녹음할 때 가격 대비 동시에 쓸 수 있는 입력 수, 녹음 중 내 소리를 듣는 편의성, 확장성을 기준으로 골랐어요.",
    tiers: [
      {
        name: "입문",
        budget: "약 6만~22만 원",
        picks: [
          {
            brand: "Audient",
            model: "EVO 4",
            why: "말하거나 연주하면 입력 크기를 자동으로 맞춰 줘 첫 녹음에서 소리가 찌그러지는 일을 줄이기 좋아요.",
            caution:
              "다이얼 하나를 여러 기능이 공유해 조절할 대상을 먼저 선택해야 해요.",
          },
          {
            brand: "Behringer",
            model: "U-PHORIA UMC202HD",
            why: "적은 비용으로 마이크 두 대를 연결해 두 사람의 대화를 따로 녹음할 수 있어요.",
            caution:
              "두 사람이 각자 헤드폰을 쓰려면 별도 분배 장비가 필요해요.",
          },
          {
            brand: "Focusrite",
            model: "Scarlett Solo (4세대)",
            why: "마이크 하나와 기타 하나를 동시에 연결해 노래와 연주를 따로 녹음하기 쉬워요.",
            caution:
              "마이크 입력은 한 개라 두 사람이 각자 마이크를 쓰는 녹음에는 맞지 않아요.",
          },
        ],
      },
      {
        name: "중급",
        budget: "약 22만~55만 원",
        picks: [
          {
            brand: "MOTU",
            model: "M2",
            why: "화면에 입력과 출력 크기가 동시에 보여 녹음 소리가 어디서 너무 커지는지 찾기 쉬워요.",
            caution:
              "마이크 두 대를 꽂으면 기타를 따로 꽂을 입력은 남지 않아요.",
          },
          {
            brand: "Focusrite",
            model: "Scarlett 4i4 (4세대)",
            why: "앞쪽에 마이크를 두고 뒤쪽에 전자피아노의 좌우 출력을 연결해 함께 녹음할 수 있어요.",
            caution:
              "입력 네 개 중 뒤쪽 두 개는 마이크용이 아닌 라인 입력이에요.",
          },
          {
            brand: "Solid State Logic",
            model: "SSL 2 MKII",
            why: "헤드폰 단자가 두 개라 별도 분배기 없이 가수와 녹음 담당자가 함께 들을 수 있어요.",
            caution:
              "두 단자가 음량 조절기를 공유해 각자 듣는 크기를 따로 맞출 수는 없어요.",
          },
        ],
      },
      {
        name: "고급",
        budget: "약 70만~230만 원",
        picks: [
          {
            brand: "Audient",
            model: "iD44 MKII",
            why: "마이크 네 대로 시작해 나중에 광단자로 입력을 늘릴 수 있어 밴드 녹음에 좋아요.",
            caution:
              "광단자로 마이크 수를 늘리려면 ADAT 출력이 있는 별도 장비가 필요해요.",
          },
          {
            brand: "RME",
            model: "Babyface Pro FS",
            why: "전용 믹서에서 방송 송출용 소리와 내가 들을 소리를 다르게 구성할 수 있어요.",
            caution:
              "처음에는 TotalMix FX에서 소리가 오가는 경로를 익혀야 해요.",
          },
          {
            brand: "Universal Audio",
            model: "Apollo Twin X DUO Gen 2",
            why: "본체에서 호환 효과를 처리해 녹음 중 가수가 잔향을 들으며 노래하기 좋아요.",
            caution:
              "USB-C 모양만으로는 호환되지 않으니 컴퓨터의 Thunderbolt 지원을 확인하세요.",
          },
        ],
      },
    ],
    brands: [
      "Audient",
      "Behringer",
      "Focusrite",
      "MOTU",
      "Solid State Logic",
      "RME",
      "Universal Audio",
      "PreSonus",
      "Steinberg",
      "Arturia",
      "Apogee",
      "Antelope Audio",
      "Native Instruments",
      "Tascam",
      "Zoom",
      "M-Audio",
      "Roland",
      "Yamaha",
      "Mackie",
      "Black Lion Audio",
      "Lynx Studio Technology",
      "ESI",
      "IK Multimedia",
      "Neumann",
    ],
  },
  {
    name: "액티브 스피커",
    criterion:
      "앰프가 내장된 스피커를 책상이나 작은 방에서 쓸 때 두 대 합계 가격 대비 소리의 균형, 설치 편의성, 공간에 맞춘 조절 기능을 따졌어요.",
    tiers: [
      {
        name: "입문",
        budget: "두 대 약 10만~40만 원",
        picks: [
          {
            brand: "Edifier",
            model: "MR4",
            why: "앞면에서 음량과 감상 모드를 바꿀 수 있어 PC 한 대로 음악과 영상 편집을 오가기 좋아요.",
            caution:
              "블루투스 입력이 없어 휴대폰과 연결하려면 케이블이나 수신기가 필요해요.",
          },
          {
            brand: "PreSonus",
            model: "Eris 3.5 (2세대)",
            why: "크기가 작고 앞면에 헤드폰 단자가 있어 좁은 책상에서 밤낮으로 쓰기 편해요.",
            caution: "영화의 깊은 저음까지 크게 울리기에는 한계가 있어요.",
          },
          {
            brand: "Mackie",
            model: "CR4.5",
            why: "앞면 다이얼로 음색을 바꿔 말소리 위주 영상과 음악에 맞춰 듣기 쉬워요.",
            caution:
              "무선 연결이 필요하면 이름에 BT가 붙은 모델인지 확인하세요.",
          },
        ],
      },
      {
        name: "중급",
        budget: "두 대 약 40만~100만 원",
        picks: [
          {
            brand: "JBL",
            model: "305P MkII",
            why: "고개를 조금 움직여도 좌우 소리의 위치가 잘 유지돼 책상에서 편하게 듣기 좋아요.",
            caution:
              "아주 가까이 앉으면 조용한 구간에 작은 잡음이 들릴 수 있어요.",
          },
          {
            brand: "Kali Audio",
            model: "LP-6 2nd Wave",
            why: "벽이나 책상과의 거리에 따라 뒷면 스위치로 저음을 조절할 수 있어요.",
            caution:
              "몸체가 깊은 편이라 책상 뒤쪽에 케이블 공간까지 확보하세요.",
          },
          {
            brand: "Yamaha",
            model: "HS5",
            why: "중간 음역이 또렷해 영상 편집에서 대사와 배경음의 크기를 맞추기 좋아요.",
            caution: "아주 낮은 베이스 음은 헤드폰으로도 확인하는 편이 좋아요.",
          },
        ],
      },
      {
        name: "고급",
        budget: "두 대 약 100만~350만 원",
        picks: [
          {
            brand: "Genelec",
            model: "8020D",
            why: "작은 본체와 기울기를 조절하는 받침 덕분에 좁은 책상에서도 귀 높이에 맞추기 쉬워요.",
            caution:
              "입력이 XLR뿐이라 컴퓨터와 연결할 때 출력 단자와 케이블을 확인하세요.",
          },
          {
            brand: "ADAM Audio",
            model: "A7V",
            why: "고음을 내보내는 부분을 돌릴 수 있어 화면 아래에 가로로 배치할 때도 유용해요.",
            caution:
              "가로로 놓을 때는 설명서에 따라 고음부 방향을 조정해야 해요.",
          },
          {
            brand: "Neumann",
            model: "KH 120 II",
            why: "방에서 유난히 커지는 음역을 측정해 보정할 수 있어 작은 작업실에서 믹스를 점검하기 좋아요.",
            caution:
              "자동 보정에는 별도 MA 1 측정 마이크와 네트워크 연결이 필요해요.",
          },
        ],
      },
    ],
    brands: [
      "Edifier",
      "PreSonus",
      "Mackie",
      "JBL",
      "Kali Audio",
      "Yamaha",
      "Genelec",
      "ADAM Audio",
      "Neumann",
      "KRK",
      "Focal",
      "Dynaudio",
      "IK Multimedia",
      "Tannoy",
      "EVE Audio",
      "HEDD Audio",
      "PMC",
      "ATC",
      "KEF",
      "Audioengine",
      "Kanto",
      "Vanatoo",
      "Klipsch",
      "ELAC",
    ],
  },
];
