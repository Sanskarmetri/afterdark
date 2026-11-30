import type { Difficulty } from './games'

export type Prompt = { id: string; text: string; category: string; intensity: Difficulty }
export type PairPrompt = { id: string; a: string; b: string; category: string; intensity: Difficulty }
export type QuizQuestion = {
  id: string
  text: string
  category: string
  intensity: Difficulty
  options: { label: string; score: number; archetype?: string }[]
}

const levels: Difficulty[] = ['Light', 'Bold', 'Wild']

/** Builds a prompt pool with an even spread of difficulty levels. */
function pool(prefix: string, category: string, lines: string[]): Prompt[] {
  return lines.map((text, i) => ({ id: `${prefix}-${i}`, text, category, intensity: levels[i % 3] }))
}

export const tdCategories = ['Funny', 'Embarrassing', 'Romantic', 'Spicy', 'Extreme but safe']
export const nhieCategories = ['Friends', 'College', 'Couples', 'Spicy', 'Wild']
export const wyrCategories = ['Funny', 'Romantic', 'Awkward', 'Adult humour']
export const mlCategories = ['Everything']
export const spinCategories = ['Truth', 'Dare']
export const coupleCategories = ['Relationship quiz', 'Compatibility test', 'Romantic questions', 'Partner challenges']
export const challengeCategories = ['Icebreakers', 'Creative', 'Group energy', 'Storytelling', 'Flirty', 'Wildcard']
export const quizCategories = ['Party personality', 'Compatibility']

export const truths: Prompt[] = [
  ...pool('tdt-f', 'Funny', [
    'What is the most ridiculous thing you have ever done to avoid an awkward conversation?',
    'Which snack would you genuinely choose as your last meal on earth?',
    'What is your most irrational fear that you will admit to in this room?',
    'What silly nickname have you secretly given someone here?',
    'What is the worst song you loudly sing in the shower?',
    'What is the strangest thing in your phone search history this week?',
    'Which everyday activity makes you feel far too competitive?',
    'What is the most childish thing you still secretly enjoy?',
    'Tell us about a time you confidently gave completely wrong directions.',
    'What is your most suspicious late-night food order?',
  ]),
  ...pool('tdt-e', 'Embarrassing', [
    'What is your most embarrassing moment that still makes you wince?',
    'What is the worst thing you have ever said to a stranger?',
    'Have you ever pretended to recognise someone you had no idea who they were?',
    'What is the most cringe-worthy phase you went through?',
    'What is your most embarrassing browser autocomplete moment?',
    'Tell us about a time you waved back at someone who was waving at a person behind you.',
    'What is the worst excuse you have used to cancel plans?',
    'What is the most embarrassing item you have ever accidentally shown in a video call?',
    'What is your most dramatic overreaction to a minor inconvenience?',
    'What embarrassing thing did you do at a party that you hoped everyone forgot?',
  ]),
  ...pool('tdt-r', 'Romantic', [
    'What is the most romantic thing someone has ever done for you?',
    'What small gesture makes you feel genuinely loved?',
    'What is your love language, and what makes you say that?',
    'Who here would you trust to plan the perfect surprise date?',
    'What is a quality you find instantly attractive in a person?',
    'What is your ideal low-effort romantic evening?',
    'What is the sweetest message you have ever received?',
    'What is something you wish your partner knew without being told?',
    'What song would you dedicate to someone in this room?',
    'What is your idea of a perfect first date?',
  ]),
  ...pool('tdt-s', 'Spicy', [
    'What is your most secretly confident quality?',
    'What is the boldest thing you have ever worn out in public?',
    'What is a compliment you secretly love receiving?',
    'What is the most flirtatious line you have ever successfully used?',
    'What is something you find unexpectedly attractive?',
    'What is your most outrageous dating-app opening line?',
    'What is a small risk you would take tonight if there were no consequences?',
    'What is your favourite kind of attention from someone you like?',
    'What is the most daring outfit choice you have ever made?',
    'What is a secret talent you would happily show off right now?',
  ]),
  ...pool('tdt-x', 'Extreme but safe', [
    'What is the biggest lie you have told to get out of something?',
    'Tell the room your most unpopular food opinion, and defend it.',
    'What is the most controversial take you have about movies?',
    'What is a secret you kept from your friends for years?',
    'What is the boldest thing you have ever said to a boss or teacher?',
    'What is a harmless rule you would happily break for a good story?',
    'What is something you judged someone for, then later did yourself?',
    'What is the most impulsive purchase you have ever made?',
    'If you had to delete one app forever, which one and why?',
    'What is the truth you would only tell this group?',
  ]),
]

