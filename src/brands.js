import { categories } from "./gear.js";

// 계보는 story에, 각 제품군 안에서 용도와 예산을 비교할 세 모델은 lineup에 둔다.
// 같은 줄에 소개한 모델이 서로의 후속기이거나 모두 현행 제품인 것은 아니다.
const profiles = {
  Sennheiser: {
    alias: "젠하이저",
    topic: "HD 오픈형 헤드폰",
    url: "https://eu.sennheiser-hearing.com/pages/about-us-our-company-our-history",
    story:
      "1945년 독일에서 측정기를 만들던 연구소로 출발했어요. 1968년 노란 패드의 HD 414로 오픈형 헤드폰을 선보였고, 2009년 HD 800에서 이어진 HD 800 S에는 공진을 줄이는 흡음 구조를 더했어요.",
    feature:
      "HD 600과 HD 800 S는 모두 외부 소리가 통하는 구조예요. 조용한 방에서 같은 녹음을 틀고 보컬과 반주가 얼마나 떨어져 들리는지 비교해 보세요.",
    lineup: [
      [
        "HD 560S",
        "120Ω 오픈형으로 집에서 곡마다 다른 음량 균형을 비교하기 좋아요.",
      ],
      [
        "HD 600",
        "1997년 등장한 300Ω 모델이에요. 목소리의 결을 비교할 때 앰프의 전압 여유도 확인하세요.",
      ],
      [
        "HD 800 S",
        "56mm 링 라디에이터를 비스듬히 배치해 악기 위치를 표현하는 HD 시리즈 상급기예요.",
      ],
    ],
  },
  "Audio-Technica": {
    alias: "오디오테크니카",
    topic: "M 시리즈 모니터 헤드폰",
    url: "https://www.audio-technica.com/en/our-story",
    story:
      "1962년 일본에서 레코드의 홈을 읽는 AT-1 카트리지로 시작했어요. 2007년 녹음용 ATH-M50을 내놓고 2014년에는 케이블을 분리할 수 있는 ATH-M50x로 발전시켰어요.",
    feature:
      "이 세 모델은 모두 밀폐형이에요. 여러 사람이 녹음할 때는 소리 누출을, 현장에 들고 갈 때는 접히는 구조와 케이블 교체 여부를 먼저 살펴보세요.",
    lineup: [
      [
        "ATH-M20x",
        "고정식 케이블을 쓰는 기본형으로 여러 연주자에게 반주를 들려줄 때 부담이 적어요.",
      ],
      [
        "ATH-M50x",
        "45mm 드라이버와 회전하는 이어컵을 갖춰 한쪽 귀로도 모니터링할 수 있어요.",
      ],
      [
        "ATH-M70x",
        "M 시리즈 플래그십으로 저역과 고역 끝의 녹음 상태까지 점검하는 용도예요.",
      ],
    ],
  },
  Sony: {
    alias: "소니",
    topic: "소스기기",
    url: "https://www.sony.com/en/SonyInfo/CorporateInfo/History/sonyhistory-e.html",
    story:
      "1979년 첫 워크맨 TPS-L2는 녹음 기능을 덜어내고 이동 중 스테레오 감상에 집중한 카세트 플레이어였어요. 이후 CD와 미니디스크를 거쳐 음악 파일과 스트리밍을 재생하는 디지털 워크맨으로 이어졌어요.",
    feature:
      "워크맨은 스마트폰 없이 곡을 고르고 유선 이어폰을 꽂을 수 있는 휴대용 플레이어(DAP)예요. A·ZX·WM1 계열은 크기와 출력 단자가 달라요.",
    lineup: [
      [
        "NW-A306",
        "3.6인치 화면과 3.5mm 출력을 갖춰 주머니에 넣고 다니기 좋은 A 시리즈예요.",
      ],
      [
        "NW-ZX707",
        "5인치 화면에 4.4mm 밸런스 출력까지 갖춰 케이블 선택지가 넓어요.",
      ],
      [
        "NW-WM1ZM2",
        "금도금 무산소동 몸체를 쓴 시그니처 시리즈 플래그십으로 휴대할 땐 무게도 고려하세요.",
      ],
    ],
  },
  Beyerdynamic: {
    alias: "베이어다이나믹",
    topic: "DT 밀폐형 모니터 헤드폰",
    url: "https://blog-en.beyerdynamic.com/time-travel-100-years-beyerdynamic/",
    story:
      "1937년 선보인 DT 48은 엔지니어와 기자들이 쓰던 헤드폰이었어요. 1980년대 스튜디오용 DT 770 PRO를 거쳐 2015년에는 테슬라 드라이버를 쓴 DT 1770 PRO가 등장했어요.",
    feature:
      "녹음용 밀폐형인 DT 770 PRO와 달리 DT 990 PRO는 뒷면이 열려 있어요. 100주년판 DT 770 PRO X Limited Edition은 아래 80 Ω 모델과 달리 48 Ω STELLAR.45 드라이버와 분리형 케이블을 써요.",
    lineup: [
      [
        "DT 770 PRO (80Ω)",
        "같은 모델에 32Ω과 250Ω 버전도 있어요. 연결할 기기에 맞는 사양을 고르세요.",
      ],
      [
        "DT 700 PRO X",
        "48Ω 드라이버와 분리형 미니 XLR 케이블을 쓴 녹음용 모델이에요.",
      ],
      [
        "DT 1770 PRO MKII",
        "DT 1770 PRO를 잇는 2세대예요. 테슬라 드라이버와 두 종류의 패드를 제공해요.",
      ],
    ],
  },
  Focal: {
    alias: "포칼",
    topic: "유선 하이파이 헤드폰",
    url: "https://www.focal.com/our-history",
    story:
      "1979년 프랑스 생테티엔에서 스피커로 출발했어요. 2016년 베릴륨 진동판을 쓴 Utopia 헤드폰을 선보였고 2022년 같은 이름으로 보이스 코일과 프레임을 개편했어요.",
    feature:
      "아래 세 모델은 진동판 단면이 M자이지만 소재와 하우징은 달라요. 조용한 전용 공간이 없다면 가격보다 밀폐 여부를 먼저 보세요.",
    lineup: [
      [
        "Azurys",
        "알루미늄·마그네슘 진동판과 닫힌 이어컵을 쓴 휴대 가능한 유선형이에요.",
      ],
      [
        "Clear Mg",
        "마그네슘 진동판을 쓴 오픈형으로 집에서 주변 소리도 들으며 감상할 수 있어요.",
      ],
      [
        "Utopia (2022)",
        "베릴륨 진동판을 적용한 오픈형 플래그십이에요. 중고로 찾을 땐 세대를 구분하세요.",
      ],
    ],
  },
  "Meze Audio": {
    alias: "메제 오디오",
    topic: "목재 이어컵과 평판형 헤드폰",
    url: "https://mezeaudio.com/pages/99-classics-v2",
    story:
      "2015년 나무 이어컵을 쓴 99 Classics를 선보였어요. 2018년 Empyrean으로 평판형 라인을 열고 2023년 같은 계열 드라이버를 다듬은 Empyrean II를 내놓았어요.",
    feature:
      "나무 장식이 비슷해 보여도 99 Classics는 밀폐형, 109 PRO는 오픈형이에요. 외관보다 소리가 새도 괜찮은 환경인지부터 생각해 보세요.",
    lineup: [
      [
        "99 Classics",
        "좌우에 닫힌 나무 컵을 쓰고 헤드밴드가 머리 모양에 맞춰져요.",
      ],
      [
        "109 PRO",
        "호두나무 프레임 안에 다이내믹 드라이버를 넣고 바깥을 열어 둔 모델이에요.",
      ],
      [
        "Empyrean II",
        "한 진동판에 서로 다른 모양의 도체 패턴을 배치한 평판형이에요.",
      ],
    ],
  },
  HIFIMAN: {
    alias: "하이파이맨",
    topic: "오픈형 평판 헤드폰",
    url: "https://hifiman.com/evo-fhp/tree.html",
    story:
      "2009년 HE-5에서 시작한 평판형 계보는 HE-6 등으로 이어졌어요. 2017년 SUSVARA에서 소리의 흐름을 덜 가리도록 모서리를 다듬은 스텔스 자석을 선보였어요.",
    feature:
      "평판형은 넓고 얇은 진동판에 전류가 흐르는 패턴을 넣어요. 같은 방식이라도 감도가 달라서, 임피던스 수치만 보고 휴대폰으로 충분하다고 판단하기는 어려워요.",
    lineup: [
      [
        "HE400se",
        "가성비를 중시할 때 살펴볼 오픈형이에요. 작은 동글을 쓴다면 출력부터 확인하세요.",
      ],
      ["SUNDARA", "원형 이어컵과 머리 위를 받치는 별도 스트랩을 조합했어요."],
      [
        "SUSVARA",
        "금 도체를 입힌 얇은 진동판을 쓴 플래그십으로 낮은 감도에 맞는 앰프가 필요해요.",
      ],
    ],
  },
  Audeze: {
    alias: "오디지",
    topic: "LCD와 MM 평판 헤드폰",
    url: "https://www.audeze.com/products/lcd-5",
    story:
      "2008년 미국 캘리포니아에서 출발했어요. LCD-2에서 LCD-3·LCD-4·LCD-5로 이어진 평판형 라인과 별개로 믹싱 엔지니어 매니 매로퀸과 MM 시리즈를 만들었어요.",
    feature:
      "스튜디오용과 감상용을 함께 비교할 때는 무게와 착용 압력도 중요해요. 특히 LCD-X와 LCD-5는 구조와 무게가 달라서 장시간 작업할 때 체감 차이가 날 수 있어요.",
    lineup: [
      ["MM-100", "매니 매로퀸과 협업한 MM 계열의 입문용 오픈형 모니터예요."],
      [
        "LCD-X",
        "작업용으로 많이 쓰는 평판형이에요. 닫힌 구조의 LCD-XC와 구분하세요.",
      ],
      [
        "LCD-5",
        "진동판 도체의 폭을 달리한 패럴렐 유니포스 기술을 적용한 LCD 상급기예요.",
      ],
    ],
  },
  Shure: {
    alias: "슈어",
    topic: "SE 인이어 모니터",
    url: "https://www.shure.com/en-US/products/earphones",
    story:
      "무대 위 연주자가 자기 소리를 따로 듣도록 만든 개인 모니터 시스템에 E 시리즈 이어폰을 조합했어요. 이후 SE 계열로 선택지가 넓어졌고, SE846은 2세대에서 소리를 조절하는 필터 구성이 늘었어요.",
    feature:
      "귀 뒤로 케이블을 넘기고 이어팁으로 귓구멍을 밀폐해 주변 소리를 줄여요. 저음이 부족하면 먼저 이어팁 크기와 착용 방향을 점검하세요.",
    lineup: [
      [
        "SE215",
        "한 개의 다이내믹 드라이버로 전 대역을 맡기는 무대 모니터 입문기예요.",
      ],
      ["SE425", "두 드라이버가 저역과 고역을 나눠 재생하는 모델이에요."],
      [
        "SE846 Gen 2",
        "드라이버 네 개와 교환형 노즐 인서트로 네 가지 소리 설정을 제공해요.",
      ],
    ],
  },
  Etymotic: {
    alias: "에티모틱",
    topic: "ER 인이어 이어폰",
    url: "https://etymotic.com/pages/about-us",
    story:
      "1984년 청력 검사와 연구에 쓰는 삽입형 이어폰을 개발했어요. 1991년 음악 감상용 ER-4를 선보인 뒤 기준 응답을 지향하는 ER4SR과 저음을 더한 ER4XR로 갈라졌어요.",
    feature:
      "ER 시리즈는 착용 깊이와 이어팁에 따라 차음과 저음이 달라져요. 불편할 정도로 밀지 말고, 귀에 맞는 폼이나 여러 겹의 실리콘 팁을 고르세요.",
    lineup: [
      [
        "ER2XR",
        "다이내믹 드라이버 하나로 저음에 무게를 더한 XR 계열에 입문할 수 있어요.",
      ],
      [
        "ER3XR",
        "작은 밸런스드 아마추어(BA) 드라이버 하나로 전 대역을 재생해요.",
      ],
      [
        "ER4XR",
        "단일 BA 구조에 좌우 응답을 맞춘 모델로, 저음 양은 ER4SR과 비교해 보세요.",
      ],
    ],
  },
  MOONDROP: {
    alias: "수월우",
    topic: "싱글 드라이버와 하이브리드 이어폰",
    url: "https://moondroplab.com/en/products/blessing3",
    story:
      "Blessing 2는 다이내믹 드라이버 한 개와 밸런스드 아마추어(BA) 네 개로 대역을 나눴어요. Blessing 3에서는 저역을 맡는 다이내믹 드라이버를 마주 보는 한 쌍으로 바꿨어요.",
    feature:
      "CHU와 아리아 2(ARIA 2)는 한 드라이버로, Blessing은 여러 종류를 조합해 소리를 내요. USB DAC·앰프인 문리버 3(MOONRIVER 3)에는 아리아 2의 교체식 3.5 mm와 4.4 mm 플러그를 각각 맞는 단자에 연결할 수 있어요.",
    lineup: [
      ["CHU II", "가성비 중심의 소형 금속 이어폰으로 탈착식 케이블을 써요."],
      [
        "ARIA 2",
        "싱글 다이내믹 방식에 3.5mm와 4.4mm를 바꿔 끼우는 플러그를 더했어요.",
      ],
      [
        "Blessing 3",
        "3D 프린팅으로 만든 통로를 따라 저·중·고역을 나눠 전하는 하이브리드예요.",
      ],
    ],
  },
  "Astell&Kern": {
    alias: "아스텔앤컨",
    topic: "소스기기",
    url: "https://www.astellnkern.com/en/about/index.php",
    story:
      "아이리버가 2012년 AK100을 내놓으며 시작한 휴대용 오디오 브랜드예요. 이후 A&norma·A&futura·A&ultima 등으로 나뉘었고, A&ultima의 SP3000은 SP4000으로 이어졌어요.",
    feature:
      "독립형 디지털 오디오 플레이어(DAP) 안에 저장 공간과 DAC, 헤드폰 앰프를 담았어요. 가지고 있는 음원과 스트리밍 앱의 지원 여부를 먼저 확인하세요.",
    lineup: [
      [
        "A&norma SR35",
        "작은 몸체에 두 단계 게인을 넣어 이어폰에 맞춰 출력을 조절할 수 있어요.",
      ],
      [
        "A&futura SE300",
        "저항을 사다리처럼 연결한 R-2R 방식 DAC와 A급·AB급 전환 앰프를 써요.",
      ],
      [
        "A&ultima SP4000",
        "디지털 처리 칩과 DAC를 일대일로 짝지은 네 쌍의 회로를 갖춘 플래그십이에요.",
      ],
    ],
  },
  FiiO: {
    alias: "피오",
    topic: "K 시리즈 데스크톱 DAC·앰프",
    url: "https://fiio.com/company_development",
    story:
      "2007년 중국 광저우에서 출발해 그해 휴대용 헤드폰 앰프 E3를 내놨어요. 이후 거치형 K 시리즈로 확장해 K9에는 ESS 칩을 쓴 버전과 AKM 칩을 쓴 버전을 선보였어요.",
    feature:
      "K 뒤 숫자가 클수록 상위 모델인 건 아니에요. 작은 책상에 둘지, 여러 디지털 기기를 연결할지, 음역별로 소리를 조정할지 생각해 보세요.",
    lineup: [
      [
        "K11",
        "얇은 본체에 USB·광·동축 입력과 6.35mm·4.4mm 헤드폰 출력을 담았어요.",
      ],
      [
        "K9 AKM",
        "블루투스와 아날로그 입력을 지원해 PC와 다른 음원을 번갈아 듣기 좋아요.",
      ],
      [
        "K19",
        "31밴드 파라메트릭 EQ로 주파수와 조절 폭을 직접 설정하는 거치형 플래그십이에요.",
      ],
    ],
  },
  "Chord Electronics": {
    alias: "코드 일렉트로닉스",
    topic: "Mojo와 Hugo DAC·앰프",
    url: "https://chordelectronics.co.uk/product/hugo-2",
    story:
      "2014년 휴대용 DAC와 헤드폰 앰프를 합친 Hugo를 발표했어요. 이후 작은 Mojo와 책상 위에 두는 Hugo TT로 쓰임새가 나뉘고 각각 2세대로 이어졌어요.",
    feature:
      "이 제품들은 프로그래밍 가능한 반도체(FPGA)에 자체 디지털 필터를 구현해요. 버튼 색상에 따라 설정이 달라져 처음에는 설명서를 곁에 두면 좋아요.",
    lineup: [
      [
        "Mojo 2",
        "주머니에 넣을 수 있는 배터리 내장형으로 저음과 고음을 직접 조절할 수 있어요.",
      ],
      [
        "Hugo 2",
        "여러 디지털 필터와 좌우 소리를 조금씩 섞는 크로스피드를 선택할 수 있어요.",
      ],
      [
        "Hugo TT 2",
        "외부 전원을 쓰는 거치형으로 후면 XLR 출력을 통해 다른 앰프에도 연결할 수 있어요.",
      ],
    ],
  },
  TOPPING: {
    alias: "토핑",
    topic: "E·D 시리즈 단독 DAC",
    url: "https://www.toppingaudio.com/product-item/d90-iii-sabre",
    story:
      "데스크톱 DAC 중 D90 계열은 D90SE를 거쳐 D90 III SABRE와 D90 III Discrete 등으로 분화했어요. 소형 E30 계열도 E30 II와 E30 II Lite로 선택지가 늘었어요.",
    feature:
      "아래 세 DAC의 출력은 앰프나 액티브 스피커에 보내는 라인 신호예요. 헤드폰을 바로 꽂으려면 별도 앰프를 더하거나 DX 계열 일체형을 살펴보세요.",
    lineup: [
      ["E30 II Lite", "USB·광·동축 신호를 RCA로 내보내는 작은 가성비 DAC예요."],
      [
        "E70",
        "RCA 외에 밸런스 XLR 출력이 있어 스튜디오 모니터와 연결하기 편해요.",
      ],
      [
        "D90 III SABRE",
        "ESS 변환 칩을 쓰며 AES 등 다양한 디지털 단자로 여러 재생 기기를 연결할 수 있어요.",
      ],
    ],
  },
  "Schiit Audio": {
    alias: "쉬트 오디오",
    topic: "거치형 헤드폰 앰프",
    url: "https://www.schiit.com/past-products",
    story:
      "2010년 A급 헤드폰 앰프 Asgard를 내놓고 북유럽 신화에서 제품 이름을 따왔어요. 이후 작은 Magni와 대형 Mjolnir 등으로 나뉘었고 Mjolnir는 3세대에서 A급 회로를 채택했어요.",
    feature:
      "디지털 입력이 필요한지 먼저 따져 보세요. Magni Unity는 DAC를 선택해서 넣을 수 있지만 Midgard와 Mjolnir 3에는 아날로그 신호를 보내야 해요.",
    lineup: [
      [
        "Magni Unity",
        "기존 DAC가 있다면 앰프만 있는 구성을 골라 비용을 아낄 수 있어요.",
      ],
      [
        "Midgard",
        "4핀 XLR 헤드폰 단자를 통해 헤드폰까지 피드백 경로에 넣는 Halo 회로를 사용해요.",
      ],
      [
        "Mjolnir 3",
        "좌우 회로를 독립적으로 구성한 대형 A급 앰프로 발열을 고려해 공간을 확보하세요.",
      ],
    ],
  },
  "iFi audio": {
    alias: "아이파이 오디오",
    topic: "USB DAC·헤드폰 앰프",
    url: "https://ifi-audio.com/blogs/press-release/tune-into-zen-introducing-the-ifi-zen-dac-3-for-every-listener",
    story:
      "2012년 영국 AMR의 자매 브랜드로 출발했어요. 2019년 USB DAC와 헤드폰 앰프를 묶은 ZEN DAC를 내놓고 V2를 거쳐 USB-C를 채택한 ZEN DAC 3으로 이어졌어요.",
    feature:
      "비슷하게 생긴 ZEN CAN은 아날로그 앰프예요. 컴퓨터의 USB에 바로 연결하려면 이름에 DAC가 붙은 모델인지 확인하세요.",
    lineup: [
      ["Uno", "영화·음악·게임용 EQ를 버튼으로 바꿔 쓰는 소형 USB 입문기예요."],
      [
        "ZEN DAC 3",
        "4.4mm 헤드폰 단자와 저역을 보강하는 XBass+ 기능을 갖춘 거치형이에요.",
      ],
      [
        "iDSD Diablo 2",
        "배터리로도 구동하고 블루투스 신호도 받는 고출력 휴대용 DAC·앰프예요.",
      ],
    ],
  },
  Focusrite: {
    alias: "포커스라이트",
    topic: "Scarlett 4세대 인터페이스",
    url: "https://focusrite.com/scarlett",
    story:
      "2011년 두 개의 입력과 출력을 갖춘 Scarlett 2i2를 내놨어요. 이후 1인 녹음에 맞춘 Solo부터 랙에 넣는 18i20까지 확장되며 여러 세대에 걸쳐 입출력 구성이 달라졌어요.",
    feature:
      "모델명의 입력 수에는 마이크 외에 라인·디지털 입력이 포함될 수 있어요. 동시에 쓸 마이크가 몇 개인지 세고 프리앰프 개수와 비교하세요.",
    lineup: [
      [
        "Scarlett Solo (4세대)",
        "마이크 한 대와 기타 한 대를 동시에 녹음하는 싱어송라이터용 구성이에요.",
      ],
      [
        "Scarlett 4i4 (4세대)",
        "마이크 프리앰프 두 개와 후면 라인 입력 한 쌍으로 건반도 함께 연결할 수 있어요.",
      ],
      [
        "Scarlett 18i20 (4세대)",
        "마이크 프리앰프 여덟 개와 광 확장을 갖춰 드럼이나 밴드 녹음에 유리해요.",
      ],
    ],
  },
  Audient: {
    alias: "오디언트",
    topic: "iD 인터페이스",
    url: "https://audient.com/news/2022/05/31/id44-mkii/",
    story:
      "2013년 iD22에 콘솔식 모니터 제어와 USB 녹음을 담았어요. iD4와 iD14 등 소형 모델로 확장한 뒤 2022년에는 루프백을 추가한 iD44 MKII가 등장했어요.",
    feature:
      "광 단자로 외부 프리앰프를 더할 수 있는지가 모델마다 달라요. ADAT 방식으로 확장할 때는 녹음 샘플레이트가 높아지면 채널 수가 줄어드는 점도 확인하세요.",
    lineup: [
      [
        "iD4 MKII",
        "마이크 하나와 기타를 위한 악기 입력 하나로 혼자 녹음하기 좋아요.",
      ],
      [
        "iD14 MKII",
        "마이크 프리앰프 두 개에 광 입력을 더해 나중에 녹음 채널을 늘릴 수 있어요.",
      ],
      [
        "iD44 MKII",
        "프리앰프 네 개와 두 쌍의 광 입출력으로 외부 장비까지 묶기 좋아요.",
      ],
    ],
  },
  RME: {
    alias: "알엠이",
    topic: "Babyface와 Fireface 인터페이스",
    url: "https://rme-audio.de/durec.html",
    story:
      "2001년 인터페이스의 입출력을 자유롭게 연결하는 TotalMix를 도입했어요. 2011년 Fireface UFX에 USB 저장장치로 직접 녹음하는 DURec 기능을 더했고 후속 UFX와 UCX II도 이 방식을 지원해요.",
    feature:
      "TotalMix FX에서는 출력별로 다른 믹스를 만들 수 있어요. 보컬에게는 반주를 크게, 녹음 담당자에게는 마이크를 크게 들려주는 식이에요.",
    lineup: [
      [
        "Babyface Pro FS",
        "노트북과 함께 옮기기 쉬운 크기에 마이크 입력 두 개와 광 입출력을 갖췄어요.",
      ],
      [
        "Fireface UCX II",
        "반 랙 크기에 여러 아날로그 단자와 단독 녹음 기능을 담았어요.",
      ],
      [
        "Fireface UFX III",
        "다채널 디지털 규격인 MADI를 지원해 큰 공연장이나 스튜디오 시스템으로 확장할 수 있어요.",
      ],
    ],
  },
  "Universal Audio": {
    alias: "유니버설 오디오",
    topic: "Apollo 인터페이스",
    url: "https://www.uaudio.com/pages/apollo",
    story:
      "2012년 녹음 중에도 내장 프로세서로 UAD 효과를 쓰는 Apollo를 발표했어요. 이후 책상 위의 Twin과 랙용 x 시리즈로 나뉘었고 2세대 Apollo X에 자동 게인 설정 등이 추가됐어요.",
    feature:
      "Apollo의 DSP는 녹음할 때 플러그인을 처리해요. DUO·QUAD는 마이크 입력 수가 아니라 DSP 코어 수를 가리켜요. 구입 전에 컴퓨터 연결 규격도 확인하세요.",
    lineup: [
      [
        "Apollo Solo",
        "DSP 코어 하나를 쓰는 소형 모델로 USB 버전과 Thunderbolt 버전이 달라요.",
      ],
      [
        "Apollo Twin X DUO Gen 2",
        "마이크 입력 두 개와 DSP 코어 두 개를 담은 데스크톱 모델이에요.",
      ],
      [
        "Apollo x8p Gen 2",
        "Unison 프리앰프 여덟 개를 갖춘 랙형으로 여러 마이크에 효과를 걸어 녹음하기 좋아요.",
      ],
    ],
  },
  Genelec: {
    alias: "제네렉",
    topic: "액티브 모니터와 공간 보정",
    url: "https://www.genelec.com/8351b",
    story:
      "1978년 핀란드 방송사 YLE를 위해 개발한 S30에서 출발했어요. 방에 맞춰 스위치를 조절하던 방식에서 나아가 SAM 계열에서는 GLM으로 측정과 보정을 할 수 있게 됐어요.",
    feature:
      "같은 8000번대여도 8010A·8020D는 뒷면 스위치로 직접 조절해요. 자동 보정이 필요하면 SAM 지원 여부와 별도 측정 장비를 확인하세요.",
    lineup: [
      [
        "8010A",
        "3인치 우퍼를 쓴 작은 2웨이로 좁은 책상이나 이동 작업에 맞아요.",
      ],
      ["8020D", "4인치 우퍼와 후면 저역 조절 스위치를 갖춘 근거리 모니터예요."],
      [
        "8351B",
        "The Ones 계열로 중음과 고음 유닛이 같은 축에 놓인 3웨이 SAM 모델이에요.",
      ],
    ],
  },
  Neumann: {
    alias: "노이만",
    topic: "KH 스튜디오 모니터",
    url: "https://www.neumann.com/en-us/knowledge-base/history-products",
    story:
      "마이크를 만들던 노이만은 KH 120 A로 근거리 스튜디오 모니터를 선보였어요. KH 80 DSP에서 디지털 신호 처리를 적용하고 KH 120의 후속기 KH 120 II에도 이 기능을 넣었어요.",
    feature:
      "KH 80 DSP와 KH 120 II는 별도 MA 1 측정 마이크와 소프트웨어를 이용해 방에 맞출 수 있어요. 같은 KH라도 아날로그 모델은 보정에 필요한 장비가 달라요.",
    lineup: [
      [
        "KH 80 DSP",
        "4인치 우퍼와 DSP를 내장해 책상 가까이에 놓기 좋은 소형 모델이에요.",
      ],
      [
        "KH 120 II",
        "이전 KH 120 A보다 저역 범위를 넓히고 디지털 보정을 더한 2웨이예요.",
      ],
      [
        "KH 420",
        "중역 전용 유닛이 있는 대형 3웨이로 더 먼 거리에서 듣는 작업실에 맞아요.",
      ],
    ],
  },
  "ADAM Audio": {
    alias: "아담 오디오",
    topic: "T·A·S 시리즈 스튜디오 모니터",
    url: "https://www.adam-audio.com/blog/celebrating-25-years-of-innovation/",
    story:
      "1999년 베를린에서 출발해 접힌 진동판을 쓰는 ART 트위터를 개발했어요. A7X의 계보를 잇는 A7V에는 회전 가능한 트위터와 디지털 보정을 더했어요.",
    feature:
      "트위터는 고음을 맡는 부분이에요. 아래 세 모델은 주름 잡힌 진동판으로 공기를 밀어내지만, 설치 방향과 소리를 조절하는 방법은 서로 달라요.",
    lineup: [
      ["T5V", "5인치 우퍼와 U-ART 트위터를 조합한 근거리 입문기예요."],
      [
        "A7V",
        "X-ART 트위터를 돌릴 수 있어 가로·세로 배치에 대응하고 DSP 설정도 지원해요.",
      ],
      [
        "S3H",
        "좌우 우퍼와 중역 전용 유닛, S-ART 트위터를 갖춘 가로형 3웨이예요.",
      ],
    ],
  },
  JBL: {
    alias: "제이비엘",
    topic: "3·7 시리즈 액티브 모니터",
    url: "https://jblpro.com/en-US/products/305p-mkii",
    story:
      "대형 레퍼런스 모니터 M2를 위해 고음이 퍼지는 방향을 제어하는 도파관을 개발했어요. 이 설계가 7 시리즈와 3 시리즈에도 적용되고 2018년에는 3 시리즈 MkII가 나왔어요.",
    feature:
      "트위터 주변의 굴곡은 앉은 위치가 조금 달라져도 소리의 위치가 안정적으로 느껴지도록 설계했어요. 먼저 좌우 스피커와 귀의 거리를 같게 맞추세요.",
    lineup: [
      [
        "305P MkII",
        "5인치 우퍼를 쓰며 벽 가까이 둘 때 저음을 줄이는 스위치가 있어요.",
      ],
      [
        "306P MkII",
        "6.5인치 우퍼로 같은 3 시리즈 안에서 저역 범위를 조금 더 넓혔어요.",
      ],
      [
        "708P",
        "8인치 우퍼에 디지털 입력과 보정용 EQ를 더한 7 시리즈 모니터예요.",
      ],
    ],
  },
  Yamaha: {
    alias: "야마하",
    topic: "HS 액티브 모니터",
    url: "https://hub.yamaha.com/proaudio/recording/a-history-of-yamaha-studio-reference-monitors/",
    story:
      "1978년 가정용으로 나온 NS-10M은 스튜디오에서도 널리 쓰였어요. 흰색 우퍼라는 시각적 특징은 HS 시리즈로 이어졌지만, 별도 앰프가 필요하던 NS-10M과 달리 HS는 앰프를 내장했어요.",
    feature:
      "아래 세 모델은 세대가 아니라 우퍼 크기가 달라요. 큰 모델일수록 저역이 더 내려가지만 방 크기와 벽까지 거리도 함께 고려해야 해요.",
    lineup: [
      ["HS5", "5인치 우퍼로 공간이 좁은 곳에서 가까이 듣기 좋은 모델이에요."],
      [
        "HS7",
        "6.5인치 우퍼를 써서 본체 크기와 저역 확장 사이의 절충점이 돼요.",
      ],
      [
        "HS8",
        "8인치 우퍼를 쓴 대형 모델이에요. 벽 근처라면 ROOM CONTROL 스위치도 조절해 보세요.",
      ],
    ],
  },
};

