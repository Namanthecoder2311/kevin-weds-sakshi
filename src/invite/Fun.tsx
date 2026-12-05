// The "movie" part of the invitation: a film-strip story, a quiz, a catch-the-monogram game and
// end credits that roll as you scroll. Everything reads from config.ts; the only mark used is the KS symbol.
import confetti from 'canvas-confetti';
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';
import { useEffect, useMemo, useRef, useState } from 'react';
import { COUPLE, CREDITS, EVENTS, STORY } from './config';
import { Reveal } from './Sections';

const GOLD = ['#c9a24a', '#e7c977', '#9c1f45', '#fff3c4', '#ffffff'];
const SYMBOL = '/ks-symbol.png';

function burst(x = 0.5, y = 0.6, n = 110) {
  confetti({ particleCount: n, spread: 75, startVelocity: 40, origin: { x, y }, colors: GOLD, scalar: 0.9 });
}

/** A clapperboard-style tag, the way a film scene is labelled. */
function Slate({ scene, label }: { scene: string; label: string }) {
  return (
    <div className="mx-auto flex w-fit items-center gap-2.5 rounded-md bg-[#1b0a10] px-3.5 py-1.5 font-sans text-[0.62rem] tracking-[0.3em] text-[#e7c977] uppercase shadow-lg ring-1 ring-[#c9a24a]/50">
      <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#ff4d6d]" />
      Scene {scene} · {label}
    </div>
  );
}

function Heading({ title, sub }: { title: string; sub: string }) {
  return (
    <>
      <h2 className="mt-4 font-script text-[clamp(2.5rem,10.5vw,3.8rem)] leading-[1.12] text-[#9c1f45]">{title}</h2>
      <p className="mt-1 font-serif text-[1.02rem] text-[#5f4045] italic">{sub}</p>
    </>
  );
}

const SPROCKETS = 'h-2.5 opacity-60 [background-image:radial-gradient(circle,#fbf7f1_2px,transparent_2.6px)] [background-size:14px_10px]';

/* ───────── 1 · the story reel ───────── */
export function StoryReel() {
  return (
    <section className="relative pt-2 pb-4">
      <Reveal className="px-6 text-center">
        <Slate scene="01" label="The story so far" />
        <Heading title="Our Story" sub="Now showing · swipe through the reel" />
      </Reveal>
      <div className="mt-8 flex snap-x snap-mandatory gap-5 overflow-x-auto px-[9vw] pt-2 pb-8 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {STORY.map((c, i) => (
          <Frame key={c.title} i={i} title={c.title} line={c.line} />
        ))}
      </div>
    </section>
  );
}

function Frame({ i, title, line }: { i: number; title: string; line: string }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 30, rotate: i % 2 ? 1.6 : -1.6 }}
      whileInView={{ opacity: 1, y: 0, rotate: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.8, ease: [0.2, 0.7, 0.2, 1] }}
      className="relative w-[80vw] max-w-[330px] shrink-0 snap-center"
    >
      <div className="rounded-xl bg-[#1b0a10] px-3 py-3 shadow-[0_30px_50px_-25px_rgba(60,10,25,0.7)] ring-1 ring-[#c9a24a]/30">
        <div className={SPROCKETS} />
        {/* the title card: the symbol on the sky it was drawn for */}
        <div className="relative my-2 flex h-[200px] items-center justify-center overflow-hidden rounded-md bg-[radial-gradient(90%_80%_at_50%_30%,#e4ebf7,#c3cde6_70%,#b7c3e0)]">
          <img src={SYMBOL} alt="" className="h-[86%] w-auto drop-shadow-[0_6px_14px_rgba(40,20,70,0.3)]" />
          <span className="absolute top-2.5 left-3 font-sans text-[0.6rem] tracking-[0.3em] text-[#5b0d1f]/75">
            {String(i + 1).padStart(2, '0')} / {String(STORY.length).padStart(2, '0')}
          </span>
        </div>
        <div className="px-3 pt-3 pb-4 text-center">
          <p className="font-sans text-[0.62rem] tracking-[0.3em] text-[#e7c977] uppercase">Chapter {i + 1}</p>
          <h3 className="mt-1 font-script text-[2.5rem] leading-none text-[#fff3c4]">{title}</h3>
          <p className="mt-2 font-serif text-[0.95rem] leading-relaxed text-[#f6e7cf] italic">{line}</p>
        </div>
        <div className={SPROCKETS} />
      </div>
    </motion.article>
  );
}

