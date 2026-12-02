import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight, Bookmark, Check, Clock, Download, Heart, LogOut, MessageCircle,
  Monitor, ShieldCheck, Trash2, Trophy, UserRound, Users, WandSparkles,
} from 'lucide-react'
import { achievements } from '../data/achievements'
import { characters } from '../data/characters'
import { storyById } from '../data/stories'
import { useProfile, type StorySave } from '../context/ProfileContext'
import CharacterCard from '../components/CharacterCard'

function storyPath(save: StorySave) {
  if (save.gameId === 'dating-simulator') return `/after-hours/dating-simulator?route=${save.characterId}`
  if (save.gameId === 'fantasy-romance') return `/after-hours/fantasy-romance?route=${save.characterId}`
  if (save.gameId === 'midnight-stories') return `/after-hours/midnight-stories?story=${save.storyId}`
  return '/after-hours/secret-desires'
}

export default function Library() {
  const {
    profile, openProfileDialog, logout, clearStory, updatePersona, updatePrivacy,
    clearHistory, deleteProfile, exportProfile,
  } = useProfile()
  const [persona, setPersona] = useState(profile?.persona)
  const [deleteArmed, setDeleteArmed] = useState(false)
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    setPersona(profile?.persona)
  }, [profile?.persona])

  if (!profile) {
    return (
      <div className="mx-auto max-w-5xl px-5 py-16 sm:px-8 sm:py-24">
        <div className="relative overflow-hidden rounded-[32px] border border-white/10 bg-gradient-to-br from-[#240b1e] via-[#120916] to-[#0a0610] p-8 text-center sm:p-14">
          <div className="pointer-events-none absolute left-1/2 top-0 h-80 w-80 -translate-x-1/2 rounded-full bg-neon/20 blur-[110px]" />
          <div className="relative">
            <span className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-neon to-violet shadow-glow"><Bookmark className="h-6 w-6" /></span>
            <p className="eyebrow mb-3">Personal library</p>
            <h1 className="font-display text-4xl font-bold sm:text-6xl">Your nights, <span className="gradient-text">remembered.</span></h1>
            <p className="mx-auto mt-5 max-w-xl text-white/60">Create a local profile to save story progress, collect endings, favourite characters and unlock fashion collections. Nothing leaves this browser.</p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <button onClick={openProfileDialog} className="btn-primary">Create a local profile <ArrowRight className="h-4 w-4" /></button>
              <Link to="/after-hours" className="btn-ghost">Browse After Hours</Link>
            </div>
            <div className="mx-auto mt-10 grid max-w-3xl gap-3 text-left sm:grid-cols-3">
              {[
                { icon: Bookmark, title: 'Save progress', body: 'Continue any route exactly where you left it.' },
                { icon: Heart, title: 'Collect', body: 'Favourites, endings and character discoveries.' },
                { icon: WandSparkles, title: 'Unlock', body: 'Five outfits per character and ten achievements.' },
              ].map((item) => (
                <div key={item.title} className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                  <item.icon className="mb-3 h-5 w-5 text-neon" />
                  <p className="font-display font-bold">{item.title}</p>
                  <p className="mt-1 text-xs leading-relaxed text-white/45">{item.body}</p>
                </div>
              ))}
            </div>
            <p className="mt-8 flex items-center justify-center gap-2 text-[11px] text-white/35"><ShieldCheck className="h-3.5 w-3.5 text-gold" /> Local profiles are stored in localStorage and are not secure cloud accounts.</p>
          </div>
        </div>
      </div>
    )
  }

  const saves = Object.values(profile.saves).sort((a, b) => b.updatedAt - a.updatedAt)
  const favorites = characters.filter((character) => profile.favorites.includes(character.id))
  const discovered = characters.filter((character) => profile.discovered.includes(character.id))
  const unlocked = achievements.filter((achievement) => profile.achievements.includes(achievement.id))
  const totalEndings = profile.endings.length
  const unlockedOutfits = Array.from(new Set(Object.values(profile.outfits))).filter((id) => id !== 'signature').length

  const savePersona = () => {
    if (!persona) return
    updatePersona(persona)
    setSaved(true)
    window.setTimeout(() => setSaved(false), 1800)
  }

  const download = () => {
    const data = exportProfile()
    if (!data) return
    const blob = new Blob([data], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const anchor = document.createElement('a')
    anchor.href = url
    anchor.download = `afterdark-${profile.name.toLowerCase().replace(/\s+/g, '-')}.json`
    anchor.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16">
      <div className="mb-9 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
        <div>
          <p className="eyebrow mb-3">Personal library · local profile</p>
          <h1 className="font-display text-5xl font-bold sm:text-7xl">Good evening, <span className="gradient-text">{profile.persona.displayName}</span></h1>
          <p className="mt-3 max-w-xl text-white/55">Everything you have played, chosen, unlocked and saved. Stored on this device only.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button onClick={logout} className="btn-ghost text-sm"><LogOut className="h-4 w-4" /> Sign out</button>
          <Link to="/after-hours" className="btn-primary text-sm">Find a story <ArrowRight className="h-4 w-4" /></Link>
        </div>
      </div>

      <div className="mb-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { icon: Bookmark, label: 'Saved routes', value: saves.length, note: `${saves.filter((save) => save.completedAt).length} completed` },
          { icon: WandSparkles, label: 'Endings found', value: totalEndings, note: 'Across all games' },
          { icon: Trophy, label: 'Achievements', value: `${unlocked.length}/${achievements.length}`, note: 'Unlock by playing' },
          { icon: Heart, label: 'Favourites', value: favorites.length, note: `${discovered.length}/12 discovered` },
        ].map((stat) => (
          <div key={stat.label} className="glass rounded-2xl p-5">
            <stat.icon className="mb-3 h-5 w-5 text-neon" />
            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-white/35">{stat.label}</p>
            <p className="mt-1 font-display text-3xl font-bold text-white">{stat.value}</p>
            <p className="mt-1 text-[11px] text-white/40">{stat.note}</p>
          </div>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1.3fr)_minmax(320px,0.7fr)]">
        <div className="space-y-6">
          <section className="glass rounded-[26px] p-6">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="flex items-center gap-2 font-display text-xl font-bold"><Bookmark className="h-5 w-5 text-gold" /> Saved story progress</h2>
              <span className="text-[10px] font-bold uppercase tracking-widest text-white/30">{profile.privacy.saveProgress ? 'Auto-saved' : 'Saving off'}</span>
            </div>
            {saves.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-white/15 py-12 text-center">
                <Bookmark className="mx-auto mb-3 h-7 w-7 text-white/20" />
                <p className="font-display font-bold">No routes yet.</p>
                <p className="mt-1 text-sm text-white/45">Your first choice is waiting in After Hours.</p>
                <Link to="/after-hours" className="btn-ghost mt-5 text-sm">Choose a story</Link>
              </div>
            ) : (
              <div className="space-y-3">
                {saves.map((save) => {
                  const story = storyById(save.storyId)
                  return (
                    <div key={save.storyId} className="flex flex-col gap-3 rounded-2xl border border-white/10 bg-white/[0.025] p-3 sm:flex-row sm:items-center">
                      <img src={story?.cover ?? '/scenes/velvet-bar.jpg'} alt="" className="h-20 w-full rounded-xl object-cover sm:w-28" />
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <p className="font-display font-bold">{save.storyTitle}</p>
                          {save.completedAt ? (
                            <span className="rounded-full border border-gold/30 bg-gold/10 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-gold"><Check className="mr-1 inline h-2.5 w-2.5" />Complete</span>
                          ) : (
                            <span className="rounded-full border border-neon/30 bg-neon/10 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-neon">In progress</span>
                          )}
                        </div>
                        <p className="mt-1 text-xs text-white/40">{save.endingTitle ? `Ending: ${save.endingTitle}` : `${save.history.length} choices made`} · {new Date(save.updatedAt).toLocaleDateString()}</p>
                      </div>
                      <div className="flex shrink-0 items-center gap-2">
                        <Link to={storyPath(save)} className="btn-ghost !px-4 !py-2 text-xs">{save.completedAt ? 'Replay' : 'Continue'} <ArrowRight className="h-3.5 w-3.5" /></Link>
                        <button onClick={() => clearStory(save.storyId)} className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-white/35 hover:border-red-400/40 hover:text-red-300" aria-label={`Remove ${save.storyTitle} save`}><Trash2 className="h-3.5 w-3.5" /></button>
                      </div>
                    </div>
                  )
                })}
              </div>
            )}
          </section>

          <section className="glass rounded-[26px] p-6">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="flex items-center gap-2 font-display text-xl font-bold"><Clock className="h-5 w-5 text-violet" /> Recently played</h2>
              {profile.recent.length > 0 && <button onClick={clearHistory} className="text-[10px] font-bold uppercase tracking-widest text-white/30 hover:text-neon">Clear</button>}
            </div>
            {profile.recent.length === 0 ? (
              <p className="text-sm text-white/40">Nothing here yet. Your played experiences will appear automatically.</p>
            ) : (
              <div className="space-y-2">
                {profile.recent.slice(0, 6).map((item) => (
                  <Link key={item.id} to={item.path} className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.02] p-2.5 hover:border-neon/30">
                    <img src={item.image} alt="" className="h-12 w-16 rounded-lg object-cover" />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-semibold">{item.title}</p>
                      <p className="truncate text-[10px] text-white/35">{item.subtitle}</p>
                    </div>
                    <ArrowRight className="h-4 w-4 shrink-0 text-white/25" />
                  </Link>
                ))}
              </div>
            )}
          </section>

          <section className="glass rounded-[26px] p-6">
            <h2 className="mb-5 flex items-center gap-2 font-display text-xl font-bold"><Trophy className="h-5 w-5 text-gold" /> Achievements</h2>
            <div className="grid gap-2 sm:grid-cols-2">
              {achievements.map((achievement) => {
                const isUnlocked = profile.achievements.includes(achievement.id)
                return (
                  <div key={achievement.id} className={`flex items-start gap-3 rounded-xl border p-3 ${isUnlocked ? 'border-gold/25 bg-gold/[0.06]' : 'border-white/[0.07] bg-white/[0.015] opacity-55'}`}>
                    <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg font-display text-xs font-bold ${isUnlocked ? 'bg-gold/20 text-gold' : 'bg-white/5 text-white/30'}`}>{achievement.mark}</span>
                    <div>
                      <p className="text-sm font-bold text-white/85">{achievement.title}</p>
                      <p className="text-[10px] leading-relaxed text-white/40">{achievement.description}</p>
                    </div>
                  </div>
                )
              })}
            </div>
          </section>
        </div>

        <div className="space-y-6">
          <section className="glass rounded-[26px] p-6">
            <h2 className="mb-4 flex items-center gap-2 font-display text-lg font-bold"><UserRound className="h-5 w-5 text-neon" /> Your persona</h2>
            {persona && (
              <div className="space-y-3">
                <label className="block">
                  <span className="mb-1 block text-[9px] font-bold uppercase tracking-widest text-white/35">Display name</span>
                  <input className="input-field text-sm" value={persona.displayName} maxLength={30} onChange={(event) => setPersona({ ...persona, displayName: event.target.value })} />
                </label>
                <label className="block">
                  <span className="mb-1 block text-[9px] font-bold uppercase tracking-widest text-white/35">Pronouns</span>
                  <select className="input-field text-sm" value={persona.pronouns} onChange={(event) => setPersona({ ...persona, pronouns: event.target.value })}>
                    <option>they/them</option>
                    <option>she/her</option>
                    <option>he/him</option>
                    <option>ask me</option>
                  </select>
                </label>
                <div>
                  <span className="mb-1 block text-[9px] font-bold uppercase tracking-widest text-white/35">Vibe</span>
                  <div className="flex flex-wrap gap-1.5">
                    {(['romantic', 'playful', 'bold', 'mysterious'] as const).map((vibe) => (
                      <button key={vibe} onClick={() => setPersona({ ...persona, vibe })} className={`chip !px-3 !py-1.5 !text-[10px] capitalize ${persona.vibe === vibe ? 'chip-active' : ''}`}>{vibe}</button>
                    ))}
                  </div>
                </div>
                <div>
                  <span className="mb-1 block text-[9px] font-bold uppercase tracking-widest text-white/35">Intensity</span>
                  <div className="flex flex-wrap gap-1.5">
                    {(['soft', 'warm', 'bold'] as const).map((intensity) => (
                      <button key={intensity} onClick={() => setPersona({ ...persona, intensity })} className={`chip !px-3 !py-1.5 !text-[10px] capitalize ${persona.intensity === intensity ? 'chip-active' : ''}`}>{intensity}</button>
                    ))}
                  </div>
                </div>
                <button onClick={savePersona} className="btn-primary w-full text-sm">{saved ? <><Check className="h-4 w-4" /> Saved</> : 'Save persona'}</button>
              </div>
            )}
          </section>

          <section className="glass rounded-[26px] p-6">
            <h2 className="mb-4 flex items-center gap-2 font-display text-lg font-bold"><Users className="h-5 w-5 text-violet" /> Character collection</h2>
            <div className="grid grid-cols-3 gap-2">
              {characters.map((character) => {
                const isDiscovered = profile.discovered.includes(character.id)
                return (
                  <Link key={character.id} to={`/characters/${character.id}`} className="group relative overflow-hidden rounded-xl border border-white/10">
                    <img src={character.image} alt={character.name} className={`h-24 w-full object-cover object-top transition ${isDiscovered ? '' : 'opacity-30 grayscale'}`} />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                    <p className="absolute bottom-1.5 left-2 right-2 truncate text-[9px] font-bold">{isDiscovered ? character.name.split(' ')[0] : 'Undiscovered'}</p>
                    {profile.favorites.includes(character.id) && <Heart className="absolute right-1.5 top-1.5 h-3 w-3 fill-neon text-neon" />}
                  </Link>
                )
              })}
            </div>
            <p className="mt-3 text-[10px] text-white/30">{discovered.length} of 12 discovered · {unlockedOutfits} premium looks worn</p>
          </section>

          <section className="glass rounded-[26px] p-6">
            <h2 className="mb-4 flex items-center gap-2 font-display text-lg font-bold"><Heart className="h-5 w-5 text-neon" /> Favourites</h2>
            {favorites.length === 0 ? (
              <p className="text-sm text-white/40">No favourites yet. Tap the heart on any character.</p>
            ) : (
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
                {favorites.map((character) => <CharacterCard key={character.id} character={character} compact />)}
              </div>
            )}
          </section>

          <section className="glass rounded-[26px] p-6">
            <h2 className="mb-4 flex items-center gap-2 font-display text-lg font-bold"><Monitor className="h-5 w-5 text-gold" /> Privacy & data</h2>
            <div className="space-y-3">
              <label className="flex items-start justify-between gap-4">
                <span>
                  <span className="block text-sm font-semibold">Save story progress</span>
                  <span className="block text-[10px] text-white/35">Off means routes play without writing saves.</span>
                </span>
                <button onClick={() => updatePrivacy({ saveProgress: !profile.privacy.saveProgress })} className={`relative h-6 w-11 shrink-0 rounded-full transition ${profile.privacy.saveProgress ? 'bg-neon' : 'bg-white/15'}`} aria-pressed={profile.privacy.saveProgress} aria-label="Toggle story progress saving"><span className={`absolute top-1 h-4 w-4 rounded-full bg-white transition ${profile.privacy.saveProgress ? 'left-6' : 'left-1'}`} /></button>
              </label>
              <label className="flex items-start justify-between gap-4">
                <span>
                  <span className="block text-sm font-semibold">Recently played history</span>
                  <span className="block text-[10px] text-white/35">Turn off to stop recording new entries.</span>
                </span>
                <button onClick={() => updatePrivacy({ saveHistory: !profile.privacy.saveHistory })} className={`relative h-6 w-11 shrink-0 rounded-full transition ${profile.privacy.saveHistory ? 'bg-neon' : 'bg-white/15'}`} aria-pressed={profile.privacy.saveHistory} aria-label="Toggle recent history"><span className={`absolute top-1 h-4 w-4 rounded-full bg-white transition ${profile.privacy.saveHistory ? 'left-6' : 'left-1'}`} /></button>
              </label>
              <div className="border-t border-white/10 pt-3">
                <button onClick={download} className="flex w-full items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2.5 text-sm text-white/60 hover:text-white"><Download className="h-4 w-4" /> Export my data</button>
                <button onClick={clearHistory} className="mt-2 flex w-full items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2.5 text-sm text-white/60 hover:text-white"><Clock className="h-4 w-4" /> Clear recent history</button>
                <button onClick={() => { if (deleteArmed) deleteProfile(); else { setDeleteArmed(true); window.setTimeout(() => setDeleteArmed(false), 3500) } }} className={`mt-2 flex w-full items-center gap-2 rounded-xl border px-3 py-2.5 text-sm ${deleteArmed ? 'border-red-400/50 bg-red-400/10 text-red-300' : 'border-white/10 bg-white/[0.03] text-white/45 hover:text-red-300'}`}><Trash2 className="h-4 w-4" /> {deleteArmed ? 'Tap again to delete everything' : 'Delete profile & saves'}</button>
              </div>
              <p className="flex items-start gap-2 text-[10px] leading-relaxed text-white/30"><ShieldCheck className="mt-0.5 h-3 w-3 shrink-0 text-gold" /> Your PIN is hashed locally with SHA-256. This is not server-side security. Do not reuse an important password.</p>
              <p className="flex items-start gap-2 text-[10px] leading-relaxed text-white/30"><MessageCircle className="mt-0.5 h-3 w-3 shrink-0 text-violet" /> {profile.stats.messages} companion messages · {profile.stats.choices} story choices made.</p>
            </div>
          </section>
        </div>
      </div>

      <div className="mt-8 rounded-2xl border border-white/10 bg-white/[0.02] p-4 text-center text-[11px] text-white/30">
        All characters are fictional adults aged 21+. Romantic content is consensual and non-explicit. <Link to="/responsible-play" className="text-neon hover:underline">Read the safety notes</Link>.
      </div>
    </div>
  )
}
