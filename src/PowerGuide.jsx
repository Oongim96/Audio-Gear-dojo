const fmt = (n) => n.toLocaleString("ko-KR", { maximumSignificantDigits: 3 });

export function PeakGuide() {
  return (
    <p>
      드럼이 잠깐 크게 울릴 때 앰프에 얼마나 여유가 필요한지 가늠해요. dB SPL은
      귀에 닿는 소리의 압력 수준이에요. 보통 대화가 약 60 dB, 큰 헤어드라이어가
      약 100 dB예요. <b>100은 계산 예시일 뿐, 맞춰야 할 음량이 아니에요.</b>{" "}
      <a className="unit-link" href="#lesson/3">
        평균과 피크의 차이 →
      </a>
    </p>
  );
}

export function PowerGuide({ specs, peak, result }) {
  const { ohms, sensitivity, unit } = specs;
  const { milliwatts, volts, milliamps } = result;
  const diff = peak - sensitivity;
  const byPower = unit === "mW";
  const input = byPower ? milliwatts : volts;
  const quantity = byPower ? "전력" : "전압";
  return (
    <div className="power-guide">
      <div aria-live="polite">
        <b>결과를 말로 풀면</b>
        <p>
          {quantity} 1 {unit}에서 {sensitivity} dB가 나는 모델로 가정했어요.{" "}
          {diff === 0
            ? `계산할 음압도 같으니 필요한 ${quantity}은 그대로 1 ${unit}예요. `
            : `${peak} dB는 그보다 ${fmt(Math.abs(diff))} dB ${diff > 0 ? "높아서" : "낮아서"} 필요한 ${quantity}은 기준의 약 ${diff > 0 ? `${fmt(input)}배` : `${fmt(1 / input)}분의 1`}이에요. `}
          {byPower
            ? "같은 음을 10 dB 더 크게 내려면 전력은 10배가 돼요."
            : "전압 기준에서는 20 dB 차이가 전압 10배에 해당해요."}
        </p>
        <p>
          사양표에서는{" "}
          <b>
            {ohms} Ω에서 한쪽에 약 {fmt(milliwatts)} mW
          </b>
          를 낼 수 있는지 먼저 보세요. 이때 필요한 전압과 전류가 위의 두
          숫자예요.
        </p>
      </div>
      <details>
        <summary>입력한 숫자로 계산 과정 보기</summary>
        <ol>
          <li>
            감도와의 차이: {peak} − {sensitivity} = {fmt(diff)} dB
          </li>
          {byPower ? (
            <>
              <li>
                1 mW가 기준이라 전력부터 구해요. 10<sup>({fmt(diff)} ÷ 10)</sup>{" "}
                ≈ {fmt(milliwatts)} mW
              </li>
              <li>
                mW를 1,000으로 나눠 W로 바꾸고, 저항을 곱한 뒤 제곱근을 구해요.
                √({fmt(milliwatts)} ÷ 1,000 × {ohms}) ≈ {fmt(volts)} V
              </li>
            </>
          ) : (
            <>
              <li>
                1 V가 기준이라 전압부터 구해요. 10<sup>({fmt(diff)} ÷ 20)</sup>{" "}
                ≈ {fmt(volts)} V
              </li>
              <li>
                전압의 제곱을 저항으로 나누고 W를 mW로 바꿔요. {fmt(volts)}² ÷{" "}
                {ohms} × 1,000 ≈ {fmt(milliwatts)} mW
              </li>
            </>
          )}
          <li>
            전압을 저항으로 나누고 A를 mA로 바꿔요. {fmt(volts)} ÷ {ohms} ×
            1,000 ≈ {fmt(milliamps)} mA
          </li>
        </ol>
        <p>
          임피던스를 고정 저항으로 간주한 추정치예요. 화면에는 반올림했지만
          계산에는 원래 수치를 써요. Vrms는 교류의 세기를 같은 전력을 내는 직류
          전압으로 나타낸 값이에요.
        </p>
      </details>
    </div>
  );
}
