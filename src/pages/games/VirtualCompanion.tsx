import { lazy, Suspense, useEffect, useMemo, useRef, useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowRight, Brain, Check, Heart, LockKeyhole, MessageCircle, RotateCcw, Send, ShieldCheck,
  SlidersHorizontal, Sparkles, Trash2, UserRound, WandSparkles,
} from 'lucide-react'
import { characters, characterById } from '../../data/characters'
import { outfits, resolveOutfit } from '../../data/outfits'
import { periodActivitySentence, periodProfiles } from '../../data/dayCycle'
import { useProfile } from '../../context/ProfileContext'
import { useTimeOfDay } from '../../context/TimeOfDayContext'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import {
  aiEndpoint, defaultCompanionSettings, localReply, modeLabels, openingMessage, requestAiReply,
  type CompanionMessage, type CompanionMode, type CompanionSettings,
} from '../../lib/companion'
import type { CharacterPose } from '../../components/character/CharacterModel'

const CharacterStage = lazy(() => import('../../components/character/CharacterStage'))

type LocalSettings = CompanionSettings & { memory: boolean }

const defaultLocal: LocalSettings = { ...defaultCompanionSettings, memory: true }

function randomId() {
  try { return crypto.randomUUID() } catch { return `m-${Date.now()}-${Math.random().toString(16).slice(2)}` }
}

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key)
    if (!raw) return fallback
    return JSON.parse(raw) as T
  } catch {
    return fallback
  }
}

function settingsKey(profileId: string, characterId: string) {
  return `ad-companion-settings-v1:${profileId}:${characterId}`
}

function chatKey(profileId: string, characterId: string) {
  return `ad-companion-chat-v1:${profileId}:${characterId}`
}

