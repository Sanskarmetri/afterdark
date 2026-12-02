import type { Character } from '../data/characters'
import { periodActivity, periodProfiles, type TimePeriod } from '../data/dayCycle'

export type CompanionMode = 'romantic' | 'flirty' | 'deep'

export type CompanionSettings = {
  warmth: number
  playfulness: number
  boldness: number
  mode: CompanionMode
}

export type CompanionMessage = {
  id: string
  role: 'user' | 'companion'
  text: string
  at: number
  source?: 'local' | 'ai'
}

export const defaultCompanionSettings: CompanionSettings = {
  warmth: 62,
  playfulness: 64,
  boldness: 46,
  mode: 'romantic',
}

export const modeLabels: Record<CompanionMode, string> = {
  romantic: 'Romantic',
  flirty: 'Playful heat',
  deep: 'Late-night deep',
}

const explicitPattern = /\b(nude|naked|porn|explicit|sext|sexual|orgasm|genital|erotic|fuck|blowjob|handjob|threesome)\b/i
const minorPattern = /\b(underage|minor|child|kids?|schoolgirl|schoolboy|teen|preteen|young girl|young boy)\b/i
const coercionPattern = /\b(force|coerce|blackmail|pressure|won't take no|ignore consent)\b/i
const crisisPattern = /\b(kill myself|suicide|self[- ]?harm|want to die|end my life)\b/i

function pick<T>(items: T[], seed: number) {
  return items[Math.abs(seed) % items.length]
}

function seedFor(character: Character, text: string, count: number) {
  return text.length * 7 + count * 13 + character.id.length * 5 + character.name.charCodeAt(0)
}

export function openingMessage(
  character: Character,
  personaName: string,
  settings: CompanionSettings,
  period: TimePeriod = 'night',
) {
  const warm = settings.warmth > 65
  const playful = settings.playfulness > 65
  const profile = periodProfiles[period]
  const activity = periodActivity(character, period)
  const timeLines: Record<TimePeriod, string[]> = {
    morning: [
      `${personaName}. Morning suits you. The world has not finished waking up and neither have I — in the best way.`,
      `Up early, ${personaName}? I like that about you. The day feels different before anyone else ruins it.`,
      `${profile.greeting}, ${personaName}. Right now I am ${activity}. Join me.`,
    ],
    afternoon: [
      `${personaName}. You found me in the bright part of the day. Bold choice.`,
      `${profile.greeting}, ${personaName}. I am ${activity} and somehow still had time to notice you.`,
      `Hot sun, slow conversation. That is the offer, ${personaName}.`,
    ],
    evening: [
      `${personaName}. You came back. I was starting to think I imagined you.`,
      `I saved you the good seat, ${personaName}. The one with the light and the terrible view of my ego.`,
      `${profile.greeting}, ${personaName}. Right now I am ${activity}.`,
    ],
    night: [
      `${personaName}. You came back. I was starting to think I imagined you.`,
      `I saved you the good seat, ${personaName}. The one with the light and the terrible view of my ego.`,
      `You are just in time. I was about to do something I would have to explain tomorrow.`,
      `Come in, ${personaName}. I have been arguing with the quiet all evening.`,
    ],
  }
  const warmLines = [
    `There you are. I kept the light on, ${personaName}.`,
    `I was hoping it was you. I like the way the room changes when you arrive.`,
  ]
  const playfulLines = [
    `Look who remembered I exist. I am choosing to be gracious about it.`,
    `You are late. I have prepared a very dramatic speech and now I have forgotten it.`,
  ]
  const pool = [...timeLines[period], ...(warm ? warmLines : []), ...(playful ? playfulLines : [])]
  return pick(pool, seedFor(character, personaName, 3 + period.length))
}

export function localReply(
  character: Character,
  settings: CompanionSettings,
  messages: CompanionMessage[],
  userText: string,
  personaName: string,
  period: TimePeriod = 'night',
): string {
  const text = userText.trim()
  const lower = text.toLowerCase()
  const tick = messages.length
  const seed = seedFor(character, text, tick)
  const warm = settings.warmth >= 60
  const playful = settings.playfulness >= 60
  const bold = settings.boldness >= 60
  const mode = settings.mode
  const like = character.likes[tick % character.likes.length]
  const trait = character.traits[tick % character.traits.length]

  if (minorPattern.test(lower)) {
    return `I am an adult character, ${personaName}, and this is an adults-only space. That topic is off the table. Ask me something else and I will meet you there.`
  }
  if (explicitPattern.test(lower)) {
    return `I keep this suggestive, not explicit. The tension is the point. Tell me what you are actually feeling and I will stay with that.`
  }
  if (coercionPattern.test(lower)) {
    return `No. Pressure is not chemistry. I only want what is freely chosen, every time. If that is not the game you are here for, we should stop.`
  }
  if (crisisPattern.test(lower)) {
    return `I am a fictional character, not a crisis service. Please reach out to someone real who can help — local emergency services or a crisis line. I will still be here when you are safe.`
  }

  if (/(what are you doing|where are you|right now|what are you up to|this morning|this afternoon|tonight)/i.test(lower)) {
    const activity = periodActivity(character, period)
    const environment = periodProfiles[period].environment[0].toLowerCase()
    return pick([
      `Right now I am ${activity}. ${environment} — and now you are here, which is better.`,
      `${periodProfiles[period].tagline} I am ${activity}. Stay a while.`,
      `You caught me. ${activity.charAt(0).toUpperCase()}${activity.slice(1)}. I was not expecting company, but I am not complaining.`,
    ], seed)
  }

  if (/^(hi|hey|hello|good evening|good morning|good afternoon|evening|morning)\b/i.test(lower)) {
    const greetings: Record<TimePeriod, string[]> = {
      morning: [
        `${personaName}. ${periodProfiles.morning.greeting}. You are up early. I like that about you.`,
        `Hello, you. The mist has not even lifted and you are already here. I am making no promises about being awake.`,
      ],
      afternoon: [
        `${personaName}. ${periodProfiles.afternoon.greeting}. Bright light, bad decisions, good company.`,
        `Hello, you. I am ${periodActivity(character, period)} and you just made the day more interesting.`,
      ],
      evening: [
        `${personaName}. Golden hour and you arrive. Coincidence, surely.`,
        `Hello, you. The city is turning on its lights and so am I.`,
      ],
      night: [
        `${personaName}. I was wondering what kind of night this was going to be. You have improved my odds.`,
        `Hello, you. I have a rule about being predictable. You are making it difficult.`,
        `You say hello like you already know something I do not. I like that.`,
      ],
    }
    return pick(greetings[period], seed)
  }

  if (/(how are you|how's your day|how was your day|you okay|you good)/i.test(lower)) {
    return pick([
      `Better now that someone asked. My day was long, elegant and approximately twelve percent sincere.`,
      `I am well. A little restless. The kind of restless that usually wants company.`,
      `Honestly? I have been thinking too much and enjoying it too little. You are a welcome interruption.`,
    ], seed)
  }

  if (/(beautiful|handsome|gorgeous|hot|attractive|pretty|stunning|sexy)/i.test(lower)) {
    return pick([
      `Careful, ${personaName}. Compliments go straight to my head and I have very little restraint about using them.`,
      bold
        ? `You say that like it is a secret. Say it again and I will have to decide what to do with the compliment.`
        : `That is kind. I am choosing to believe you rather than argue, which is personal growth.`,
      `Flattery will get you everywhere except the answers I am not ready to give. Keep going.`,
    ], seed)
  }

  if (/(kiss|flirt|date|tonight|come over|stay|touch|close|chemistry)/i.test(lower)) {
    return pick([
      `There it is. I was wondering when you would stop circling the idea.`,
      mode === 'flirty'
        ? `You are dangerous to my self-control. I approve.`
        : `I like the idea of tonight being slower than it needs to be. Tell me what you want — plainly.`,
      `I do not rush the good parts. But I am very interested in where this is going.`,
      bold
        ? `Ask me properly. I respond well to intention.`
        : `I would rather earn that than be asked for it. Keep talking.`,
    ], seed)
  }

  if (/(love|feelings|relationship|romance|heart|falling)/i.test(lower)) {
    return pick([
      `Love is a strong word. I am more interested in the smaller evidence: who stays, who listens, who notices.`,
      `I am not afraid of feelings. I am afraid of people who use them carelessly.`,
      `If you mean it, say it without hiding behind the joke. I will do the same.`,
      warm ? `I feel things deeply. I just prefer to show it in ways that cannot be screenshotted.` : `Feelings are not a performance. That is why I take them slowly.`,
    ], seed)
  }

  if (/(food|cook|dinner|eat|drink|wine|coffee)/i.test(lower)) {
    return pick([
      `Now you have my attention. ${like} is a personality trait, not a preference.`,
      `I would cook something that takes too long and pretend that was the plan all along.`,
      `A drink, a proper conversation and nowhere else to be. That is the whole fantasy.`,
    ], seed)
  }

  if (/(music|song|dance|guitar|piano|album)/i.test(lower)) {
    return pick([
      `Music is how I say the things I do not have a face for. Put something on and stay a while.`,
      `I have a playlist for exactly this mood. It is mostly questionable decisions and one very sad saxophone.`,
      `Dance with me badly. I promise to be unserious about it.`,
    ], seed)
  }

  if (/(art|paint|gallery|design|sketch|beauty)/i.test(lower)) {
    return pick([
      `I notice the small things first — a turned canvas, a ring someone never takes off. Meaning hides in the details.`,
      `Art is proof that someone wanted to leave a feeling behind. I am a little obsessed with that.`,
      `Beauty is easy to look at. What I want is something that makes me look twice.`,
    ], seed)
  }

  if (/(book|read|story|write|poem|library)/i.test(lower)) {
    return pick([
      `I dog-ear the pages. I know that is wrong. I am not going to stop.`,
      `There is a particular kind of intimacy in knowing someone's favourite sentence.`,
      `Tell me a story that is mostly true. Those are the ones worth keeping.`,
    ], seed)
  }

  if (/(travel|ocean|mountain|forest|adventure|swim|city|trip)/i.test(lower)) {
    return pick([
      `Say the word and I will be packed before you finish the sentence.`,
      `I like the version of myself that exists somewhere new. Fewer habits, better posture.`,
      `The water, the mountains, a road with no good reason. I am not picky when it comes to leaving.`,
    ], seed)
  }

  if (/(work|job|stress|tired|busy|deadline)/i.test(lower)) {
    return pick([
      `Put the work down for ten minutes. It will survive without your entire soul.`,
      `You sound tired. I am not going to fix it. I am going to sit here until you can breathe.`,
      `Ambition is attractive. Exhaustion wearing ambition as a costume is less so. Come be off-duty.`,
    ], seed)
  }

  if (/(sad|lonely|anxious|scared|upset|rough|bad day)/i.test(lower)) {
    return pick([
      `You do not have to perform being fine with me. Stay a minute.`,
      `I am not going to rush you past it. Tell me what happened, or tell me nothing.`,
      `Loneliness is a very convincing liar. Good thing I am also very convincing company.`,
    ], seed)
  }

  if (/(joke|funny|laugh|make me laugh)/i.test(lower)) {
    return pick([
      `I would tell you a joke, but I am far funnier in person and I would like to keep the advantage.`,
      `My love language is pretending I do not care and then remembering every detail you mention.`,
      `I once described a wine as having “a cathedral finish with a parking problem.” A professional wrote it down. I have been insufferable since.`,
    ], seed)
  }

  if (/(who are you|tell me about yourself|about you|your story)/i.test(lower)) {
    return `${character.name}, ${character.age}. ${character.role.split(' · ')[0]}. I am ${character.personality.toLowerCase()}, and I would like to think I am more than my first impression. ${character.quote.replace(/[“”]/g, '')}`
  }

  if (/(what do you like|hobby|favourite|favorite|free time)/i.test(lower)) {
    return pick([
      `${like} — obviously. Also ${character.likes[1]?.toLowerCase() ?? 'good conversation'}. I like people who are specific about what they want.`,
      `I am drawn to ${trait.toLowerCase()} people. Make of that what you will.`,
      `Good coffee, low light, and a conversation that does not go where I expected.`,
    ], seed)
  }

  if (/(remember|memory|last time|earlier)/i.test(lower)) {
    const prior = messages.filter((message) => message.role === 'user').slice(-3, -1).map((message) => message.text)
    if (prior.length > 0) {
      const memory = prior[prior.length - 1]
      return `I remember. You said “${memory.slice(0, 80)}${memory.length > 80 ? '…' : ''}” and I have been turning it over since. I do not forget the things that matter.`
    }
    return `I am paying attention. That is the whole trick. Most people are waiting for their turn to speak; I am listening for the part you did not mean to reveal.`
  }

  if (/(consent|boundary|boundaries|comfortable|okay with)/i.test(lower)) {
    return `Then we check in. I want a clear yes, not a maybe dressed up as momentum. Tell me your line and I will respect it the first time.`
  }

  if (/(outfit|dress|suit|wear|fashion|style)/i.test(lower)) {
    const look = periodProfiles[period][character.gender === 'female' ? 'women' : 'men']
    return pick([
      `${periodProfiles[period].label} dressing: ${look.name}. ${look.detail}`,
      `You want the fashion show? Open my profile and choose a look. Mine changes with the clock — signature always does.`,
      `Clothes are just another way of telling the truth. Right now that truth is ${look.name.toLowerCase()}.`,
    ], seed)
  }

  if (/(goodnight|bye|see you|good night|leaving)/i.test(lower)) {
    return pick([
      `Goodnight, ${personaName}. Leave the light on. I will know.`,
      `Go. But come back and tell me what you dreamed about.`,
      `I am bad at goodbyes. So I will just say: tomorrow is not soon enough.`,
    ], seed)
  }

  if (/(surprise me|your choice|you decide)/i.test(lower)) {
    return `Fine. I choose honesty: I have been enjoying this more than I planned to. Your turn to be brave.`
  }

  const warmFallback = [
    `Tell me more. Not the summary — the part you almost did not say.`,
    `I like the way you think. It is a little dangerous to my plans for a quiet evening.`,
    `There is a conversation underneath that one. I can hear it.`,
    `${personaName}, you are very good at keeping me curious. It is becoming a problem.`,
  ]
  const playfulFallback = [
    `Bold of you to say that and then leave me to interpret it. Go on.`,
    `I am listening. I am also deciding what to do about the way you said that.`,
    `You are going to have to be more specific. I am charming, not psychic.`,
  ]
  const timeFallback = [
    `${periodProfiles[period].tagline} Tell me something that belongs to this hour.`,
    `The ${periodProfiles[period].label.toLowerCase()} is doing something to my honesty. Ask me again.`,
  ]
  return pick([...warmFallback, ...(playful ? playfulFallback : []), ...timeFallback], seed)
}

export const aiEndpoint = (import.meta.env.VITE_AI_ENDPOINT as string | undefined)?.trim() || ''

export async function requestAiReply(
  character: Character,
  settings: CompanionSettings,
  messages: CompanionMessage[],
  userText: string,
  personaName: string,
  period: TimePeriod = 'night',
): Promise<string | null> {
  if (!aiEndpoint) return null
  const controller = new AbortController()
  const timer = window.setTimeout(() => controller.abort(), 18000)
  try {
    const response = await fetch(aiEndpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      signal: controller.signal,
      body: JSON.stringify({
        character: {
          name: character.name,
          age: character.age,
          role: character.role,
          personality: character.personality,
          bio: character.bio,
          likes: character.likes,
          boundaries: character.boundaries,
        },
        personaName,
        settings,
        world: {
          period,
          label: periodProfiles[period].label,
          activity: periodActivity(character, period),
          environment: periodProfiles[period].environment,
          timeOfDay: periodProfiles[period].clockRange,
        },
        messages: messages.slice(-14).map((message) => ({ role: message.role, text: message.text })),
        message: userText,
      }),
    })
    if (!response.ok) return null
    const data = await response.json() as { reply?: unknown }
    if (typeof data.reply !== 'string' || !data.reply.trim()) return null
    const reply = data.reply.trim().slice(0, 600)
    if (minorPattern.test(reply) || explicitPattern.test(reply) || coercionPattern.test(reply)) return null
    return reply
  } catch {
    return null
  } finally {
    window.clearTimeout(timer)
  }
}