export const dares: Prompt[] = [
  ...pool('tdd-f', 'Funny', [
    'Do your best impression of someone in the room.',
    'Talk in a pirate accent until your next turn.',
    'Tell a joke badly on purpose, then explain the joke.',
    'Act out a dramatic movie trailer for your life.',
    'Make a serious announcement about a completely made-up product.',
    'Sing the chorus of a song, but replace every word with "la".',
    'Do a one-person interpretive dance of your mood right now.',
    'Give a heartfelt speech to an imaginary audience about snacks.',
    'Speak only in questions until two people have answered you.',
    'Invent a new handshake and teach it to the person on your left.',
  ]),
  ...pool('tdd-e', 'Embarrassing', [
    'Tell the room the most awkward thing you have ever worn.',
    'Show us your most chaotic camera roll photo, if you are comfortable.',
    'Describe your worst haircut in vivid detail.',
    'Impersonate how you act when you are completely exhausted.',
    'Say something nice about every person in the room.',
    'Re-enact your most awkward greeting in slow motion.',
    'Share your most embarrassing auto-correct fail.',
    'Do your best "trying not to laugh" face for ten seconds.',
    'Confess to a tiny, harmless habit you thought nobody noticed.',
    'Dance like nobody is watching for fifteen seconds. They are.',
  ]),
  ...pool('tdd-r', 'Romantic', [
    'Write a two-line love note to someone in the room and read it aloud.',
    'Give a genuine, specific compliment to the person on your right.',
    'Describe your perfect date in exactly five words.',
    'Say something sweet to your partner without using the word "love".',
    'Pick a song and dedicate it to the room with a dramatic speech.',
    'Tell us what you notice first about someone you like.',
    'Send a wholesome message to someone you care about right now.',
    'Describe the best hug you have ever had.',
    'Give your partner a slow, theatrical bow.',
    'Share a romantic memory that always makes you smile.',
  ]),
  ...pool('tdd-s', 'Spicy', [
    'Show us your most confident pose and hold it for five seconds.',
    'Give the room a compliment disguised as a challenge.',
    'Describe your ideal evening out in three words, then defend them.',
    'Tell us a flirty line you would use on a dating app.',
    'Name one thing you find magnetic about a person, then look away.',
    'Do your most dramatic slow walk across the room.',
    'Pick someone here and guess their hidden talent. Be bold.',
    'Say the word "daring" in the most dramatic voice you can manage.',
    'Describe a look you feel unstoppable in.',
    'Give a toast to taking harmless risks.',
  ]),
  ...pool('tdd-x', 'Extreme but safe', [
    'Let the room choose a silly walk and perform it for twenty seconds.',
    'Say everything in a whisper until your next turn.',
    'Trade seats with someone and pretend it is your seat now.',
    'Let someone in the room pick a harmless nickname for you for one round.',
    'Do an exaggerated impression of a game show host introducing you.',
    'Speak in movie-trailer voice for the next two prompts.',
    'Invent a dramatic origin story for your favourite snack.',
    'Let the group choose an emoji and act it out silently.',
    'Give a one-minute review of the last thing you watched, as a critic.',
    'Perform a "red carpet" arrival into the middle of the room.',
  ]),
]

