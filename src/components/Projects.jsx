import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useInView } from 'framer-motion'
import { fadeUp, stagger, cardItem, underlineDraw } from '../lib/motion.js'

function Kas4bPreview() {
  const ranks = [
    { rank: '#1', label: 'CRUXEval+' },
    { rank: '#2', label: 'Habermas+' },
    { rank: '#2', label: 'BPoMP+' },
    { rank: '#3', label: 'CLadder+' },
  ]
  return (
    <div className="h-44 bg-gradient-to-br from-gray-50 via-white to-green-50/60 border-b border-gray-100 p-6 flex flex-col justify-between">
      <div className="flex items-center justify-between">
        <span className="text-[10px] font-bold tracking-[0.16em] uppercase text-green-700 bg-green-50 border border-green-100 px-2.5 py-1 rounded">
          Qwen3-4B · LoRA r=64
        </span>
        <span className="text-[10px] font-semibold tracking-wide uppercase text-gray-400">
          Decision Index 0.3
        </span>
      </div>
      <div className="grid grid-cols-4 gap-2.5">
        {ranks.map(({ rank, label }) => (
          <div key={label} className="bg-white border border-gray-200/80 rounded-lg px-2.5 py-2.5 text-center shadow-sm">
            <div className="text-lg font-extrabold tracking-tight text-gray-900">{rank}</div>
            <div className="text-[10px] font-medium text-gray-500 truncate">{label}</div>
          </div>
        ))}
      </div>
    </div>
  )
}

