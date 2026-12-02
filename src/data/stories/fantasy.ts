import type { Story } from './types'

export const fantasyStories: Story[] = [
  {
    id: 'fantasy-ember-knight',
    gameId: 'fantasy-romance',
    gameTitle: 'Fantasy Romance',
    title: 'The Ember Knight',
    subtitle: 'Kai Rivers · the road beyond the map',
    description: 'A cursed knight, a dying realm and a relic that can save only one of you. The forest has opinions.',
    cover: '/scenes/enchanted-forest.jpg',
    characterId: 'kai',
    characterIds: ['kai'],
    start: 'f1',
    initialStats: { affection: 15, trust: 12, tension: 12, courage: 20 },
    contentNotes: ['Fantasy adventure', 'Mild peril', 'Consensual romance', 'No explicit content'],
    endingCount: 3,
    accent: '#7ce8d5',
    scenes: {
      f1: {
        id: 'f1', chapter: 'Chapter I', title: 'A Stranger on the Road', location: 'The Verdant Reach · dusk',
        image: '/scenes/enchanted-forest.jpg', characterId: 'kai',
        narration: [
          'The forest closes behind you like a held breath. Ahead, a man in scorched travelling clothes leans against a stone marker, one hand pressed to a wound that glows faintly orange.',
          'He looks up. His eyes are the colour of deep water, and entirely unsurprised to see you.',
        ],
        dialogue: [
          { speaker: 'Kai', text: 'You are either lost or looking for the same thing as everyone else.' },
          { speaker: 'You', text: 'And what is everyone else looking for?' },
          { speaker: 'Kai', text: 'A way to stop the fire. Or a way to deserve it.' },
        ],
        choices: [
          { id: 'f1-cloak', label: 'Offer your cloak and help him stand', tone: 'romantic', effects: { trust: 8, affection: 5 }, next: 'f2a' },
          { id: 'f1-track', label: 'Ask who is following him before you go closer', tone: 'cautious', effects: { courage: 6, tension: 6 }, next: 'f2b' },
        ],
      },
      f2a: {
        id: 'f2a', chapter: 'Chapter II', title: 'The Ember Mark', location: 'A hollow oak · nightfall',
        image: '/scenes/enchanted-forest.jpg', characterId: 'kai',
        narration: [
          'The mark on Kai’s ribs is not a wound. It is a map of the old fire, moving slowly under his skin. He lets you look because you asked, not because he wants to be saved.',
          '“It is burning through me,” he says. “When it reaches my heart, the gate opens. That is the bargain.”',
        ],
        dialogue: [
          { speaker: 'You', text: 'Who made the bargain?' },
          { speaker: 'Kai', text: 'I did. To save a village that has already forgotten my name.' },
          { speaker: 'You', text: 'Then I will remember it.' },
        ],
        choices: [
          { id: 'f2a-promise', label: 'Promise to remember his name, whatever happens', tone: 'romantic', effects: { affection: 8, trust: 5 }, flag: 'remembered-kai', next: 'f3' },
          { id: 'f2a-plan', label: 'Ask him to help you find the Moonlit Sanctum', tone: 'honest', effects: { trust: 5, courage: 6 }, next: 'f3' },
        ],
      },
      f2b: {
        id: 'f2b', chapter: 'Chapter II', title: 'The Hunters', location: 'The Verdant Reach · ravine',
        image: '/scenes/forest-path.jpg', characterId: 'kai',
        narration: [
          'Three hunters emerge from the treeline with silver nets and the patient faces of people who have done this before.',
          'Kai steps in front of you before you can decide whether to run. The fire under his skin flares. The forest goes very quiet.',
        ],
        dialogue: [
          { speaker: 'Kai', text: 'Do not let them touch you. They collect things that glow.' },
          { speaker: 'You', text: 'And what do they do with them?' },
          { speaker: 'Kai', text: 'They put them in cages and call it preservation.' },
        ],
        choices: [
          { id: 'f2b-fight', label: 'Stand beside him and face the hunters', tone: 'bold', effects: { courage: 9, affection: 5 }, flag: 'fought-with-kai', next: 'f3' },
          { id: 'f2b-trick', label: 'Use the forest’s echo to misdirect them', tone: 'playful', effects: { trust: 5, courage: 5, tension: 3 }, next: 'f3' },
        ],
      },
      f3: {
        id: 'f3', chapter: 'Chapter III', title: 'The Moonlit Sanctum', location: 'The Moonlit Sanctum · midnight',
        image: '/scenes/mountain-night.jpg', characterId: 'kai', unlockLocation: 'The Moonlit Sanctum',
        narration: [
          'The Sanctum opens only for two people who trust each other enough to be quiet in the same room. You find it at the top of a stair that was not there yesterday.',
          'At its centre, a white flame holds the shape of a crown. Kai cannot step past the threshold. The fire knows him too well.',
        ],
        dialogue: [
          { speaker: 'Kai', text: 'The relic can take the mark out of me. Or it can seal the gate forever.' },
          { speaker: 'You', text: 'Can it do both?' },
          { speaker: 'Kai', text: 'Not without a third heart. And I am not asking for yours.' },
        ],
        choices: [
          { id: 'f3-third', label: 'Offer your heart as the third flame', tone: 'romantic', effects: { affection: 9, courage: 7 }, flag: 'offered-heart', next: 'f4' },
          { id: 'f3-ask', label: 'Ask him what he would choose if no one were watching', tone: 'honest', effects: { trust: 9, courage: 4 }, next: 'f4' },
        ],
      },
      f4: {
        id: 'f4', chapter: 'Chapter IV', title: 'The Last Gate', location: 'The Moonlit Sanctum · before dawn',
        image: '/scenes/mountain-night.jpg', characterId: 'kai',
        narration: [
          'The white flame divides into three ribbons. One for the gate. One for the mark. One for the person who will carry the memory of this night.',
          'Kai holds out his hand. The fire under his skin has reached his wrist. There is no more time for a careful answer.',
        ],
        dialogue: [
          { speaker: 'Kai', text: 'Whatever you choose, I am glad it was you standing here.' },
          { speaker: 'You', text: 'That sounds like a goodbye.' },
          { speaker: 'Kai', text: 'It sounds like me trying not to ask you to stay.' },
        ],
        choices: [
          { id: 'f4-bind', label: 'Take his hand and share the flame', tone: 'romantic', effects: { affection: 10, courage: 5 }, next: 'fe1' },
          { id: 'f4-choose', label: 'Let him choose his own fate', tone: 'honest', effects: { trust: 10, courage: 6 }, next: 'fe2' },
          { id: 'f4-seal', label: 'Seal the gate and let the mark go dark', tone: 'cautious', effects: { courage: 8, tension: 5 }, next: 'fe3' },
        ],
      },
      fe1: {
        id: 'fe1', chapter: 'Ending', title: 'Two Hearts, One Fire', location: 'The Moonlit Sanctum · dawn',
        image: '/scenes/mountain-night.jpg', characterId: 'kai',
        narration: ['The flame does not burn. It recognises. When it recedes, Kai has no mark and you have a line of silver light across your palm that only he can see.'],
        ending: { id: 'two-hearts', title: 'Two Hearts, One Fire', subtitle: 'The relic asked for a third heart. You gave it.', description: 'The gate stays closed. The village remembers neither of you. You make a new name in a port town where the water is warm, and Kai teaches you to dive toward the light instead of away from it.', tone: 'triumphant' },
      },
      fe2: {
        id: 'fe2', chapter: 'Ending', title: 'The Open Road', location: 'The Verdant Reach · sunrise',
        image: '/scenes/forest-path.jpg', characterId: 'kai',
        narration: ['Kai chooses to seal the gate and carry the mark to the sea, where it can burn slowly and harmlessly for a hundred years. He asks you to walk with him as far as the coast.'],
        ending: { id: 'open-road', title: 'The Open Road', subtitle: 'He chose himself. You chose to walk beside him.', description: 'The coast takes three months to reach. By then, you have argued about maps, shared every meal and kissed exactly once, badly, in the rain. It is the best beginning you have ever had.', tone: 'tender' },
      },
      fe3: {
        id: 'fe3', chapter: 'Ending', title: 'The Gatekeeper', location: 'The Moonlit Sanctum · after',
        image: '/scenes/mountain-night.jpg', characterId: 'kai',
        narration: ['The gate seals. The mark goes dark. Kai survives, but he does not remember the bargain, the village, or the man he was before the fire.', 'He looks at you with deep-water eyes and asks whether you are a friend.'],
        ending: { id: 'gatekeeper', title: 'The Gatekeeper', subtitle: 'You kept the fire. He kept the peace.', description: 'You tell him the truth, gently, over many months. Some of it returns. Some of it does not. You become the person who remembers for both of you — and, slowly, the person he chooses to remember first.', tone: 'bittersweet' },
      },
    },
  },
  {
    id: 'fantasy-moon-queen',
    gameId: 'fantasy-romance',
    gameTitle: 'Fantasy Romance',
    title: 'The Moon Queen',
    subtitle: 'Aurora Vale · a court that only exists at night',
    description: 'You are invited to a court where every guest has a secret and the queen has a crown made of borrowed light.',
    cover: '/scenes/enchanted-forest.jpg',
    characterId: 'aurora',
    characterIds: ['aurora'],
    start: 'm1',
    initialStats: { affection: 16, trust: 10, tension: 18, courage: 14 },
    contentNotes: ['Fantasy court intrigue', 'Consensual romance', 'No explicit content'],
    endingCount: 3,
    accent: '#d8b4fe',
    scenes: {
      m1: {
        id: 'm1', chapter: 'Chapter I', title: 'The Court of Borrowed Light', location: 'The Moon Court · first night',
        image: '/scenes/enchanted-forest.jpg', characterId: 'aurora',
        narration: [
          'The court appears in a forest clearing only when the moon is full. Aurora Vale sits on a throne of pale wood, her crown a circlet of light that never quite agrees to stay still.',
          'She inclines her head as you enter. The entire court turns to watch you fail or impress.',
        ],
        dialogue: [
          { speaker: 'Aurora', text: 'A mortal. How refreshing. You have no idea how long we have been arguing about the seating plan.' },
          { speaker: 'You', text: 'Should I bow?' },
          { speaker: 'Aurora', text: 'Only if you mean it. False reverence is so tiring.' },
        ],
        choices: [
          { id: 'm1-bow', label: 'Bow, but keep your eyes on hers', tone: 'playful', effects: { affection: 7, tension: 5 }, next: 'm2a' },
          { id: 'm1-question', label: 'Ask what a moon court needs a mortal for', tone: 'honest', effects: { trust: 8, courage: 4 }, next: 'm2b' },
        ],
      },
      m2a: {
        id: 'm2a', chapter: 'Chapter II', title: 'The Queen’s Game', location: 'The Moon Court · gallery',
        image: '/scenes/velvet-bar.jpg', characterId: 'aurora',
        narration: [
          'Aurora invites you to a game of duelling compliments. Loser has to answer a question truthfully. The court gathers. The stakes are social, which is to say enormous.',
          'She begins with a compliment so precise it feels like a scalpel with a bow on it.',
        ],
        dialogue: [
          { speaker: 'Aurora', text: 'You hold yourself like someone who has been underestimated and has decided to enjoy it.' },
          { speaker: 'You', text: 'You speak like someone who has never lost this game.' },
          { speaker: 'Aurora', text: 'How flattering. How doomed for you.' },
        ],
        choices: [
          { id: 'm2a-win', label: 'Tell her the truth: her crown is the least interesting thing about her', tone: 'romantic', effects: { affection: 9, courage: 5 }, next: 'm3' },
          { id: 'm2a-lose', label: 'Lose on purpose and ask a gentle question', tone: 'cautious', effects: { trust: 8 }, next: 'm3' },
        ],
      },
      m2b: {
        id: 'm2b', chapter: 'Chapter II', title: 'The Locked Garden', location: 'The Moon Court · garden',
        image: '/scenes/forest-path.jpg', characterId: 'aurora',
        narration: [
          'She takes you to a garden with flowers that only open in darkness. Every door in the garden is locked. Every lock is a different size.',
          '“The court is dying,” she says. “Not dramatically. Just slowly. The moon is losing interest in us.”',
        ],
        dialogue: [
          { speaker: 'You', text: 'Is that why you invited a mortal?' },
          { speaker: 'Aurora', text: 'I invited you because you were the only person in the forest who did not pretend the court was normal.' },
        ],
        choices: [
          { id: 'm2b-help', label: 'Offer to help her find what the court is missing', tone: 'romantic', effects: { affection: 7, trust: 6 }, next: 'm3' },
          { id: 'm2b-question', label: 'Ask what she will do if the court cannot be saved', tone: 'honest', effects: { trust: 8, courage: 5 }, next: 'm3' },
        ],
      },
      m3: {
        id: 'm3', chapter: 'Chapter III', title: 'The Moonlit Sanctum', location: 'The Moonlit Sanctum · midnight',
        image: '/scenes/mountain-night.jpg', characterId: 'aurora', unlockLocation: 'The Moonlit Sanctum',
        narration: [
          'The Sanctum is beneath the court, full of mirrors that show not your face but the reason you came.',
          'Aurora’s mirror is empty. She stands in front of it and does not breathe.',
        ],
        dialogue: [
          { speaker: 'Aurora', text: 'The court feeds on borrowed light. The relic needs a new source. Usually that means a willing mortal.' },
          { speaker: 'You', text: 'And if the mortal is not willing?' },
          { speaker: 'Aurora', text: 'Then the court fades. I fade. It is not a threat. It is a weather forecast.' },
        ],
        choices: [
          { id: 'm3-offer', label: 'Offer to be the new source — with conditions', tone: 'bold', effects: { affection: 8, courage: 6 }, flag: 'offered-light', next: 'm4' },
          { id: 'm3-find', label: 'Ask to find another way before anyone becomes a battery', tone: 'honest', effects: { trust: 9, courage: 5 }, next: 'm4' },
        ],
      },
      m4: {
        id: 'm4', chapter: 'Chapter IV', title: 'The Crown', location: 'The Moon Court · before dawn',
        image: '/scenes/velvet-bar.jpg', characterId: 'aurora',
        narration: [
          'The court gathers as the moon lowers. Aurora holds the circlet of light in both hands. It is heavier than it looks.',
          '“The crown can be shared of its own accord,” she says. “A source and a sovereign. But the sovereign must choose to stop being the only one who matters.”',
        ],
        dialogue: [
          { speaker: 'You', text: 'And what do you want?' },
          { speaker: 'Aurora', text: 'I want someone to tell me the truth before the sun does.' },
        ],
        choices: [
          { id: 'm4-share', label: 'Ask her to share the crown with you', tone: 'romantic', effects: { affection: 10, trust: 6 }, next: 'me1' },
          { id: 'm4-open', label: 'Tell her to let the court fade and come with you', tone: 'bold', effects: { affection: 6, courage: 8 }, next: 'me2' },
          { id: 'm4-truth', label: 'Tell her the court needs her, not another sacrifice', tone: 'honest', effects: { trust: 10, courage: 5 }, next: 'me3' },
        ],
      },
      me1: {
        id: 'me1', chapter: 'Ending', title: 'A Crown for Two', location: 'The Moon Court · sunrise',
        image: '/scenes/velvet-bar.jpg', characterId: 'aurora',
        narration: ['The crown does not fit both of you. It fits around the space between you, which turns out to be the point.'],
        ending: { id: 'crown-for-two', title: 'A Crown for Two', subtitle: 'The court gained a second sovereign.', description: 'The court survives. It changes. The seating plan becomes a democracy. Aurora learns to ask before she sacrifices herself; you learn to stay after the music stops. The moon, for the record, is impressed.', tone: 'triumphant' },
      },
      me2: {
        id: 'me2', chapter: 'Ending', title: 'The Forests Between', location: 'An ordinary forest · morning',
        image: '/scenes/forest-path.jpg', characterId: 'aurora',
        narration: ['She removes the crown. The court fades like a held breath released. In the morning, she is only a woman in a borrowed coat with very little idea how coffee works.'],
        ending: { id: 'forests-between', title: 'The Forests Between', subtitle: 'She chose the world that could not adore her.', description: 'You teach her to use a phone. She teaches you to notice when the moon is full. The court returns once a year without asking either of you, and you both pretend not to miss it.', tone: 'tender' },
      },
      me3: {
        id: 'me3', chapter: 'Ending', title: 'The Queen Who Stayed', location: 'The Moon Court · dawn',
        image: '/scenes/mountain-night.jpg', characterId: 'aurora',
        narration: ['She keeps the crown and finds another way to feed the court: smaller, slower, shared. You are not a battery. You are a witness.'],
        ending: { id: 'queen-who-stayed', title: 'The Queen Who Stayed', subtitle: 'Duty and desire, negotiated.', description: 'You divide your time between the moon court and the daylight world. It is not easy. She is still terrible at asking for help. But every full moon, she finds you first — before the court, before the crown.', tone: 'bittersweet' },
      },
    },
  },
]

export const fantasyStoryById = (id: string) => fantasyStories.find((story) => story.id === id)