export const neverHaveIEver: Prompt[] = [
  ...pool('nhie-f', 'Friends', [
    'I have blamed someone else for something I did.',
    'I have fake laughed at a joke I did not understand.',
    'I have shown up to plans extremely early just to avoid small talk.',
    'I have pretended to like a gift I hated.',
    'I have told a white lie to leave a party early.',
    'I have stolen food from a friend’s plate.',
    'I have gossiped about someone in this room.',
    'I have left a group chat on read on purpose.',
    'I have said "we should hang out again" with no intention of doing it.',
    'I have fallen asleep at someone else’s place and pretended I was awake.',
  ]),
  ...pool('nhie-c', 'College', [
    'I have pulled an all-nighter and claimed I was "just resting my eyes".',
    'I have used three extension cables at once to charge my phone.',
    'I have eaten nothing but instant noodles for three days.',
    'I have fallen asleep in a lecture and nodded like I was taking notes.',
    'I have joined a club only for the free food.',
    'I have written an entire assignment the night before it was due.',
    'I have forgotten someone’s name after meeting them twice.',
    'I have studied in the shower with a waterproof speaker.',
    'I have claimed a textbook was "essential" and never opened it.',
    'I have hidden from a group project partner in plain sight.',
  ]),
  ...pool('nhie-co', 'Couples', [
    'I have "accidentally" liked an old post to test a reaction.',
    'I have picked a restaurant knowing full well my partner would hate it.',
    'I have said "fine" when it was very obviously not fine.',
    'I have snooped through a partner’s search history.',
    'I have fallen asleep during a film we chose together.',
    'I have bought something and hidden the receipt.',
    'I have used someone else’s Netflix profile to avoid a recommendation.',
    'I have argued about the thermostat in a committed way.',
    'I have kept a screenshot of a compliment for years.',
    'I have planned a surprise and badly lied about it.',
  ]),
  ...pool('nhie-s', 'Spicy', [
    'I have sent a message and immediately regretted it.',
    'I have rehearsed a flirty line in the mirror.',
    'I have deleted a dating app and reinstalled it the same night.',
    'I have felt instantly attracted to a stranger in a room like this.',
    'I have written a message, deleted it, and rewritten it five times.',
    'I have used a fake name on a dating app.',
    'I have checked someone’s socials after one date.',
    'I have given someone a nickname they never agreed to.',
    'I have spent far too long choosing a photo for a profile.',
    'I have flirted with someone while pretending it was a joke.',
  ]),
  ...pool('nhie-w', 'Wild', [
    'I have told an elaborate lie just to get out of plans.',
    'I have jumped into a pool or sea fully clothed.',
    'I have karaoked a song I did not know the words to.',
    'I have danced on a table or a chair at a party.',
    'I have called the wrong person and pretended it was a prank.',
    'I have got a tattoo or piercing impulsively.',
    'I have driven an hour for food and hated it.',
    'I have crashed a party I was not invited to.',
    'I have said yes to something before hearing the full plan.',
    'I have kept a terrible secret from this group.',
  ]),
]

function pairs(prefix: string, category: string, rows: [string, string][]): PairPrompt[] {
  return rows.map(([a, b], i) => ({ id: `${prefix}-${i}`, a, b, category, intensity: levels[i % 3] }))
}