const aliases = {
  Philips: "필립스",
  AKG: "에이케이지",
  Grado: "그라도",
  Denon: "데논",
  "Bowers & Wilkins": "바워스 앤 윌킨스",
  Bose: "보스",
  Koss: "코스",
  Final: "파이널",
  "Dan Clark Audio": "댄 클락 오디오",
  "7Hz": "세븐헤르츠",
  TANGZU: "탕주",
  TRUTHEAR: "트루스이어",
  LETSHUOER: "렛슈어",
  THIEAUDIO: "티오디오",
  Apple: "애플",
  Qudelix: "큐델릭스",
  SMSL: "에스엠에스엘",
  Shanling: "샨링",
  iBasso: "아이바쏘",
  "JDS Labs": "제이디에스 랩스",
  Gustard: "구스타드",
  Violectric: "비올렉트릭",
  Behringer: "베링거",
  MOTU: "모투",
  "Solid State Logic": "솔리드 스테이트 로직",
  Edifier: "에디파이어",
  PreSonus: "프리소너스",
  Mackie: "맥키",
  "Kali Audio": "칼리 오디오",
};

// 해시 경로는 정렬·필터와 무관하게 장비 가이드에 처음 등장한 순서를 사용한다.
const names = new Set(categories.flatMap((category) => category.brands));
export const brands = [...names].map((name, index) => {
  const groups = [];
  const picks = [];
  categories.forEach((category, c) => {
    if (!category.brands.includes(name)) return;
    groups.push({ name: category.name, link: `gear/${c}/0` });
    category.tiers.forEach((tier, t) => {
      tier.picks.forEach((pick, p) => {
        if (pick.brand === name) {
          picks.push({
            model: pick.model,
            category: category.name,
            tier: tier.name,
            why: pick.why,
            link: `gear/${c}/${t}/${p}`,
          });
        }
      });
    });
  });
  return {
    name,
    index,
    groups,
    picks,
    alias: aliases[name],
    ...profiles[name],
  };
});

// 장비 가이드의 분류와 별도로 플레이어 계보도 찾아볼 수 있게 한다.
export const brandCategories = [
  ...new Set([...categories.map(({ name }) => name), "소스기기"]),
];

const normalize = (text) => text.toLowerCase().replace(/[\s·&-]/g, "");

export function filterBrands(query, category) {
  const words = query.trim().split(/\s+/).map(normalize);
  return brands.filter(
    ({ name, alias, groups, picks, topic, story, feature, lineup }) => {
      if (
        category &&
        topic !== category &&
        !groups.some((group) => group.name === category)
      )
        return false;
      const fields = [
        name,
        alias,
        topic,
        story,
        feature,
        ...(lineup?.flat() ?? []),
        ...groups.map((group) => group.name),
        ...picks.map((pick) => pick.model),
      ];
      const text = normalize(fields.join("|"));
      return words.every((word) => text.includes(word));
    },
  );
}
