import { useEffect, useRef, useState } from "react";
import {
  Check,
  Headphones,
  Play,
  RotateCcw,
  Square,
  Volume2,
} from "lucide-react";
import {
  abxGains,
  bands,
  createPlayer,
  flat,
  musicSeconds,
  responseAt,
} from "./listening.js";
import "./listening.css";

const frequency = (hz) => (hz < 1000 ? `${hz} Hz` : `${hz / 1000} kHz`);
const gainLabel = (value) => `${value > 0 ? "+" : ""}${value} dB`;

function usePlayer() {
  const player = useRef(null);
  const [playing, setPlaying] = useState("");
  const [error, setError] = useState("");
  const [volume, setVolume] = useState(20);
  const [rate, setRate] = useState(48000);

  function stop() {
    player.current?.stop();
    setPlaying("");
  }

  useEffect(() => {
    function hide() {
      if (document.hidden) stop();
    }
    document.addEventListener("visibilitychange", hide);
    window.addEventListener("pagehide", stop);
    return () => {
      document.removeEventListener("visibilitychange", hide);
      window.removeEventListener("pagehide", stop);
      player.current?.close();
      player.current = null;
    };
  }, []);

  async function play(label, options) {
    setError("");
    try {
      if (!player.current) {
        const Audio = window.AudioContext || window.webkitAudioContext;
        const context = new Audio();
        try {
          if (context.sampleRate < 16000)
            throw new Error("Sample rate too low");
          player.current = createPlayer(context);
        } catch (error) {
          context.close();
          throw error;
        }
        setRate(context.sampleRate);
        player.current.volume(volume);
      }
      setPlaying(label);
      return await player.current.play(options, () => setPlaying(""));
    } catch {
      stop();
      setError(
        "소리를 재생할 수 없어요. 브라우저의 오디오 권한과 출력 장치를 확인해 주세요.",
      );
      return false;
    }
  }

  function changeVolume(value) {
    setVolume(value);
    player.current?.volume(value);
  }
  return {
    play,
    stop,
    playing,
    error,
    volume,
    changeVolume,
    rate,
    adjust: (gains) => player.current?.adjust(gains),
  };
}

function Transport({ audio }) {
  return (
    <div className="listen-transport">
      <label>
        <Volume2 size={18} /> 실습 음량
        <input
          type="range"
          min="0"
          max="100"
          value={audio.volume}
          aria-label="실습 음량"
          aria-valuetext={`${audio.volume}%`}
          onChange={(e) => audio.changeVolume(+e.target.value)}
        />
        <b>{audio.volume}%</b>
      </label>
      <small role="status">
        {audio.playing ? `${audio.playing} 재생 중` : "재생 대기"}
      </small>
      <button onClick={audio.stop} disabled={!audio.playing}>
        <Square size={13} fill="currentColor" /> 정지
      </button>
      {audio.error && <div role="alert">{audio.error}</div>}
    </div>
  );
}

// The same four milliseconds in each tile, from low to high.
const tones = [100, 250, 500, 1000, 3000, 6000].map((hz) => ({
  hz,
  points: Array.from(
    { length: 241 },
    (_, i) =>
      `${i / 2},${(16 - 13 * Math.sin((2 * Math.PI * hz * 0.004 * i) / 240)).toFixed(1)}`,
  ).join(" "),
}));

function Tones({ audio }) {
  return (
    <section className="panel">
      <h2>
        <span className="mono">01</span>주파수별 소리 듣기
      </h2>
      <p>
        버튼을 누르면 한 가지 주파수의 소리만 1초 동안 나와요. 먼저 500 Hz와 1
        kHz를 번갈아 들어 보세요. 주파수가 두 배가 되면 한 옥타브 높아져요.
      </p>
      <div className="listen-tones">
        {tones.map(({ hz, points }) => (
          <button
            key={hz}
            data-playing={audio.playing === frequency(hz)}
            onClick={() => audio.play(frequency(hz), { hz, seconds: 1 })}
          >
            <svg viewBox="0 0 120 32" aria-hidden="true">
              <polyline
                points={points}
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
              />
            </svg>
            <span>
              <Play size={13} fill="currentColor" />
              {frequency(hz)}
            </span>
          </button>
        ))}
      </div>
      <p className="listen-note">
        같은 시간에 파형이 촘촘할수록 높은 소리예요. 같은 설정에서도 귀와 기기에
        따라 소리 크기가 다르게 느껴질 수 있어요.
      </p>
    </section>
  );
}

function Response({ gains, rate }) {
  const max = Math.min(20000, rate / 2);
  const span = Math.log(max / 20);
  const points = Array.from({ length: 161 }, (_, i) => {
    const hz = 20 * Math.exp((span * i) / 160);
    return `${i},${(-responseAt(hz, gains, rate)).toFixed(3)}`;
  }).join(" ");
  return (
    <div
      className="listen-chart"
      role="img"
      aria-label={`EQ 응답 곡선: ${bands.map(({ name }, i) => `${name} ${gainLabel(gains[i])}`).join(", ")}`}
    >
      <div className="listen-axis">
        <span>+6 dB</span>
        <span>0</span>
        <span>−6 dB</span>
      </div>
      <div className="listen-plot">
        {bands.map(({ hz }) => (
          <span
            key={hz}
            style={{ left: `${(100 * Math.log(hz / 20)) / span}%` }}
          >
            <b>{frequency(hz)}</b>
          </span>
        ))}
        <svg
          viewBox="0 -6 160 12"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <polygon
            points={`0,0 ${points} 160,0`}
            fill="currentColor"
            opacity=".14"
          />
          <polyline
            points={points}
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
      </div>
    </div>
  );
}