export const wouldYouRather: PairPrompt[] = [
  ...pairs('wyr-f', 'Funny', [
    ['Have every text you send read aloud in public', 'Have every song you think of play out loud'],
    ['Only eat foods that start with your name’s first letter', 'Only wear outfits from one colour palette forever'],
    ['Be the world’s worst stand-up comedian', 'Be the world’s best mime'],
    ['Have a laugh track follow you everywhere', 'Have a narrator explain your life to strangers'],
    ['Never be able to use emojis again', 'Only be able to communicate in emojis'],
    ['Wear socks with sandals forever', 'Wear matching socks that never stay up'],
    ['Be famous for one terrible dance move', 'Be unknown but have perfect dance skills'],
    ['Eat a raw onion like an apple', 'Drink a glass of warm tomato juice'],
  ]),
  ...pairs('wyr-r', 'Romantic', [
    ['A surprise weekend getaway with no phone signal', 'A perfectly planned at-home dinner for two'],
    ['Your partner remembers every anniversary', 'Your partner remembers every tiny detail about you'],
    ['Write your own love letters forever', 'Receive love letters but never reply'],
    ['Go on one extravagant date a year', 'Go on fifty ordinary dates'],
    ['Know your partner’s thoughts for one day', 'Have your partner know yours for one day'],
    ['A public grand gesture', 'A private quiet moment that only you two share'],
  ]),
  ...pairs('wyr-a', 'Awkward', [
    ['Accidentally wave at someone who is waving behind you', 'Say "you too" when a waiter tells you to enjoy your meal'],
    ['Be trapped in an elevator with your ex', 'Be trapped in an elevator with your boss'],
    ['Send a message to the wrong group chat', 'Call someone by the wrong name for an entire evening'],
    ['Have your stomach growl loudly during a silent moment', 'Have your phone ring at the worst possible time'],
    ['Forget a name five seconds after being introduced', 'Introduce someone with the wrong name'],
    ['Reply-all to a company-wide email with a joke', 'Laugh at the wrong moment in a serious meeting'],
  ]),
  ...pairs('wyr-h', 'Adult humour', [
    ['Have your search history projected at a party', 'Have your browser tabs displayed on a big screen'],
    ['Find your old diary in front of everyone', 'Find your old messages in front of everyone'],
    ['Have your most awkward photo become a meme', 'Have your most awkward voice note go viral'],
    ['Be forced to explain your last late-night text', 'Be forced to read your last dating-app bio aloud'],
    ['Get a very public, very incorrect compliment', 'Get a very private, very accurate one'],
    ['Have a wingman who tells the truth all night', 'Have a wingman who exaggerates everything'],
  ]),
]

export const mostLikelyTo: Prompt[] = pool('mlt', 'Everything', [
  'Who is most likely to become famous for something completely accidental?',
  'Who is most likely to start a conspiracy theory about a missing snack?',
  'Who is most likely to say yes to a last-minute trip with no plan?',
  'Who is most likely to be the first one on the dance floor?',
  'Who is most likely to accidentally become a meme?',
  'Who is most likely to give brutally honest advice?',
  'Who is most likely to hide from a conversation about feelings?',
  'Who is most likely to plan an absurdly elaborate birthday surprise?',
  'Who is most likely to cry at a commercial?',
  'Who is most likely to become the group’s designated driver forever?',
  'Who is most likely to text the group at 3am with a huge idea?',
  'Who is most likely to get adopted by a stranger at a party?',
  'Who is most likely to speak fluent make-believe?',
  'Who is most likely to complain about the temperature all night?',
  'Who is most likely to win a competition they did not know they entered?',
  'Who is most likely to become a professional food critic?',
  'Who is most likely to keep a secret the longest?',
  'Who is most likely to say "I’m just going to rest my eyes"?',
  'Who is most likely to make a new friend in the bathroom queue?',
  'Who is most likely to write a tell-all book about this group?',
  'Who is most likely to become a famous late-night TV host?',
  'Who is most likely to win a karaoke contest by sheer confidence?',
  'Who is most likely to send a long voice note instead of a text?',
  'Who is most likely to have an unforgettable party story?',
  'Who is most likely to read the terms and conditions?',
  'Who is most likely to bring a robot to a dinner party?',
  'Who is most likely to become the world’s most dramatic food reviewer?',
  'Who is most likely to be the last one standing at 4am?',
  'Who is most likely to say something strangely profound while drunk on soda?',
  'Who is most likely to get a standing ovation for a speech about cheese?',
])