export default function VirtualCompanion() {
  const [params, setParams] = useSearchParams()
  const navigate = useNavigate()
  const initial = params.get('character')
  const [selectedId, setSelectedId] = useState(initial && characterById(initial) ? initial : 'aurora')
  const character = characterById(selectedId) ?? characters[0]
  const { profile, openProfileDialog, recordCompanionMessage, recordPlay, markDiscovered } = useProfile()
  const { period, profile: timeProfile } = useTimeOfDay()
  const { reduced } = useReducedMotion()
  const [messages, setMessages] = useState<CompanionMessage[]>([])
  const [input, setInput] = useState('')
  const [typing, setTyping] = useState(false)
  const [settings, setSettings] = useState<LocalSettings>(defaultLocal)
  const [pose, setPose] = useState<CharacterPose>('idle')
  const [clearArmed, setClearArmed] = useState(false)
  const [settingsOpen, setSettingsOpen] = useState(false)
  const guestMemory = useRef<Record<string, CompanionMessage[]>>({})
  const scrollRef = useRef<HTMLDivElement>(null)
  const selectedRef = useRef(selectedId)
  selectedRef.current = selectedId

  const personaName = profile?.persona.displayName ?? 'Night Owl'
  const savedOutfit = profile?.outfits[character.id]
  const baseOutfit = outfits.find((item) => item.id === savedOutfit) ?? outfits[0]
  const { outfit, timeAware } = resolveOutfit(character, baseOutfit, period)
  const prefsKey = profile ? settingsKey(profile.id, character.id) : ''
  const conversationKey = profile ? chatKey(profile.id, character.id) : ''

  useEffect(() => {
    markDiscovered(character.id)
    setParams({ character: character.id }, { replace: true })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [character.id])

  useEffect(() => {
    if (!profile) return
    recordPlay({
      id: `virtual-companion:${character.id}`,
      title: `Virtual Companion · ${character.name}`,
      subtitle: 'After Hours · conversation',
      path: `/after-hours/virtual-companion?character=${character.id}`,
      image: character.image,
    })
    // Record once per character visit; profile dedupes by id.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [character.id, profile?.id])

  useEffect(() => {
    const storedSettings = profile ? readJson<LocalSettings>(prefsKey, defaultLocal) : defaultLocal
    const nextSettings = { ...defaultLocal, ...storedSettings }
    setSettings(nextSettings)
    setTyping(false)
    setInput('')
    const stored = profile && nextSettings.memory ? readJson<CompanionMessage[]>(conversationKey, []) : []
    if (stored && stored.length > 0) {
      setMessages(stored)
    } else if (!profile) {
      setMessages(guestMemory.current[character.id] ?? [{
        id: randomId(), role: 'companion', text: openingMessage(character, personaName, nextSettings, period), at: Date.now(), source: 'local',
      }])
    } else {
      setMessages([{
        id: randomId(), role: 'companion', text: openingMessage(character, personaName, nextSettings, period), at: Date.now(), source: 'local',
      }])
    }
    // Reload conversation when the character or profile changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [profile?.id, character.id, prefsKey, conversationKey])

  useEffect(() => {
    if (!profile || !conversationKey) return
    try {
      if (settings.memory && messages.length > 0) {
        window.localStorage.setItem(conversationKey, JSON.stringify(messages.slice(-80)))
      } else if (!settings.memory) {
        window.localStorage.removeItem(conversationKey)
      }
    } catch { /* storage can be unavailable */ }
  }, [messages, profile, conversationKey, settings.memory])

  useEffect(() => {
    if (profile && prefsKey) {
      try { window.localStorage.setItem(prefsKey, JSON.stringify(settings)) } catch { /* ignore */ }
    }
    if (!profile) guestMemory.current[character.id] = messages
  }, [settings, profile, prefsKey, character.id, messages])

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight
  }, [messages, typing])

  useEffect(() => {
    if (!['wave', 'dance', 'run', 'walk', 'turn'].includes(pose)) return
    const timer = window.setTimeout(() => setPose('idle'), 3600)
    return () => window.clearTimeout(timer)
  }, [pose])

  const selectCharacter = (id: string) => {
    setSelectedId(id)
    setParams({ character: id }, { replace: true })
  }

  const send = async (raw?: string) => {
    const text = (raw ?? input).trim()
    if (!text || typing) return
    const userMessage: CompanionMessage = { id: randomId(), role: 'user', text, at: Date.now() }
    const history = [...messages, userMessage]
    setMessages(history)
    setInput('')
    setTyping(true)
    recordCompanionMessage()
    if (/(kiss|flirt|date|tonight|beautiful|handsome)/i.test(text)) setPose('dance')
    else if (/(hi|hey|hello|goodnight|bye)/i.test(text)) setPose('wave')
    else if (/(sad|lonely|tired|stress)/i.test(text)) setPose('sit')

    const local = localReply(character, settings, history, text, personaName, period)
    const targetId = character.id
    let reply = local
    let source: 'local' | 'ai' = 'local'
    if (aiEndpoint) {
      const remote = await requestAiReply(character, settings, history, text, personaName, period)
      if (remote) {
        reply = remote
        source = 'ai'
      }
    } else {
      await new Promise((resolve) => window.setTimeout(resolve, reduced ? 80 : 420))
    }
    if (selectedRef.current !== targetId) return
    setMessages([...history, { id: randomId(), role: 'companion', text: reply, at: Date.now(), source }])
    setTyping(false)
  }

  const clearConversation = () => {
    if (!clearArmed) {
      setClearArmed(true)
      window.setTimeout(() => setClearArmed(false), 3200)
      return
    }
    setMessages([{
      id: randomId(), role: 'companion', text: openingMessage(character, personaName, settings, period), at: Date.now(), source: 'local',
    }])
    if (profile && conversationKey) {
      try { window.localStorage.removeItem(conversationKey) } catch { /* ignore */ }
    }
    setClearArmed(false)
  }

  const prompts = useMemo(() => {
    const first = character.name.split(' ')[0]
    return [
      `Tell me about your day, ${first}.`,
      'What are you doing right now?',
      `What does ${periodProfiles[period].label.toLowerCase()} feel like for you?`,
      'Flirt with me a little.',
      'Ask me something real.',
    ]
  }, [character, period])

  return (
    <div className="relative overflow-hidden pb-20">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <img src={character.scene} alt="" className="h-full w-full object-cover opacity-10" />
        <div className="absolute inset-0" style={{ background: `linear-gradient(180deg, ${timeProfile.sky.from}aa, #08060d 52%, #08060d)` }} />
        <div className="absolute left-1/3 top-20 h-96 w-96 rounded-full opacity-20 blur-[140px]" style={{ background: timeProfile.sky.glow }} />
      </div>

      <div className="mx-auto max-w-7xl px-5 py-10 sm:px-8 sm:py-14">
        <div className="mb-7 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div>
            <div className="mb-3 flex flex-wrap items-center gap-2">
              <Link to="/after-hours" className="text-xs font-bold uppercase tracking-widest text-white/35 hover:text-neon">After Hours</Link>
              <span className="text-white/20">/</span>
              <span className="text-xs font-bold uppercase tracking-widest text-neon">Virtual Companion</span>
            </div>
            <h1 className="font-display text-4xl font-bold sm:text-6xl">Talk to <span className="gradient-text">{character.name.split(' ')[0]}</span></h1>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-white/50">
              A context-aware companion with personality settings, memory and consent-first moderation. Romantic, never explicit.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <span className={`flex items-center gap-2 rounded-full border px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider ${aiEndpoint ? 'border-violet/40 bg-violet/10 text-violet' : 'border-gold/25 bg-gold/10 text-gold'}`}>
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-current" />
              {aiEndpoint ? 'Optional AI relay connected' : 'Local story engine'}
            </span>
            <span
              className="flex items-center gap-2 rounded-full border border-white/12 bg-white/5 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-white/55"
              data-testid="companion-period"
              data-period={period}
            >
              <span className="h-1.5 w-1.5 rounded-full" style={{ background: timeProfile.sky.glow }} /> {timeProfile.label} · {timeProfile.environment[0]}
            </span>
            <Link to={`/characters/${character.id}`} className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-white/55 hover:text-white">
              <UserRound className="h-3.5 w-3.5" /> Full profile
            </Link>
          </div>
        </div>

        <div className="mb-5 flex gap-2 overflow-x-auto pb-2">
          {characters.map((item) => (
            <button
              key={item.id}
              onClick={() => selectCharacter(item.id)}
              className={`group flex shrink-0 items-center gap-2 rounded-full border py-1 pl-1 pr-3 text-left transition ${
                item.id === character.id ? 'border-neon/60 bg-neon/10 text-white' : 'border-white/10 bg-white/[0.02] text-white/50 hover:border-white/25 hover:text-white'
              }`}
            >
              <img src={item.image} alt="" className="h-8 w-8 rounded-full object-cover object-top" />
              <span className="text-xs font-bold">{item.name.split(' ')[0]}</span>
              <span className={`h-1.5 w-1.5 rounded-full ${item.gender === 'female' ? 'bg-neon' : 'bg-gold'}`} />
            </button>
          ))}
        </div>

        <div className="grid gap-5 lg:grid-cols-[360px_minmax(0,1fr)]">
          <div className="space-y-4">
            <div className="relative">
              <Suspense fallback={<div className="flex h-[430px] items-center justify-center rounded-[26px] border border-white/10 bg-[#08050d] text-sm text-white/40">Loading live 3D…</div>}>
                <CharacterStage
                  character={character}
                  outfit={outfit}
                  pose={pose}
                  reducedMotion={reduced}
                  period={period}
                  activity={periodActivitySentence(character, period)}
                  onInteract={() => setPose('wave')}
                  onOpenProfile={() => navigate(`/characters/${character.id}`)}
                  className="h-[430px]"
                />
              </Suspense>
              <div className="mt-2 flex flex-wrap items-center gap-2">
                <span className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 text-[9px] font-semibold uppercase tracking-wider text-white/40">
                  {timeAware ? `Time look: ${outfit.name}` : `Pinned: ${outfit.name}`}
                </span>
                <span className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 text-[9px] font-semibold uppercase tracking-wider text-white/40">
                  {timeProfile.expression.split(',')[0]}
                </span>
              </div>
            </div>

            <div className="glass rounded-[24px] p-5">
              <button onClick={() => setSettingsOpen((value) => !value)} className="flex w-full items-center justify-between">
                <span className="flex items-center gap-2 font-display text-sm font-bold"><SlidersHorizontal className="h-4 w-4 text-violet" /> Companion settings</span>
                <span className="text-[10px] font-bold uppercase tracking-widest text-white/30">{settingsOpen ? 'Hide' : 'Edit'}</span>
              </button>
              <AnimatePresence initial={false}>
                {settingsOpen && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                    <div className="space-y-4 pt-4">
                      {([
                        { key: 'warmth', label: 'Warmth' },
                        { key: 'playfulness', label: 'Playfulness' },
                        { key: 'boldness', label: 'Boldness' },
                      ] as const).map((slider) => (
                        <label key={slider.key} className="block">
                          <span className="mb-1.5 flex items-center justify-between text-[10px] font-bold uppercase tracking-widest text-white/40">
                            {slider.label} <span className="text-white/60">{settings[slider.key]}</span>
                          </span>
                          <input
                            type="range"
                            min={0}
                            max={100}
                            value={settings[slider.key]}
                            onChange={(event) => setSettings({ ...settings, [slider.key]: Number(event.target.value) })}
                            className="range-neon w-full"
                          />
                        </label>
                      ))}
                      <div>
                        <span className="mb-1.5 block text-[10px] font-bold uppercase tracking-widest text-white/40">Mode</span>
                        <div className="flex flex-wrap gap-1.5">
                          {(Object.keys(modeLabels) as CompanionMode[]).map((mode) => (
                            <button key={mode} onClick={() => setSettings({ ...settings, mode })} className={`chip !px-3 !py-1.5 !text-[10px] ${settings.mode === mode ? 'chip-active' : ''}`}>{modeLabels[mode]}</button>
                          ))}
                        </div>
                      </div>
                      <label className="flex items-start justify-between gap-3 border-t border-white/10 pt-3">
                        <span>
                          <span className="block text-xs font-semibold">Save memory on this device</span>
                          <span className="block text-[10px] text-white/35">Stores this chat under your local profile.</span>
                        </span>
                        <button
                          onClick={() => setSettings({ ...settings, memory: !settings.memory })}
                          className={`relative h-6 w-11 shrink-0 rounded-full transition ${settings.memory ? 'bg-neon' : 'bg-white/15'}`}
                          aria-pressed={settings.memory}
                          aria-label="Toggle companion memory"
                        >
                          <span className={`absolute top-1 h-4 w-4 rounded-full bg-white transition ${settings.memory ? 'left-6' : 'left-1'}`} />
                        </button>
                      </label>
                      <button onClick={clearConversation} className={`flex w-full items-center justify-center gap-2 rounded-xl border px-3 py-2 text-xs font-bold transition ${clearArmed ? 'border-red-400/40 bg-red-400/10 text-red-300' : 'border-white/10 bg-white/[0.03] text-white/45 hover:text-white'}`}>
                        <Trash2 className="h-3.5 w-3.5" /> {clearArmed ? 'Tap again to clear this chat' : 'Clear conversation'}
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/[0.025] p-4 text-[11px] leading-relaxed text-white/35">
              <ShieldCheck className="mr-1 inline h-3.5 w-3.5 text-gold" />
              Adults only. The engine refuses explicit or coercive content and redirects to consent-first romance.
              {aiEndpoint ? ' Messages are sent to your configured AI relay when it is enabled.' : ' No message leaves this browser.'}
            </div>
          </div>

          <section className="flex min-h-[620px] flex-col overflow-hidden rounded-[28px] border border-white/10 bg-[#0c0713]/95 shadow-soft">
            <div className="flex items-center gap-3 border-b border-white/10 p-4">
              <img src={character.image} alt={character.name} className="h-11 w-11 rounded-xl object-cover object-top" />
              <div className="min-w-0 flex-1">
                <p className="truncate font-display font-bold">{character.name}, {character.age}</p>
                <p className="truncate text-[10px] text-white/40">{typing ? 'typing…' : `${character.personality} · ${profile ? `memory with ${profile.persona.displayName}` : 'guest chat'}`}</p>
              </div>
              <span className="hidden rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[9px] font-bold uppercase tracking-wider text-white/35 sm:block">
                {settings.mode === 'deep' ? 'Deep' : settings.mode === 'flirty' ? 'Flirty' : 'Romantic'}
              </span>
            </div>

            <div ref={scrollRef} className="flex-1 space-y-4 overflow-y-auto p-4 sm:p-6">
              {messages.map((message) => {
                const isUser = message.role === 'user'
                return (
                  <div key={message.id} className={`flex gap-3 ${isUser ? 'flex-row-reverse' : ''}`}>
                    {!isUser && <img src={character.image} alt="" className="mt-1 h-8 w-8 shrink-0 rounded-full object-cover object-top ring-1 ring-white/10" />}
                    <div className={`max-w-[85%] rounded-2xl border px-4 py-3 text-sm leading-relaxed sm:max-w-[75%] ${
                      isUser ? 'border-neon/25 bg-neon/12 text-white/85' : 'border-white/10 bg-white/[0.035] text-white/75'
                    }`}>
                      {message.text}
                      {message.source === 'ai' && <span className="mt-1.5 block text-[8px] font-bold uppercase tracking-widest text-violet/70">AI relay</span>}
                    </div>
                  </div>
                )
              })}
              {typing && (
                <div className="flex gap-3">
                  <img src={character.image} alt="" className="mt-1 h-8 w-8 shrink-0 rounded-full object-cover object-top ring-1 ring-white/10" />
                  <div className="flex items-center gap-1 rounded-2xl border border-white/10 bg-white/[0.035] px-4 py-4">
                    {[0, 1, 2].map((dot) => <span key={dot} className="h-1.5 w-1.5 animate-bounce rounded-full bg-white/45" style={{ animationDelay: `${dot * 0.12}s` }} />)}
                  </div>
                </div>
              )}
            </div>

            {messages.length <= 1 && (
              <div className="flex gap-2 overflow-x-auto border-t border-white/5 px-4 py-3">
                {prompts.map((prompt) => (
                  <button key={prompt} onClick={() => send(prompt)} disabled={typing} className="shrink-0 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-[11px] text-white/50 hover:border-neon/40 hover:text-white">{prompt}</button>
                ))}
              </div>
            )}

            <form
              onSubmit={(event) => { event.preventDefault(); void send() }}
              className="flex items-end gap-2 border-t border-white/10 p-3"
            >
              <div className="relative flex-1">
                <MessageCircle className="absolute left-3.5 top-3.5 h-4 w-4 text-white/25" />
                <input
                  value={input}
                  onChange={(event) => setInput(event.target.value)}
                  maxLength={500}
                  placeholder={`Message ${character.name.split(' ')[0]}…`}
                  className="input-field !py-3 !pl-10 text-sm"
                  aria-label={`Message ${character.name}`}
                />
              </div>
              <button type="submit" disabled={!input.trim() || typing} className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-neon to-violet text-white shadow-glow disabled:opacity-40" aria-label="Send message">
                <Send className="h-4 w-4" />
              </button>
            </form>

            {!profile && (
              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 bg-gold/[0.04] px-4 py-3">
                <p className="flex items-center gap-2 text-[10px] text-white/45"><LockKeyhole className="h-3.5 w-3.5 text-gold" /> Guest chats clear when you leave.</p>
                <button onClick={openProfileDialog} className="text-[10px] font-bold text-gold hover:underline">Create profile to keep memory <ArrowRight className="inline h-3 w-3" /></button>
              </div>
            )}
          </section>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          {[
            { icon: Brain, title: 'Memory aware', body: 'References your persona and recent conversation, not random replies.' },
            { icon: Heart, title: 'Personality sliders', body: 'Warmth, playfulness and boldness visibly change the tone.' },
            { icon: WandSparkles, title: 'Consistent character', body: 'Each companion uses their own bio, likes, boundaries and voice.' },
          ].map((item) => (
            <div key={item.title} className="neu rounded-2xl p-5">
              <item.icon className="mb-3 h-5 w-5 text-violet" />
              <p className="font-display font-bold">{item.title}</p>
              <p className="mt-1 text-xs leading-relaxed text-white/45">{item.body}</p>
            </div>
          ))}
        </div>

        <div className="mt-6 flex items-center justify-center gap-2 text-[10px] text-white/25">
          <RotateCcw className="h-3 w-3" /> You can clear memory or switch companions at any time.
          <Check className="h-3 w-3 text-gold" /> 21+
          <Sparkles className="h-3 w-3 text-neon" /> Non-explicit
        </div>
      </div>
    </div>
  )
}