function Equalizer({ audio }) {
  const [gains, setGains] = useState([4, 0, -3]);
  function change(next) {
    setGains(next);
    audio.adjust(next);
  }
  return (
    <section className="panel">
      <h2>
        <span className="mono">02</span>EQ 시뮬레이터
      </h2>
      <p>
        직접 합성한 {musicSeconds}초짜리 연주예요. ‘EQ 재생’을 누르고 저음을
        내려 보세요. 베이스의 무게감이 어떻게 달라지나요?
      </p>
      <Response gains={gains} rate={audio.rate} />
      {bands.map(({ name, hz }, i) => (
        <label key={hz} className="listen-band">
          <span>
            {name} <small>{frequency(hz)}</small>
          </span>
          <input
            type="range"
            min="-6"
            max="6"
            value={gains[i]}
            aria-label={`${name} ${frequency(hz)}`}
            aria-valuetext={gainLabel(gains[i])}
            onChange={(e) => change(gains.with(i, +e.target.value))}
          />
          <b>{gainLabel(gains[i])}</b>
        </label>
      ))}
      <div className="listen-actions">
        <button
          data-playing={audio.playing === "EQ"}
          onClick={() =>
            audio.play("EQ", { seconds: musicSeconds, gains, live: true })
          }
        >
          <Play size={14} fill="currentColor" /> EQ 재생
        </button>
        <button
          data-playing={audio.playing === "원음"}
          onClick={() =>
            audio.play("원음", { seconds: musicSeconds, gains: flat })
          }
        >
          <Play size={14} fill="currentColor" /> 원음 재생
        </button>
        <button onClick={() => change(flat)}>
          <RotateCcw size={15} /> 초기화
        </button>
      </div>
      <p className="listen-note">
        곡선은 원음(0 dB)에서 각 대역을 얼마나 키우거나 줄였는지 보여 줘요. 원음
        재생에는 조절값이 적용되지 않아요.
      </p>
    </section>
  );
}

const drawX = () => (Math.random() < 0.5 ? "A" : "B");
const labels = ["A", "B", "X"];

function BlindTest({ audio }) {
  const [round, setRound] = useState(0);
  const [answer, setAnswer] = useState(drawX);
  const [heard, setHeard] = useState([]);
  const [guess, setGuess] = useState("");
  const [score, setScore] = useState(0);
  const band = bands[round];
  const last = round === bands.length - 1;

  async function listen(label) {
    const started = await audio.play(label, {
      seconds: 3,
      gains: abxGains(round, answer, label),
    });
    if (started && !heard.includes(label)) setHeard((list) => [...list, label]);
  }

  function submit(label) {
    audio.stop();
    setGuess(label);
    if (answer === label) setScore(score + 1);
  }

  function next() {
    audio.stop();
    setHeard([]);
    setGuess("");
    setAnswer(drawX());
    setRound(last ? 0 : round + 1);
    if (last) setScore(0);
  }

  return (
    <section className="panel">
      <h2>
        <span className="mono">03</span>ABX 블라인드 테스트
      </h2>
      <p>
        A는 원음, B는 한 대역을 강조한 소리예요. X는 둘 중 하나로 무작위로
        정해져요. 같은 3초 구간을 여러 번 듣고 X와 같은 쪽을 골라 보세요.
      </p>
      <div className="row">
        <strong>
          문제 {round + 1} / {bands.length} · {band.name}
        </strong>
        <small>맞힌 문제 {score}개</small>
      </div>
      <p className="listen-note">
        B는 {frequency(band.hz)}를 6 dB 올렸어요. {band.cue}에 집중해 보세요.
      </p>
      <div className="listen-abx">
        {labels.map((label) => (
          <button
            key={label}
            data-playing={audio.playing === label}
            onClick={() => listen(label)}
            aria-label={`${label} 재생${heard.includes(label) ? " (들었음)" : ""}`}
          >
            <Play size={14} fill="currentColor" /> {label}
            {heard.includes(label) && <Check size={15} />}
          </button>
        ))}
      </div>
      <div aria-live="polite">
        {guess ? (
          <div className="listen-result">
            <strong className={guess === answer ? "success" : ""}>
              {guess === answer ? "정답이에요!" : "다시 들어 볼까요?"} X는{" "}
              {answer}였어요.
            </strong>
            {last && (
              <p>
                총 {bands.length}문제 중 {score}문제를 맞혔어요.
              </p>
            )}
            <button onClick={next}>{last ? "다시 도전" : "다음 문제"}</button>
          </div>
        ) : (
          <>
            <p>
              {heard.length === 3
                ? "X는 어느 쪽과 같았나요?"
                : "A, B, X를 모두 들으면 답을 고를 수 있어요."}
            </p>
            <div className="listen-actions">
              {["A", "B"].map((label) => (
                <button
                  key={label}
                  disabled={heard.length < 3}
                  onClick={() => submit(label)}
                >
                  X는 {label}
                </button>
              ))}
            </div>
          </>
        )}
      </div>
      <p className="listen-note">
        EQ를 바꾸면 전체 음량도 달라질 수 있어요. 점수는 연습용이며 청력이나
        장비 성능을 평가하지 않아요.
      </p>
    </section>
  );
}

export default function Listening() {
  const audio = usePlayer();
  return (
    <div className="listening">
      <aside>
        <Headphones size={20} />
        기기 음량을 먼저 최소로 낮춰 주세요. 실습 음량은 앱에서 제한한 범위의
        비율로, 실제 귀에 닿는 소리 크기와 달라요. 잘 안 들리는 음은 건너뛰고
        불편하면 바로 정지하세요.
      </aside>
      <Transport audio={audio} />
      <Tones audio={audio} />
      <Equalizer audio={audio} />
      <BlindTest audio={audio} />
    </div>
  );
}