export const spinTruths = pool('spin-t', 'Truth', [
  'What is the best thing about the person who spun the bottle?',
  'What is one thing you wish people asked you more often?',
  'What is a small thing that instantly improves your day?',
  'What is your most unreasonable pet peeve?',
  'What is the last thing that made you laugh out loud?',
  'What is something you are secretly proud of?',
  'What would your ideal night in look like?',
  'What is the nicest thing anyone has said to you this year?',
  'What is a hobby you would love to try?',
  'What is one thing you would change about your younger self?',
])

export const spinDares = pool('spin-d', 'Dare', [
  'Give the group your most dramatic slow clap.',
  'Do an impression of the person who spun the bottle.',
  'Say something kind about everyone in the room, one by one.',
  'Perform a ten-second freelestyle rap about the night.',
  'Let the room choose a silly pose and hold it for ten seconds.',
  'Tell the group a tiny, harmless secret.',
  'Take a bow like you just headlined a show.',
  'Invent a toast for the group and deliver it with feeling.',
  'Speak in rhyme until the next spin.',
  'Show us your most enthusiastic air guitar solo.',
])

export const romanticQuestions: Prompt[] = [
  ...pool('cq-r', 'Romantic questions', [
    'What is your favourite memory of the two of you together?',
    'What little habit of your partner do you secretly love?',
    'What is something you wish you could relive with them?',
    'What does a perfect ordinary Tuesday look like for you two?',
    'What is a song that reminds you of your relationship?',
    'What is one thing you have learned from being with them?',
    'What is the most thoughtful gift you have ever received from them?',
    'What is your favourite way to say "I love you" without words?',
  ]),
  ...pool('cq-p', 'Partner challenges', [
    'Without talking, guess what your partner would order at a restaurant.',
    'Finish your partner’s sentence: "Our best night together was..."',
    'Guess three things your partner put in their phone gallery this week.',
    'Give your partner a compliment they have never heard before.',
    'Agree on one place you both want to visit this year.',
    'Create a two-word nickname for each other and use it tonight.',
    'Guess your partner’s answer to "what is your comfort food?"',
    'Plan a perfect date in five sentences, together.',
  ]),
]

export const coupleQuiz: QuizQuestion[] = [
  { id: 'rel-1', text: 'What matters most to you in a relationship?', category: 'Relationship quiz', intensity: 'Light', options: [
    { label: 'Honesty above everything', score: 3 }, { label: 'Shared sense of humour', score: 2 }, { label: 'Ambition and drive', score: 1 } ] },
  { id: 'rel-2', text: 'How do you usually handle a disagreement?', category: 'Relationship quiz', intensity: 'Light', options: [
    { label: 'Talk it through right away', score: 3 }, { label: 'Take time, then talk', score: 2 }, { label: 'Let it blow over', score: 1 } ] },
  { id: 'rel-3', text: 'What is your ideal Friday night together?', category: 'Relationship quiz', intensity: 'Bold', options: [
    { label: 'A long dinner and a long walk', score: 3 }, { label: 'Games and takeaway at home', score: 2 }, { label: 'Out dancing until late', score: 1 } ] },
  { id: 'rel-4', text: 'What makes you feel most secure?', category: 'Relationship quiz', intensity: 'Bold', options: [
    { label: 'Clear, consistent communication', score: 3 }, { label: 'Small daily gestures', score: 2 }, { label: 'Grand romantic moments', score: 1 } ] },
  { id: 'rel-5', text: 'What is your love language?', category: 'Relationship quiz', intensity: 'Wild', options: [
    { label: 'Words of affirmation', score: 3 }, { label: 'Quality time', score: 2 }, { label: 'Acts of service', score: 1 } ] },
  { id: 'rel-6', text: 'How do you show someone you care?', category: 'Relationship quiz', intensity: 'Wild', options: [
    { label: 'I tell them how I feel', score: 3 }, { label: 'I plan something thoughtful', score: 2 }, { label: 'I give them space to be themselves', score: 1 } ] },
]