function OverthinkPreview() {
  const levels = [
    { effort: 'none', tok: '0 tok', width: '8%', opt: true },
    { effort: 'low', tok: '15 tok', width: '39%', opt: false },
    { effort: 'medium', tok: '22 tok', width: '58%', opt: false },
    { effort: 'high', tok: '38 tok', width: '100%', opt: false },
  ]
  return (
    <div className="h-44 bg-gradient-to-br from-gray-50 via-white to-green-50/60 border-b border-gray-100 p-6 flex flex-col justify-between">
      <div className="flex items-center justify-between">
        <span className="text-[10px] font-bold tracking-[0.16em] uppercase text-green-700 bg-green-50 border border-green-100 px-2.5 py-1 rounded">
          77.9% Overthinking Tax
        </span>
        <span className="text-[10px] font-semibold tracking-wide uppercase text-gray-400">
          Pareto · Node 20+
        </span>
      </div>
      <div className="space-y-1.5 font-mono text-[10px]">
        {levels.map(({ effort, tok, width, opt }) => (
          <div key={effort} className="flex items-center gap-2.5">
            <span className={`w-12 shrink-0 ${opt ? 'font-bold text-green-700' : 'text-gray-500'}`}>
              {effort}
            </span>
            <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
              <div
                className={`h-full rounded-full ${opt ? 'bg-green-500' : 'bg-gray-300'}`}
                style={{ width }}
              />
            </div>
            <span className={`w-11 text-right shrink-0 ${opt ? 'font-bold text-green-700' : 'text-gray-400'}`}>
              {opt ? '★ OPT' : tok}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

function DriftdiffPreview() {
  const rows = [
    { label: 'Latency p50', base: '1553ms', delta: '-31.8%', good: true },
    { label: 'Output tok', base: '11.8', delta: '+59.6%', good: false },
    { label: 'JSON valid', base: '100%', delta: '1 key miss', good: false },
  ]
  return (
    <div className="h-44 bg-gradient-to-br from-gray-50 via-white to-green-50/60 border-b border-gray-100 p-6 flex flex-col justify-between">
      <div className="flex items-center justify-between">
        <span className="text-[10px] font-bold tracking-[0.16em] uppercase text-green-700 bg-green-50 border border-green-100 px-2.5 py-1 rounded">
          git diff for LLMs
        </span>
        <span className="text-[10px] font-semibold tracking-wide uppercase text-gray-400">
          Zero Deps · MIT
        </span>
      </div>
      <div className="bg-white border border-gray-200/80 rounded-lg px-3.5 py-2.5 shadow-sm font-mono text-[11px] space-y-1">
        {rows.map(({ label, base, delta, good }) => (
          <div key={label} className="flex items-center justify-between gap-2">
            <span className="text-gray-500">{label}</span>
            <div className="flex items-center gap-2">
              <span className="text-gray-400">{base}</span>
              <span className={`font-semibold ${good ? 'text-green-600' : 'text-amber-600'}`}>
                {delta}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function NepaliTtsPreview() {
  const benchmarks = [
    { device: 'M5 Pro Mac', rtf: '0.082', width: '8.2%' },
    { device: 'Android phone', rtf: '0.554', width: '55.4%' },
  ]
  return (
    <div className="h-44 bg-gradient-to-br from-gray-50 via-white to-green-50/60 border-b border-gray-100 p-5 sm:p-6 flex flex-col justify-between">
      <div className="flex flex-wrap items-center justify-between gap-1">
        <span className="text-[10px] font-bold tracking-[0.12em] uppercase text-green-700 bg-green-50 border border-green-100 px-2.5 py-1 rounded">
          NeuTTS Mini 1 · RC3
        </span>
        <span className="text-[10px] font-semibold uppercase text-gray-500">Offline CPU</span>
      </div>
      <div className="space-y-1.5">
        <div className="flex flex-wrap justify-between gap-1 text-[10px] text-gray-500">
          <span>RC2 CLI wall real-time factor</span>
          <span>Lower is faster</span>
        </div>
        <div className="space-y-2 font-mono text-[11px]">
          {benchmarks.map(({ device, rtf, width }) => (
            <div key={device} className="flex items-center gap-2">
              <span className="w-24 shrink-0 text-gray-600">{device}</span>
              <div className="relative flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
                <div className="h-full rounded-full bg-green-500" style={{ width }} />
              </div>
              <span className="w-12 shrink-0 text-right font-semibold text-green-700">{rtf}</span>
            </div>
          ))}
        </div>
        <p className="text-[10px] text-gray-500">Below 1 means faster than audio playback.</p>
      </div>
    </div>
  )
}

function TakeMapPreview() {
  const lines = [
    { number: '01', text: 'Welcome to the studio.', status: '2 takes', recorded: true },
    { number: '02', text: 'Let’s begin the recording.', status: '1 take', recorded: true },
    { number: '03', text: 'Thanks for listening.', status: 'Missing', recorded: false },
  ]
  return (
    <div className="h-44 bg-gradient-to-br from-gray-50 via-white to-green-50/60 border-b border-gray-100 p-5 sm:p-6 flex flex-col justify-between">
      <div className="flex flex-wrap items-center justify-between gap-1">
        <span className="text-[10px] font-bold tracking-[0.12em] uppercase text-green-700 bg-green-50 border border-green-100 px-2.5 py-1 rounded">
          TinyASR · WebAssembly
        </span>
        <span className="text-[10px] font-semibold uppercase text-gray-500">25 languages</span>
      </div>
      <div className="bg-white border border-gray-200/80 rounded-lg p-2.5 shadow-sm">
        <div className="flex justify-between gap-2 mb-1.5 text-[10px] text-gray-500">
          <span>Sample script</span>
          <span className="font-semibold text-green-700">2 of 3 recorded</span>
        </div>
        <div className="divide-y divide-gray-100">
          {lines.map(({ number, text, status, recorded }) => (
            <div key={number} className="flex items-center gap-2 py-1 text-[11px]">
              <span className="text-gray-400 font-mono shrink-0">{number}</span>
              <span className="text-gray-700 truncate flex-1">{text}</span>
              <span className={`shrink-0 font-semibold ${recorded ? 'text-green-700' : 'text-amber-700'}`}>
                {status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

const projects = [
  {
    preview: <Kas4bPreview />,
    name: 'kas-4b',
    featured: true,
    desc: 'Fine-tuned 4B decision model submitted to Decision Index 0.3. Ranks #1 on CRUXEval+, #2 on Habermas Machine+ and BPoMP+, and #3 on CLadder+ out of 112 global entries — beating models up to 28B.',
    links: [
      { label: 'Model ↗', href: 'https://huggingface.co/kpiya/kas-4b', primary: true },
      { label: 'GitHub', href: 'https://github.com/kashavpiya/kas-4b', primary: false },
      { label: 'Results', href: '/artifacts/kas-4b', primary: false, internal: true },
    ],
  },
  {
    preview: <NepaliTtsPreview />,
    name: 'Nepali Voice · NeuTTS Mini 1',
    desc: 'Experimental Nepali text-to-speech fine-tune trained on 40 hours of speech. Runs offline on CPU after setup, with a Nepali pronunciation frontend, reproducible Mac and Android benchmarks, and documented limitations.',
    links: [
      { label: 'Listen & model ↗', href: 'https://huggingface.co/kpiya/neutts-mini-1-nepali', primary: true },
      { label: 'GitHub', href: 'https://github.com/kashavpiya/neutts-mini-1-nepali', primary: false },
      { label: 'Benchmarks', href: 'https://github.com/kashavpiya/neutts-mini-1-nepali/blob/main/BENCHMARKS.md', primary: false },
    ],
  },
  {
    preview: <TakeMapPreview />,
    name: 'Take Map',
    desc: 'Open-source, local-first voiceover studio powered by TinyASR in WebAssembly. Records script lines in any order, matches and scores takes across 25 languages, and exports stitched WAV audio with synchronized SRT/VTT captions — without uploading audio.',
    links: [
      { label: 'Try live ↗', href: 'https://takemap.piyakashav.xyz', primary: true },
      { label: 'GitHub', href: 'https://github.com/kashavpiya/takemap', primary: false },
      { label: 'Demo video', href: 'https://github.com/kashavpiya/takemap/releases/tag/v0.2.0', primary: false },
    ],
  },
  {
    preview: <OverthinkPreview />,
    name: 'overthink',
    desc: 'Zero-dependency reasoning-effort Pareto meter and router config generator for Node 20+. Sweeps prompts across effort levels, measures your Overthinking Tax, and exports drop-in routing configs.',
    links: [
      { label: 'GitHub ↗', href: 'https://github.com/kashavpiya/overthink', primary: true },
    ],
  },
  {
    preview: <DriftdiffPreview />,
    name: 'driftdiff',
    desc: 'git diff for LLM model upgrades. Compares two models on the same prompts or replays JSONL traces to catch cost, latency, tool-call, JSON validity, and refusal regressions before shipping.',
    links: [
      { label: 'GitHub ↗', href: 'https://github.com/kashavpiya/driftdiff', primary: true },
    ],
  },
]

export default function Projects() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 'some' })

  return (
    <section id="projects" ref={ref} className="max-w-5xl mx-auto px-6 sm:px-8 py-16 sm:py-24 lg:py-28">
      <motion.div variants={stagger} initial="hidden" animate={inView ? 'visible' : 'hidden'}>

        <motion.p variants={fadeUp} className="text-xs font-bold tracking-[0.2em] uppercase text-green-600 mb-4">
          Projects
        </motion.p>
        <motion.h2 variants={fadeUp} className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-[-0.03em] leading-tight mb-3">
          Selected work
        </motion.h2>
        <motion.div variants={underlineDraw} style={{ originX: 0 }} className="h-0.5 w-16 bg-green-600 mb-4" />
        <motion.p variants={fadeUp} className="text-gray-500 text-base mb-14 max-w-lg">
          Independent AI builds, speech research, and open-source developer tools.
        </motion.p>

        <motion.div variants={stagger} className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {projects.map(({ preview, name, desc, links, featured }) => (
            <motion.div
              key={name}
              variants={cardItem}
              whileHover={{ y: -4 }}
              className={`border border-gray-200 rounded-xl overflow-hidden bg-white hover:shadow-[0_16px_48px_rgba(0,0,0,0.08)] transition-shadow ${
                featured ? 'lg:col-span-2' : ''
              }`}
            >
              {preview}

              {/* Body */}
              <div className="p-6">
                <h3 className="font-bold text-base text-gray-900 mb-2">{name}</h3>
                <p className="text-sm text-gray-500 leading-relaxed mb-5">{desc}</p>
                <div className="flex flex-wrap gap-3">
                  {links.map(({ label, href, primary, internal }) => (
                    internal ? (
                      <Link
                        key={href}
                        to={href}
                        className={`text-xs font-semibold px-4 py-2 rounded-md border transition-colors ${
                          primary
                            ? 'bg-gray-900 text-white border-gray-900 hover:bg-green-600 hover:border-green-600'
                            : 'text-gray-700 border-gray-200 hover:border-green-600 hover:text-green-600'
                        }`}
                      >
                        {label}
                      </Link>
                    ) : (
                      <a
                        key={href}
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`text-xs font-semibold px-4 py-2 rounded-md border transition-colors ${
                          primary
                            ? 'bg-gray-900 text-white border-gray-900 hover:bg-green-600 hover:border-green-600'
                            : 'text-gray-700 border-gray-200 hover:border-green-600 hover:text-green-600'
                        }`}
                      >
                        {label}
                      </a>
                    )
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  )
}