/* ───────── 2 · the quiz ───────── */
type Question = { q: string; correct: string; wrong: string[] };

const shuffle = <T,>(arr: T[]) => [...arr].sort(() => Math.random() - 0.5);

function buildQuestions(): Question[] {
  const haldi = EVENTS.find((e) => e.id === 'haldi')!;
  const samota = EVENTS.find((e) => e.id === 'samota')!;
  const wedding = EVENTS.find((e) => e.id === 'wedding')!;
  return [
    { q: 'Where is the big day happening?', correct: wedding.place, wrong: ['A cruise ship in the Arabian Sea', 'The rooftop of a moving train', 'The moon, obviously'] },
    { q: 'When is the Haldi?', correct: `${haldi.day} · ${haldi.time}`, wrong: [`${samota.day} · ${samota.time}`, 'The Big Day · 3:45 pm', 'Next Tuesday, probably'] },
    { q: 'What is the Haldi dress code?', correct: haldi.dress.split(' · ')[0], wrong: ['Black tie & sneakers', 'Matching onesies', 'Pyjamas, obviously'] },
    { q: 'Whose wedding is this?', correct: `${COUPLE.bride} & ${COUPLE.groom}`, wrong: ['Romeo & Juliet', 'Tom & Jerry', 'Nobody, it is a drill'] },
  ];
}

