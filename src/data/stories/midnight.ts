import type { Story } from './types'

export const midnightStories: Story[] = [
  {
    id: 'midnight-last-train',
    gameId: 'midnight-stories',
    gameTitle: 'Midnight Stories',
    title: 'The Last Train',
    subtitle: 'Sienna Blake · platform 4, 1:48am',
    description: 'The last train is delayed by forty minutes. Sienna has a bag, a secret and nowhere to be until morning.',
    cover: '/scenes/city-night.jpg',
    characterId: 'sienna',
    characterIds: ['sienna'],
    start: 't1',
    initialStats: { affection: 16, trust: 12, tension: 16, courage: 12 },
    contentNotes: ['Emotional intimacy', 'Runaway themes', 'Consensual romance', 'No explicit content'],
    endingCount: 2,
    accent: '#ff6b9d',
    scenes: {
      t1: {
        id: 't1', chapter: 'Chapter I', title: 'Platform 4', location: 'Central Station · 1:48am',
        image: '/scenes/city-night.jpg', characterId: 'sienna',
        narration: [
          'The departures board is stuck on 1:48. The station is empty except for a cleaner, a vending machine and a woman with a weekend bag and no coat.',
          'She notices you noticing her. “Before you ask,” she says, “I am not running away. I am taking a very late train.”',
        ],
        dialogue: [
          { speaker: 'You', text: 'Those sound like the same thing.' },
          { speaker: 'Sienna', text: 'They sound better when you say it like that.' },
        ],
        choices: [
          { id: 't1-offer', label: 'Offer her your jacket', tone: 'romantic', effects: { trust: 8, affection: 4 }, next: 't2a' },
          { id: 't1-ask', label: 'Ask where she is going at this hour', tone: 'honest', effects: { trust: 5, courage: 6 }, next: 't2b' },
        ],
      },
      t2a: {
        id: 't2a', chapter: 'Chapter II', title: 'The Cold Platform', location: 'Central Station · platform 4',
        image: '/scenes/city-night.jpg', characterId: 'sienna',
        narration: [
          'She puts on the jacket and immediately looks more like herself, which is to say more like trouble with better tailoring.',
          '“I was supposed to move in with someone today,” she says. “I got as far as the station.”',
        ],
        dialogue: [
          { speaker: 'You', text: 'Did you change your mind?' },
          { speaker: 'Sienna', text: 'I changed the address. The mind is still arguing.' },
        ],
        choices: [
          { id: 't2a-listen', label: 'Ask what her mind is arguing about', tone: 'honest', effects: { trust: 8, affection: 5 }, next: 't3' },
          { id: 't2a-joke', label: 'Tell her the jacket looks better on her and change the subject', tone: 'playful', effects: { affection: 6, tension: 5 }, next: 't3' },
        ],
      },
      t2b: {
        id: 't2b', chapter: 'Chapter II', title: 'A Ticket to Anywhere', location: 'Central Station · ticket hall',
        image: '/scenes/city-night.jpg', characterId: 'sienna',
        narration: [
          'She shows you the ticket. It is for a town two hours away where, she says, an old friend has a spare room and no questions.',
          '“The problem with no questions,” she says, “is that eventually you start wishing someone would ask one.”',
        ],
        dialogue: [
          { speaker: 'You', text: 'So ask me one.' },
          { speaker: 'Sienna', text: 'Why are you still here at 1:48 on a Tuesday?' },
        ],
        choices: [
          { id: 't2b-truth', label: 'Tell her the truth: you did not want to go home', tone: 'honest', effects: { trust: 9, affection: 5 }, next: 't3' },
          { id: 't2b-deflect', label: 'Tell her you are waiting for the same train', tone: 'playful', effects: { tension: 6, affection: 4 }, next: 't3' },
        ],
      },
      t3: {
        id: 't3', chapter: 'Chapter III', title: 'Delayed', location: 'Central Station · café',
        image: '/scenes/rooftop-evening.jpg', characterId: 'sienna',
        narration: [
          'The delay becomes an hour. The station café opens for the cleaners and, briefly, for you. Sienna orders two teas and tells you about the person she was supposed to move in with.',
          'It is not a dramatic story. It is worse: a slow accumulation of small, reasonable compromises that added up to a life she did not recognise.',
        ],
        dialogue: [
          { speaker: 'Sienna', text: 'I kept waiting for a big sign. There was no big sign. Just a lot of little ones.' },
          { speaker: 'You', text: 'What would the sign say?' },
          { speaker: 'Sienna', text: 'Probably “this way to the train.”' },
        ],
        choices: [
          { id: 't3-ticket', label: 'Tell her she can always buy a different ticket', tone: 'romantic', effects: { affection: 8, courage: 6 }, flag: 'new-ticket', next: 't4' },
          { id: 't3-stay', label: 'Ask her to stay in the city tonight and decide tomorrow', tone: 'cautious', effects: { trust: 7, tension: 4 }, next: 't4' },
        ],
      },
      t4: {
        id: 't4', chapter: 'Chapter IV', title: 'The 3:02', location: 'Central Station · platform 4',
        image: '/scenes/city-night.jpg', characterId: 'sienna',
        narration: [
          'The train arrives at 3:02. The doors open. The cleaner looks up. Sienna stands with one foot on the step and one on the platform, a living decision.',
          '“This is the part where you say something,” she says. “Or don’t. I am trying not to make this your responsibility.”',
        ],
        dialogue: [
          { speaker: 'You', text: 'What do you want me to say?' },
          { speaker: 'Sienna', text: 'Something true. Even if it is not a yes.' },
        ],
        choices: [
          { id: 't4-board', label: 'Tell her to board — and ask her to text when she arrives', tone: 'romantic', effects: { trust: 9, affection: 5 }, next: 'te1' },
          { id: 't4-stay', label: 'Ask her to stay, with no promises attached', tone: 'bold', effects: { affection: 9, tension: 6 }, next: 'te2' },
        ],
      },
      te1: {
        id: 'te1', chapter: 'Ending', title: 'Same Direction', location: 'A town two hours away · morning',
        image: '/scenes/rooftop-evening.jpg', characterId: 'sienna',
        narration: ['She texts at 5:17am: “Arrived. The spare room has a cat. The cat is judgmental.”', 'You reply. She replies. By sunrise, you have plans for a phone call you both pretend is casual.'],
        ending: { id: 'same-direction', title: 'Same Direction', subtitle: 'She left. She kept the line open.', description: 'The distance lasts four months. Then she moves back for a job, a bigger apartment and, she insists, the cat. You meet at the same station. This time, nobody is running.', tone: 'tender' },
      },
      te2: {
        id: 'te2', chapter: 'Ending', title: 'One More Night', location: 'Central Station · 3:04am',
        image: '/scenes/couple-glow.jpg', characterId: 'sienna',
        narration: ['She steps back. The doors close. The train leaves without her.', '“I am going to regret this,” she says. “Promise me you will be worth regretting.”'],
        ending: { id: 'one-more-night', title: 'One More Night', subtitle: 'She missed the train on purpose.', description: 'The first year is not easy. She has to learn that staying does not mean shrinking. You have to learn that reassurance is not a promise you can make once and forget. But every time the 3:02 leaves without her, she smiles.', tone: 'electric' },
      },
    },
  },
  {
    id: 'midnight-blueprints',
    gameId: 'midnight-stories',
    gameTitle: 'Midnight Stories',
    title: 'Blueprints at 2AM',
    subtitle: 'Rowan Ash · a power cut and a shared wall',
    description: 'The power goes out in your building. Rowan has candles, a half-built model house and a habit of fixing everything except his own life.',
    cover: '/scenes/forest-path.jpg',
    characterId: 'rowan',
    characterIds: ['rowan'],
    start: 'b1',
    initialStats: { affection: 14, trust: 18, tension: 8, courage: 10 },
    contentNotes: ['Slow-burn romance', 'Solitude and connection', 'Consensual romance', 'No explicit content'],
    endingCount: 2,
    accent: '#d7c4a3',
    scenes: {
      b1: {
        id: 'b1', chapter: 'Chapter I', title: 'The Blackout', location: 'Ash Studio · 1:56am',
        image: '/scenes/forest-path.jpg', characterId: 'rowan',
        narration: [
          'The lights go out across the block. You knock on the only door with candlelight underneath it, mostly because the alternative is sitting alone with your phone at 4%.',
          'Rowan opens the door in a soft jumper, wire glasses slightly askew, holding a candle like it is a normal Tuesday.',
        ],
        dialogue: [
          { speaker: 'Rowan', text: 'You are the neighbour with the very loud plant.' },
          { speaker: 'You', text: 'And you are the neighbour who never sleeps.' },
          { speaker: 'Rowan', text: 'I sleep. I just do it badly and at inconvenient hours.' },
        ],
        choices: [
          { id: 'b1-candle', label: 'Ask to share the candle until the power returns', tone: 'romantic', effects: { trust: 6, affection: 5 }, next: 'b2a' },
          { id: 'b1-model', label: 'Ask about the model house on the table', tone: 'honest', effects: { trust: 7, courage: 3 }, next: 'b2b' },
        ],
      },
      b2a: {
        id: 'b2a', chapter: 'Chapter II', title: 'Candlelight Inventory', location: 'Ash Studio · living room',
        image: '/scenes/forest-path.jpg', characterId: 'rowan',
        narration: [
          'The flat is full of almost-finished things: a chair with three legs, a wall of unopened paint samples, a photograph turned face down.',
          'Rowan makes tea in the dark with the confidence of a man who has done this before. “I am good at taking care of people,” he says. “It is the being cared for that I have not mastered.”',
        ],
        dialogue: [
          { speaker: 'You', text: 'Who takes care of you?' },
          { speaker: 'Rowan', text: 'The kettle. Occasionally the plant.' },
        ],
        choices: [
          { id: 'b2a-care', label: 'Tell him tonight he does not have to be the one holding everything', tone: 'romantic', effects: { affection: 8, trust: 5 }, next: 'b3' },
          { id: 'b2a-ask', label: 'Ask why he turned the photograph over', tone: 'honest', effects: { trust: 8, courage: 4 }, next: 'b3' },
        ],
      },
      b2b: {
        id: 'b2b', chapter: 'Chapter II', title: 'The Model', location: 'Ash Studio · drafting table',
        image: '/scenes/forest-path.jpg', characterId: 'rowan',
        narration: [
          'The model is beautiful. A small house with a big window and a garden that does not exist yet. There is a second chair at the tiny table.',
          '“I design for other people,” Rowan says. “This one is mine. I have been building it for six years.”',
        ],
        dialogue: [
          { speaker: 'You', text: 'Six years is a long time for a model.' },
          { speaker: 'Rowan', text: 'It is not finished. I keep changing who it is for.' },
        ],
        choices: [
          { id: 'b2b-chair', label: 'Ask whether there is a place for someone else in it', tone: 'romantic', effects: { affection: 7, tension: 5 }, next: 'b3' },
          { id: 'b2b-help', label: 'Offer to help him finish it', tone: 'honest', effects: { trust: 8, affection: 4 }, next: 'b3' },
        ],
      },
      b3: {
        id: 'b3', chapter: 'Chapter III', title: 'Load-Bearing', location: 'Ash Studio · window seat',
        image: '/scenes/forest-path.jpg', characterId: 'rowan',
        narration: [
          'The power comes back on at 2:58. Neither of you moves to turn on the lights.',
          'Rowan admits he has been offered a job abroad: a real project, his name on it, the kind of thing he has been waiting for. He has not said yes because it would mean leaving the flat, the almost-finished chair, the plant, the person across the wall.',
        ],
        dialogue: [
          { speaker: 'Rowan', text: 'I keep waiting for someone to tell me what to do.' },
          { speaker: 'You', text: 'What would you tell me, if I were the one leaving?' },
          { speaker: 'Rowan', text: 'I would tell you to go. I would also be a hypocrite.' },
        ],
        choices: [
          { id: 'b3-go', label: 'Tell him to take the job', tone: 'honest', effects: { trust: 9, courage: 6 }, flag: 'rowan-abroad', next: 'b4' },
          { id: 'b3-stay', label: 'Tell him you would miss him if he went', tone: 'romantic', effects: { affection: 8, tension: 4 }, next: 'b4' },
        ],
      },
      b4: {
        id: 'b4', chapter: 'Chapter IV', title: 'Open Plan', location: 'Ash Studio · 3:41am',
        image: '/scenes/forest-path.jpg', characterId: 'rowan',
        narration: [
          'The candle is almost gone. Rowan sits close enough that your shoulders touch. He does not move away.',
          '“I am not good at asking for things,” he says. “So I am going to say this badly: I would like you to stay until the power comes back. And maybe after.”',
        ],
        dialogue: [
          { speaker: 'You', text: 'That was not badly said.' },
          { speaker: 'Rowan', text: 'Give me a minute. I can do worse.' },
        ],
        choices: [
          { id: 'b4-stay', label: 'Stay until morning', tone: 'romantic', effects: { affection: 9, trust: 5 }, next: 'be1' },
          { id: 'b4-truth', label: 'Tell him you want more than one blackout', tone: 'bold', effects: { affection: 7, courage: 7 }, next: 'be2' },
        ],
      },
      be1: {
        id: 'be1', chapter: 'Ending', title: 'Load-Bearing Walls', location: 'Ash Studio · morning',
        image: '/scenes/forest-path.jpg', characterId: 'rowan',
        narration: ['You wake on his sofa under a blanket that smells of cedar. The kettle is on. The model house has a new chair at the table.'],
        ending: { id: 'load-bearing-walls', title: 'Load-Bearing Walls', subtitle: 'He built a place for you before he knew how to say it.', description: 'He takes the job abroad. You do not move in. Instead, you spend six months learning that distance is not abandonment and that a person can be both far away and entirely present. The model goes with him. So does the second chair.', tone: 'tender' },
      },
      be2: {
        id: 'be2', chapter: 'Ending', title: 'Open Plan', location: 'Ash Studio · after',
        image: '/scenes/rooftop-evening.jpg', characterId: 'rowan',
        narration: ['He turns the photograph face up. It is a house you recognise from the model, with someone standing in the garden. The someone is you, added in pencil, years before you met.'],
        ending: { id: 'open-plan', title: 'Open Plan', subtitle: 'He had been designing a space for you all along.', description: 'The job abroad becomes a shared adventure. The flat becomes a place you return to. The plant, against all odds, survives. Rowan learns to ask. You learn to answer before he has finished the sentence.', tone: 'electric' },
      },
    },
  },
]
