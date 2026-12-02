import type { Story } from './types'

export const secretDesiresStory: Story = {
  id: 'secret-velvet-alibi',
  gameId: 'secret-desires',
  gameTitle: 'Secret Desires',
  title: 'The Velvet Alibi',
  subtitle: 'A masked gala. A missing sketch. One woman who lies beautifully.',
  description: 'Elena Moreau invites you to a masked gala at the Hotel Nocturne. By midnight, a priceless sketch is missing and every door is locked from the inside.',
  cover: '/scenes/velvet-bar.jpg',
  characterId: 'elena',
  characterIds: ['elena', 'adrian'],
  start: 'sd1',
  initialStats: { affection: 14, trust: 8, tension: 20, courage: 12 },
  contentNotes: ['Mystery and suspense', 'Moral choices', 'Consensual tension', 'No explicit content'],
  endingCount: 3,
  accent: '#ffb3a0',
  scenes: {
    sd1: {
      id: 'sd1', chapter: 'Chapter I', title: 'The Velvet Invitation', location: 'Hotel Nocturne · 11:12pm',
      image: '/scenes/velvet-bar.jpg', characterId: 'elena',
      narration: [
        'The Hotel Nocturne has no signage, only a brass keyhole and a doorman who already knows your name. Elena Moreau waits in the lobby in ivory silk, a black mask held loosely at her side.',
        '“I need a plus-one who can keep a secret,” she says. “And I need you to watch Adrian Voss.”',
      ],
      dialogue: [
        { speaker: 'Elena', text: 'Do not look so alarmed. I am asking you to be observant, not obedient.' },
        { speaker: 'You', text: 'What is he going to do?' },
        { speaker: 'Elena', text: 'That is the part I am paying you in atmosphere to find out.' },
      ],
      choices: [
        { id: 'sd1-ask', label: 'Ask what she is not telling you', tone: 'honest', effects: { trust: 9, courage: 4 }, flag: 'asked-elena', next: 'sd2a' },
        { id: 'sd1-mask', label: 'Take the mask and play the room', tone: 'bold', effects: { affection: 7, tension: 6 }, next: 'sd2b' },
      ],
    },
    sd2a: {
      id: 'sd2a', chapter: 'Chapter II', title: 'The Honest Mask', location: 'Hotel Nocturne · east stair',
      image: '/scenes/velvet-bar.jpg', characterId: 'elena',
      narration: [
        'Elena leads you away from the orchestra, into a stairwell painted the red of a closed mouth.',
        '“The sketch is mine,” she says. “Adrian believes I forged it. He intends to prove it in front of the entire room. If he does, my house is finished.”',
      ],
      dialogue: [
        { speaker: 'You', text: 'Did you forge it?' },
        { speaker: 'Elena', text: 'I need you to decide whether that question matters more than what I am asking you to do.' },
      ],
      choices: [
        { id: 'sd2a-promise', label: 'Promise to find the truth, not the convenient version', tone: 'honest', effects: { trust: 8, courage: 5 }, flag: 'truth-first', next: 'sd3' },
        { id: 'sd2a-protect', label: 'Tell her you are on her side', tone: 'romantic', effects: { affection: 8, trust: 3 }, flag: 'elena-side', next: 'sd3' },
      ],
    },
    sd2b: {
      id: 'sd2b', chapter: 'Chapter II', title: 'The Room Reads You', location: 'Hotel Nocturne · ballroom',
      image: '/scenes/velvet-bar.jpg', characterId: 'elena',
      narration: [
        'You move through the gala like you own it. Champagne, small talk, a laugh in the right key. Elena watches from the mezzanine with an expression you cannot read.',
        'At the service door you see Adrian Voss slip a keycard into his pocket. He sees you seeing him.',
      ],
      dialogue: [
        { speaker: 'Adrian', text: 'You are Elena’s new alibi. She works quickly.' },
        { speaker: 'You', text: 'And you work quietly. Which of us should be worried?' },
      ],
      choices: [
        { id: 'sd2b-follow', label: 'Follow Adrian through the service door', tone: 'bold', effects: { courage: 8, tension: 5 }, flag: 'saw-adrian', next: 'sd3' },
        { id: 'sd2b-report', label: 'Return to Elena and tell her what you saw', tone: 'romantic', effects: { trust: 6, affection: 5 }, next: 'sd3' },
      ],
    },
    sd3: {
      id: 'sd3', chapter: 'Chapter III', title: 'The Missing Sketch', location: 'Hotel Nocturne · archive room',
      image: '/scenes/velvet-bar.jpg', characterId: 'elena',
      narration: [
        'The archive room smells of dust and expensive paper. The sketch is gone from its frame. In its place: a white glove, a glass of unfinished wine, and a note in Elena’s handwriting.',
        'Adrian appears in the doorway. “I told you,” he says to the room. “She brought you here to provide an alibi.”',
        'Elena does not deny it. She looks at you, steady, and waits.',
      ],
      dialogue: [
        { speaker: 'Adrian', text: 'Ask her about the ledger. Ask her why the sketch was never insured.' },
        { speaker: 'Elena', text: 'Ask him why he has a keycard to a room he does not own.' },
      ],
      choices: [
        { id: 'sd3-elena', label: 'Stay with Elena and ask for her side first', tone: 'romantic', effects: { affection: 9, trust: 4 }, flag: 'chose-elena', next: 'sd4' },
        { id: 'sd3-adrian', label: 'Hear Adrian out before you decide', tone: 'honest', effects: { trust: 6, courage: 7 }, flag: 'heard-adrian', next: 'sd4' },
      ],
    },
    sd4: {
      id: 'sd4', chapter: 'Chapter IV', title: 'The Velvet Alibi', location: 'Hotel Nocturne · ballroom · dawn',
      image: '/scenes/city-night.jpg', characterId: 'elena',
      narration: [
        'At 5am the gala is still going. Elena draws you behind a curtain of red velvet. The sketch is in her hand. She found it in Adrian’s briefcase, or she brought it there herself. You are no longer sure the distinction matters.',
        '“The room is about to ask me a question,” she says. “I would like to know what you will say.”',
      ],
      dialogue: [
        { speaker: 'Elena', text: 'I have lied to you. I have not lied about you.' },
        { speaker: 'You', text: 'That is a very carefully built sentence.' },
        { speaker: 'Elena', text: 'I am a very carefully built woman.' },
      ],
      choices: [
        { id: 'sd4-protect', label: 'Protect her — help her leave with the sketch', tone: 'romantic', effects: { affection: 10, trust: -2 }, next: 'sde1' },
        { id: 'sd4-truth', label: 'Give the sketch to Adrian and let the truth land', tone: 'honest', effects: { trust: 10, courage: 8 }, next: 'sde2' },
        { id: 'sd4-walk', label: 'Walk out before you become part of the story', tone: 'cautious', effects: { tension: 8 }, next: 'sde3' },
      ],
    },
    sde1: {
      id: 'sde1', chapter: 'Ending', title: 'The Perfect Alibi', location: 'Hotel Nocturne · service exit',
      image: '/scenes/velvet-bar.jpg', characterId: 'elena',
      narration: [
        'You take the sketch and Elena’s hand. The service exit opens onto an alley where the rain has not decided whether to commit.',
        'She laughs when you reach the street, surprised and a little impressed. “You are a terrible influence,” she says.',
      ],
      ending: {
        id: 'perfect-alibi', title: 'The Perfect Alibi',
        subtitle: 'You chose her over the version of yourself that would not have.',
        description: 'The sketch disappears from the news cycle. Elena offers you a job, then retracts the offer and asks you to dinner instead. You never learn the whole truth. You do learn what she looks like at 5am, which is more useful.',
        tone: 'electric',
      },
    },
    sde2: {
      id: 'sde2', chapter: 'Ending', title: 'The Unvarnished Truth',
      location: 'Hotel Nocturne · ballroom',
      image: '/scenes/city-night.jpg', characterId: 'elena',
      narration: [
        'You place the sketch in Adrian’s hands and tell the room what you know. Elena does not stop you. That is how you know it matters.',
        'The scandal is beautiful and terrible. By sunrise, the hotel is empty, the story is everywhere, and Elena is standing alone by the fountain.',
      ],
      ending: {
        id: 'unvarnished-truth', title: 'The Unvarnished Truth',
        subtitle: 'Some truths cost more than lies.',
        description: 'She does not speak to you for a month. Then a courier delivers a drawing: the hotel fountain at dawn, no lies in it anywhere. On the back, in her hand: “Still a very carefully built woman. Still glad you asked.”',
        tone: 'bittersweet',
      },
    },
    sde3: {
      id: 'sde3', chapter: 'Ending', title: 'Exit, Unmasked', location: 'The city · 5:22am',
      image: '/scenes/city-night.jpg', characterId: 'elena',
      narration: [
        'You leave the sketch on the table and walk out while the room is still deciding what to become.',
        'Outside, the city is grey and clean. Your phone stays quiet for three blocks. Then: “You forgot your mask.”',
      ],
      ending: {
        id: 'exit-unmasked', title: 'Exit, Unmasked',
        subtitle: 'You kept your hands clean. Mostly.',
        description: 'Elena never tells you what happened at the gala. Adrian sends you a link to a headline you do not click. For a long time, you wonder whether leaving was integrity or fear. Then one night, the invitation arrives again.',
        tone: 'bittersweet',
      },
    },
  },
}