export const compatibilityQuiz: QuizQuestion[] = [
  { id: 'comp-1', text: 'Pick the ideal weekend:', category: 'Compatibility test', intensity: 'Light', options: [
    { label: 'Quiet morning, big night out', score: 3 }, { label: 'Slow morning, long dinner', score: 2 }, { label: 'Spontaneous road trip', score: 1 } ] },
  { id: 'comp-2', text: 'Your perfect love language:', category: 'Compatibility test', intensity: 'Light', options: [
    { label: 'A handwritten note', score: 2 }, { label: 'An unexpected adventure', score: 3 }, { label: 'A cooked meal', score: 1 } ] },
  { id: 'comp-3', text: 'When plans change last minute, you:', category: 'Compatibility test', intensity: 'Bold', options: [
    { label: 'Get excited', score: 3 }, { label: 'Need a minute', score: 2 }, { label: 'Prefers a plan', score: 1 } ] },
  { id: 'comp-4', text: 'Your dream home has:', category: 'Compatibility test', intensity: 'Bold', options: [
    { label: 'A huge kitchen for hosting', score: 2 }, { label: 'A rooftop for sunsets', score: 3 }, { label: 'A quiet reading nook', score: 1 } ] },
  { id: 'comp-5', text: 'On a long drive, you want:', category: 'Compatibility test', intensity: 'Wild', options: [
    { label: 'A playlist we both chose', score: 3 }, { label: 'Complete silence', score: 1 }, { label: 'A podcast debate', score: 2 } ] },
  { id: 'comp-6', text: 'Pick a shared hobby:', category: 'Compatibility test', intensity: 'Wild', options: [
    { label: 'Cooking together', score: 2 }, { label: 'Dancing badly together', score: 3 }, { label: 'Collecting obscure facts', score: 1 } ] },
]

export const challenges: Prompt[] = [
  ...pool('ch-ice', 'Icebreakers', [
    'Ask everyone to share a harmless fact nobody in the room knows.',
    'Go around the room and give each person a compliment.',
    'Ask the group to guess your most surprising hobby.',
    'Have everyone say their name with a dramatic superhero title.',
    'Ask someone to teach the room a word in another language.',
    'Share the story behind your favourite photo on your phone.',
  ]),
  ...pool('ch-cre', 'Creative', [
    'Invent a slogan for tonight and get the room to chant it.',
    'Draw your mood in thirty seconds using only shapes.',
    'Write a haiku about the snack situation in this room.',
    'Create a new party game with exactly one rule.',
    'Make up a dramatic title for tonight’s evening.',
    'Design a flag for the group and describe it out loud.',
  ]),
  ...pool('ch-group', 'Group energy', [
    'Get the room to do a synchronised clap three times.',
    'Start a conga line around the room for one lap.',
    'Have everyone freeze like a statue; last one moving wins.',
    'Organise a two-team air guitar battle.',
    'Make a group chant using only the words "night" and "dark".',
    'Have the room vote on a new official group handshake.',
  ]),
  ...pool('ch-story', 'Storytelling', [
    'Start a story with "At exactly midnight, the doorbell rang..." and pass it on.',
    'Tell a one-minute story using only ten sentences.',
    'Invent a plausible origin story for a household object.',
    'Finish this: "The best decision I ever made was..."',
    'Tell a story where every sentence starts with the next letter of the alphabet.',
    'Describe tonight as if it were a documentary narration.',
  ]),
  ...pool('ch-flirt', 'Flirty', [
    'Give the room your best smooth pick-up line, then rate it honestly.',
    'Describe the most attractive thing about confidence.',
    'Pay a genuine compliment to someone you have just met.',
    'Deliver a toast to the best-dressed person here.',
    'Say something flattering in three words, then walk away dramatically.',
    'Guess what someone finds attractive and let them correct you.',
  ]),
  ...pool('ch-wild', 'Wildcard', [
    'Let the group choose a secret hand signal you must use all night.',
    'Swap seats with the person furthest from you for the next round.',
    'Let someone here give you a new nickname for the rest of the game.',
    'Do your most dramatic slow-motion entrance to the room.',
    'Speak only in film quotes until someone guesses what you are doing.',
    'Let the room pick an emoji and you must act it out without sound.',
  ]),
]