export function Quiz() {
  const questions = useMemo(
    () => buildQuestions().map((q) => ({ ...q, options: shuffle([q.correct, ...q.wrong]) })),
    [],
  );
  const [idx, setIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  const cur = questions[idx];
  const correct = picked !== null && picked === cur.correct;

  const choose = (opt: string, e: React.MouseEvent) => {
    if (picked) return;
    setPicked(opt);
    if (opt === cur.correct) {
      setScore((s) => s + 1);
      burst(e.clientX / window.innerWidth, e.clientY / window.innerHeight, 70);
    }
  };
  const next = () => {
    setPicked(null);
    if (idx + 1 >= questions.length) setDone(true);
    else setIdx(idx + 1);
  };
  const restart = () => {
    setIdx(0);
    setScore(0);
    setPicked(null);
    setDone(false);
  };

  useEffect(() => {
    if (done && score === questions.length) burst(0.5, 0.45, 220);
  }, [done, score, questions.length]);

  const verdict =
    score === questions.length
      ? 'Perfect score! VIP guest status unlocked 👑'
      : score >= 2
        ? 'Solid! You are officially allowed on the dance floor.'
        : 'Honest effort. We will still hug you at the entrance 🤗';

  return (
    <section className="relative px-6 text-center">
      <Reveal>
        <Slate scene="02" label="The quiz" />
        <Heading title="How well do you know us?" sub="Four questions. No cheating, the answers are on this page." />
      </Reveal>

      <Reveal className="mx-auto mt-8 w-[min(94vw,520px)]">
        <div className="rounded-[1.6rem] bg-[linear-gradient(180deg,#fffdf8,#fbf2e2)] p-6 shadow-[0_30px_60px_-30px_rgba(90,45,25,0.55)] ring-1 ring-[#e3cfa6] sm:p-7">
          <AnimatePresence mode="wait">
            {!done ? (
              <motion.div key={idx} initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} transition={{ duration: 0.35 }}>
                <p className="font-sans text-[0.62rem] tracking-[0.3em] text-[#8c6a3a] uppercase">
                  Question {idx + 1} of {questions.length}
                </p>
                <h3 className="mt-2 font-serif text-[1.2rem] font-semibold text-[#4a2230]">{cur.q}</h3>
                <div className="mt-5 grid gap-2.5">
                  {cur.options.map((opt) => {
                    const isPick = picked === opt;
                    const isRight = picked !== null && opt === cur.correct;
                    return (
                      <button
                        key={opt}
                        onClick={(e) => choose(opt, e)}
                        disabled={picked !== null}
                        className={`rounded-xl border px-4 py-3 text-left font-serif text-[0.98rem] transition-all duration-300 ${
                          isRight
                            ? 'border-[#3e7b5b] bg-[#3e7b5b] text-white'
                            : isPick
                              ? 'border-[#9c1f45] bg-[#9c1f45]/10 text-[#7a0f24] line-through'
                              : 'border-[#e3cfa6] bg-white/70 text-[#4a2230] hover:border-[#c9a24a] hover:bg-white'
                        } ${picked !== null && !isRight && !isPick ? 'opacity-45' : ''}`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
                {picked !== null && (
                  <motion.p initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="mt-4 font-serif text-[0.98rem] text-[#5a3940] italic">
                    {correct ? 'Correct! ✨ You were paying attention.' : `Nope! The answer was “${cur.correct}”. Read the card above and try again next time.`}
                  </motion.p>
                )}
                {picked !== null && (
                  <button onClick={next} className="mt-5 rounded-full bg-[#9c1f45] px-6 py-2.5 font-sans text-[0.72rem] tracking-[0.25em] text-white uppercase shadow-lg">
                    {idx + 1 >= questions.length ? 'See my score' : 'Next →'}
                  </button>
                )}
              </motion.div>
            ) : (
              <motion.div key="done" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ type: 'spring', stiffness: 200, damping: 18 }}>
                <p className="font-sans text-[0.62rem] tracking-[0.3em] text-[#8c6a3a] uppercase">Your score</p>
                <p className="mt-1 font-script text-[4.5rem] leading-none text-[#9c1f45]">
                  {score}
                  <span className="text-[2rem] text-[#8c6a3a]"> / {questions.length}</span>
                </p>
                <p className="mt-4 font-serif text-[1.02rem] text-[#4a2230]">{verdict}</p>
                <button onClick={restart} className="mt-6 rounded-full border border-[#9c1f45] px-6 py-2.5 font-sans text-[0.72rem] tracking-[0.25em] text-[#9c1f45] uppercase">
                  Play again
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </Reveal>
    </section>
  );
}

/* ───────── 3 · catch the falling monograms ───────── */
type Falling = { id: number; x: number; dur: number; size: number };
const ROUND_SECONDS = 20;
const WOW_AT = 15;

export function CatchGame() {
  const [state, setState] = useState<'idle' | 'playing' | 'done'>('idle');
  const [score, setScore] = useState(0);
  const [time, setTime] = useState(ROUND_SECONDS);
  const [items, setItems] = useState<Falling[]>([]);
  const nextId = useRef(0);

  useEffect(() => {
    if (state !== 'playing') return;
    const spawn = window.setInterval(() => {
      const id = ++nextId.current;
      setItems((list) => [...list.slice(-14), { id, x: 6 + Math.random() * 82, dur: 2.2 + Math.random() * 1.6, size: 34 + Math.random() * 22 }]);
    }, 520);
    const tick = window.setInterval(() => setTime((t) => t - 1), 1000);
    return () => {
      window.clearInterval(spawn);
      window.clearInterval(tick);
    };
  }, [state]);

  useEffect(() => {
    if (state !== 'playing' || time > 0) return;
    setState('done');
    setItems([]);
  }, [time, state]);

  useEffect(() => {
    if (state === 'done' && score >= WOW_AT) burst(0.5, 0.5, 260);
  }, [state, score]);

  const start = () => {
    setScore(0);
    setTime(ROUND_SECONDS);
    setItems([]);
    setState('playing');
  };

  const catchIt = (id: number, e: React.PointerEvent) => {
    setItems((list) => list.filter((it) => it.id !== id));
    setScore((s) => s + 1);
    burst(e.clientX / window.innerWidth, e.clientY / window.innerHeight, 26);
  };

  const drop = (id: number) => setItems((list) => list.filter((it) => it.id !== id));

  return (
    <section className="relative px-6 text-center">
      <Reveal>
        <Slate scene="03" label="The game" />
        <Heading title="Catch the monograms" sub={`Tap as many as you can in ${ROUND_SECONDS} seconds. ${WOW_AT}+ and the lanterns come out.`} />
      </Reveal>

      <Reveal className="mx-auto mt-8 w-[min(94vw,520px)]">
        <div className="relative h-[360px] overflow-hidden rounded-[1.6rem] bg-[radial-gradient(90%_70%_at_50%_30%,#8e1f36,#5b0d1f_60%,#3c0715)] shadow-[0_30px_60px_-30px_rgba(60,10,25,0.8)] ring-1 ring-[#c9a24a]/40 select-none">
          <div className="absolute inset-x-0 top-0 z-10 flex items-center justify-between px-5 pt-4 font-sans text-[0.7rem] tracking-[0.25em] text-[#f3d98e] uppercase">
            <span>Score {score}</span>
            <span>{state === 'playing' ? `${time}s` : `Best of ${ROUND_SECONDS}s`}</span>
          </div>

          {state === 'playing' &&
            items.map((it) => (
              <motion.img
                key={it.id}
                src={SYMBOL}
                alt=""
                draggable={false}
                initial={{ y: -60 }}
                animate={{ y: 380 }}
                transition={{ duration: it.dur, ease: 'linear' }}
                onAnimationComplete={() => drop(it.id)}
                onPointerDown={(e) => catchIt(it.id, e)}
                style={{ left: `${it.x}%`, width: it.size }}
                className="absolute top-0 cursor-pointer touch-manipulation drop-shadow-[0_0_7px_rgba(255,236,180,0.95)]"
              />
            ))}

          {state !== 'playing' && (
            <div className="absolute inset-0 grid place-items-center px-8">
              <AnimatePresence mode="wait">
                {state === 'idle' ? (
                  <motion.div key="idle" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex flex-col items-center">
                    <img src={SYMBOL} alt="" className="w-24 drop-shadow-[0_8px_16px_rgba(0,0,0,0.5)]" />
                    <button onClick={start} className="mt-5 rounded-full bg-[#e7c977] px-7 py-3 font-sans text-[0.75rem] tracking-[0.25em] text-[#4a0a18] uppercase shadow-lg">
                      Start
                    </button>
                  </motion.div>
                ) : (
                  <motion.div key="done" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ type: 'spring', stiffness: 200, damping: 18 }} className="flex flex-col items-center">
                    <p className="font-script text-[4rem] leading-none text-[#fff3c4]">{score >= WOW_AT ? 'WOW!' : 'So close!'}</p>
                    <p className="mt-3 font-serif text-[1rem] text-[#f6e7cf] italic">
                      {score} monograms caught. {score >= WOW_AT ? 'You are a natural. Save us a dance.' : 'One more go and you will get there.'}
                    </p>
                    <button onClick={start} className="mt-5 rounded-full border border-[#e7c977] px-6 py-2.5 font-sans text-[0.72rem] tracking-[0.25em] text-[#f3d98e] uppercase">
                      Play again
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )}
        </div>
      </Reveal>
    </section>
  );
}

/* ───────── 4 · the end credits, rolling as you scroll ───────── */
export function Credits() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['60%', '-70%']);
  return (
    <section ref={ref} className="relative h-[200svh] bg-[#140609]">
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        <div className="pointer-events-none absolute inset-x-0 top-0 z-10 h-32 bg-gradient-to-b from-[#140609] to-transparent" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-32 bg-gradient-to-t from-[#140609] to-transparent" />
        <motion.div style={{ y }} className="absolute inset-x-0 top-0 flex flex-col items-center gap-12 px-6 text-center text-[#f3e6cf]">
          <p className="font-sans text-[0.62rem] tracking-[0.4em] text-[#e7c977] uppercase">A Wedding Production</p>
          {CREDITS.map((c) => (
            <div key={c.role}>
              <p className="font-sans text-[0.62rem] tracking-[0.35em] text-[#c9a24a] uppercase">{c.role}</p>
              {c.names.map((n) => (
                <p key={n} className="mt-1 font-script text-[2.1rem] leading-snug text-[#fff3c4]">
                  {n}
                </p>
              ))}
            </div>
          ))}
          <img src={SYMBOL} alt="" className="mt-4 w-28 drop-shadow-[0_8px_18px_rgba(0,0,0,0.5)]" />
          <p className="font-script text-[2.8rem] text-[#e7c977]">The End</p>
          <p className="font-serif text-[0.95rem] text-[#c9b48a] italic">See you at the wedding.</p>
        </motion.div>
      </div>
    </section>
  );
}