export const partyQuiz: QuizQuestion[] = [
  { id: 'pq-1', text: 'It is 1am and the music stops. You…', category: 'Party personality', intensity: 'Light', options: [
    { label: 'Start a new playlist immediately', score: 3, archetype: 'The DJ' },
    { label: 'Find the snacks', score: 2, archetype: 'The Host' },
    { label: 'Start a deep conversation in the corner', score: 1, archetype: 'The Philosopher' } ] },
  { id: 'pq-2', text: 'Your signature party move is…', category: 'Party personality', intensity: 'Light', options: [
    { label: 'Dancing like nobody is watching', score: 3, archetype: 'The Firestarter' },
    { label: 'Hosting a spontaneous quiz', score: 2, archetype: 'The Ringmaster' },
    { label: 'Perfecting the art of the quiet smile', score: 1, archetype: 'The Observer' } ] },
  { id: 'pq-3', text: 'A new person arrives. You…', category: 'Party personality', intensity: 'Bold', options: [
    { label: 'Get them playing within two minutes', score: 3, archetype: 'The Connector' },
    { label: 'Wait for them to say hello', score: 1, archetype: 'The Observer' },
    { label: 'Offer them a drink and a seat', score: 2, archetype: 'The Host' } ] },
  { id: 'pq-4', text: 'Your ideal party size is…', category: 'Party personality', intensity: 'Bold', options: [
    { label: 'A crowd, the bigger the better', score: 3, archetype: 'The Firestarter' },
    { label: 'A tight crew of six', score: 2, archetype: 'The Connector' },
    { label: 'Two or three people, maximum', score: 1, archetype: 'The Philosopher' } ] },
  { id: 'pq-5', text: 'You are in charge of the playlist. You pick…', category: 'Party personality', intensity: 'Wild', options: [
    { label: 'Whatever gets everyone moving', score: 3, archetype: 'The DJ' },
    { label: 'Songs with a good story', score: 2, archetype: 'The Philosopher' },
    { label: 'One extremely specific era', score: 1, archetype: 'The Obsessive' } ] },
  { id: 'pq-6', text: 'The party is nearly over. You…', category: 'Party personality', intensity: 'Wild', options: [
    { label: 'Suggest one more game', score: 3, archetype: 'The Ringmaster' },
    { label: 'Help clean up', score: 2, archetype: 'The Host' },
    { label: 'Already thinking about the after-party', score: 1, archetype: 'The Firestarter' } ] },
]

export const quizResults: Record<string, { title: string; text: string }> = {
  'The Firestarter': { title: 'The Firestarter', text: 'You bring the energy. The room follows your lead — take care of the quieter people too.' },
  'The DJ': { title: 'The DJ', text: 'You set the rhythm of the night. You know exactly when to change the mood.' },
  'The Host': { title: 'The Host', text: 'Everyone feels looked after when you are around. You are the reason people come back.' },
  'The Ringmaster': { title: 'The Ringmaster', text: 'You turn a room into a game. Rules? More like enthusiastic suggestions.' },
  'The Observer': { title: 'The Observer', text: 'You notice everything and say the perfect thing at exactly the right time.' },
  'The Philosopher': { title: 'The Philosopher', text: 'You are here for connection, not noise. Your conversations outlast the night.' },
  'The Connector': { title: 'The Connector', text: 'Strangers become friends around you. You make rooms feel smaller.' },
  'The Obsessive': { title: 'The Obsessive', text: 'You have a niche and you own it completely. Never change.' },
}
