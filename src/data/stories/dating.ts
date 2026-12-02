import type { Story } from './types'

const baseStats = { affection: 20, trust: 15, tension: 10, courage: 10 }

export const datingStories: Story[] = [
  {
    id: 'dating-aurora',
    gameId: 'dating-simulator',
    gameTitle: 'After Dark: Dating Simulator',
    title: 'The Gilded Hour',
    subtitle: 'Aurora Vale · private view, midnight',
    description: 'Aurora invites you to a gallery that does not exist on any map. One painting is turned to the wall. So is she.',
    cover: '/scenes/velvet-bar.jpg',
    characterId: 'aurora',
    characterIds: ['aurora'],
    start: 'a1',
    initialStats: baseStats,
    contentNotes: ['Emotional intimacy', 'Jealousy themes', 'Consensual romance', 'No explicit content'],
    endingCount: 3,
    accent: '#ff4f87',
    scenes: {
      a1: {
        id: 'a1', chapter: 'Chapter I', title: 'The Private View', location: 'Vale Gallery · 12:07am',
        image: '/scenes/velvet-bar.jpg', characterId: 'aurora',
        narration: [
          'The invitation is a black card with no address, only a time. You find the gallery behind a florist that closed hours ago.',
          'Aurora stands beneath the only lit painting, a glass of red untouched in her hand. She looks at you as if she expected someone else — and is pleased to be wrong.',
        ],
        dialogue: [
          { speaker: 'Aurora', text: 'You came. I was beginning to think the card was too subtle.' },
          { speaker: 'You', text: 'It said midnight. I assumed that meant “do not be early.”' },
          { speaker: 'Aurora', text: 'Correct. I like people who know how to read a room.' },
        ],
        choices: [
          { id: 'a1-painting', label: 'Ask about the painting turned to the wall', hint: 'Curiosity over performance.', tone: 'honest', effects: { trust: 8, courage: 4 }, flag: 'saw-painting', next: 'a2a' },
          { id: 'a1-her', label: 'Tell her you came because of her, not the art', hint: 'Bold. Very bold.', tone: 'bold', effects: { affection: 9, tension: 8 }, next: 'a2b' },
        ],
      },
      a2a: {
        id: 'a2a', chapter: 'Chapter II', title: 'The Turned Canvas', location: 'Vale Gallery · private room',
        image: '/scenes/velvet-bar.jpg', characterId: 'aurora',
        narration: [
          'Aurora studies you for a long moment, then turns the canvas around. It is a portrait of a woman leaving a house at dawn, one shoe in her hand.',
          '“My mother,” she says. “She was very good at leaving. I inherited the talent but not the timing.”',
        ],
        dialogue: [
          { speaker: 'Aurora', text: 'Most people ask what it costs. You asked what it means.' },
          { speaker: 'You', text: 'I can ask what it costs, if that would make you more comfortable.' },
          { speaker: 'Aurora', text: 'No. I like this version of you.' },
        ],
        choices: [
          { id: 'a2a-admit', label: 'Admit you have left things unfinished too', tone: 'honest', effects: { trust: 8, affection: 3 }, next: 'a3' },
          { id: 'a2a-light', label: 'Lighten the moment with a terrible art joke', tone: 'playful', effects: { tension: 5, trust: 3 }, next: 'a3' },
        ],
      },
      a2b: {
        id: 'a2b', chapter: 'Chapter II', title: 'Borrowed Light', location: 'Vale Gallery · balcony',
        image: '/scenes/city-night.jpg', characterId: 'aurora',
        narration: [
          'Aurora laughs — once, surprised — and leads you onto a balcony that smells of rain and cold stone.',
          'The city hums below. She stands close enough that you can feel the warmth of her, then closer, then not close enough.',
        ],
        dialogue: [
          { speaker: 'Aurora', text: 'You should know I am terrible at being wanted.' },
          { speaker: 'You', text: 'That is a strange thing for someone so good at being looked at.' },
          { speaker: 'Aurora', text: 'Looking is easy. Staying is the exhibition.' },
        ],
        choices: [
          { id: 'a2b-stay', label: 'Tell her you are not going anywhere tonight', tone: 'bold', effects: { affection: 6, tension: 4 }, next: 'a3' },
          { id: 'a2b-slow', label: 'Give her the silence instead of a promise', tone: 'cautious', effects: { trust: 7, affection: 2 }, next: 'a3' },
        ],
      },
      a3: {
        id: 'a3', chapter: 'Chapter III', title: 'The Collector', location: 'Vale Gallery · after close',
        image: '/scenes/city-night.jpg', characterId: 'aurora',
        narration: [
          'A man in a cream coat arrives late and speaks to Aurora in the low voice of someone who has bought his way out of consequences before. He wants the collection. He wants her signature. He wants her gone.',
          'When he leaves, Aurora does not cry. She simply looks tired in a way that makes the room feel smaller.',
        ],
        dialogue: [
          { speaker: 'Aurora', text: 'He has offered me enough to close the gallery and disappear for a year.' },
          { speaker: 'You', text: 'Is disappearing what you want?' },
          { speaker: 'Aurora', text: 'I have never been sure whether I want to leave or want someone to ask me to stay.' },
        ],
        choices: [
          { id: 'a3-stay', label: 'Tell her to choose herself — even if she leaves', hint: 'Trust over possession.', tone: 'honest', effects: { trust: 10, courage: 6 }, flag: 'asked-her-to-choose', next: 'a4' },
          { id: 'a3-you', label: 'Admit you want her to stay because of you', tone: 'bold', effects: { affection: 8, tension: 8 }, next: 'a4' },
        ],
      },
      a4: {
        id: 'a4', chapter: 'Chapter IV', title: 'Closing Time', location: 'Vale Gallery · 3:41am',
        image: '/scenes/velvet-bar.jpg', characterId: 'aurora',
        narration: [
          'The gallery lights click off in sections. Aurora locks the door and does not turn on the alarm.',
          '“There is one painting I have never shown anyone,” she says. “It is upstairs. It is not finished.”',
        ],
        dialogue: [
          { speaker: 'Aurora', text: 'Upstairs is where I keep the things I am not brave enough to sell.' },
          { speaker: 'You', text: 'And the things you are not brave enough to keep?' },
          { speaker: 'Aurora', text: 'Also upstairs.' },
        ],
        choices: [
          { id: 'a4-upstairs', label: 'Follow her upstairs', tone: 'romantic', effects: { affection: 8, trust: 6 }, next: 'ae1' },
          { id: 'a4-stay', label: 'Ask her to bring the painting down instead', tone: 'cautious', effects: { trust: 4, courage: 4 }, next: 'ae2' },
          { id: 'a4-leave', label: 'Leave before the morning complicates things', tone: 'bold', effects: { tension: 8, affection: -3 }, next: 'ae3' },
        ],
      },
      ae1: {
        id: 'ae1', chapter: 'Ending', title: 'The Unseen Room', location: 'Vale Gallery · upstairs',
        image: '/scenes/couple-glow.jpg', characterId: 'aurora',
        narration: ['Upstairs is a small room full of unfinished things: a half-painted sky, a chair with no table, a note in her handwriting that says “ask her to stay.”', 'You read it over her shoulder. She lets you.'],
        dialogue: [{ speaker: 'Aurora', text: 'Well. This is embarrassing.' }, { speaker: 'You', text: 'Ask me to stay.' }, { speaker: 'Aurora', text: 'Stay.' }],
        ending: { id: 'unseen-room', title: 'The Unseen Room', subtitle: 'She showed you the unfinished parts.', description: 'You do not fix each other. You simply stay long enough to see what is still being made. The gallery reopens on Thursday. So do you.', tone: 'tender' },
      },
      ae2: {
        id: 'ae2', chapter: 'Ending', title: 'Still Life, With Options', location: 'Vale Gallery · main hall',
        image: '/scenes/velvet-bar.jpg', characterId: 'aurora',
        narration: ['She brings the painting down herself, wrapped in a bedsheet. It is a self-portrait with the face left blank.', 'You do not ask her to fill it in. You ask whether you can see her again tomorrow.'],
        ending: { id: 'still-life', title: 'Still Life, With Options', subtitle: 'You gave her room to choose.', description: 'She says yes without making it a production. Some paintings stay unfinished because the artist is still deciding what belongs in the frame. You are happy to be a possibility, not a demand.', tone: 'bittersweet' },
      },
      ae3: {
        id: 'ae3', chapter: 'Ending', title: 'Borrowed Light', location: 'The city · 4:12am',
        image: '/scenes/city-night.jpg', characterId: 'aurora',
        narration: ['You leave while she is locking the back door. By the time she looks up, you are just another figure in the rain.', 'Your phone buzzes at 4:12am. One line: “You forgot your invitation.”'],
        ending: { id: 'borrowed-light', title: 'Borrowed Light', subtitle: 'Some exits are also invitations.', description: 'You keep the card. She keeps the painting. For three weeks you invent reasons to walk past the florist. On the twenty-second night, the gallery light is on.', tone: 'electric' },
      },
    },
  },
  {
    id: 'dating-sienna',
    gameId: 'dating-simulator',
    gameTitle: 'After Dark: Dating Simulator',
    title: 'Last Call',
    subtitle: 'Sienna Blake · one round too many',
    description: 'The Velvet Room is closing in an hour. Sienna is not ready to go home, and she is very good at making that your problem.',
    cover: '/scenes/rooftop-evening.jpg',
    characterId: 'sienna',
    characterIds: ['sienna'],
    start: 's1',
    initialStats: { affection: 22, trust: 12, tension: 18, courage: 12 },
    contentNotes: ['Playful teasing', 'Emotional vulnerability', 'Consensual romance', 'No explicit content'],
    endingCount: 3,
    accent: '#ff6b9d',
    scenes: {
      s1: {
        id: 's1', chapter: 'Chapter I', title: 'One More Round', location: 'The Velvet Room · 1:15am',
        image: '/scenes/rooftop-evening.jpg', characterId: 'sienna',
        narration: ['The bar is almost empty. Sienna is polishing a glass that is already clean.', 'She slides a drink toward you without being asked. It is exactly what you would have ordered, which is either impressive or unsettling.'],
        dialogue: [
          { speaker: 'Sienna', text: 'You look like someone who needs a drink and a bad influence.' },
          { speaker: 'You', text: 'I was hoping they came as a package.' },
          { speaker: 'Sienna', text: 'Careful. I have been told I am a lot.' },
        ],
        choices: [
          { id: 's1-challenge', label: 'Challenge her to invent a drink on the spot', tone: 'playful', effects: { tension: 8, affection: 5 }, next: 's2a' },
          { id: 's1-quiet', label: 'Ask why she is still here an hour after close', tone: 'honest', effects: { trust: 8, affection: 2 }, next: 's2b' },
        ],
      },
      s2a: {
        id: 's2a', chapter: 'Chapter II', title: 'The Signature', location: 'The Velvet Room · behind the bar',
        image: '/scenes/rooftop-evening.jpg', characterId: 'sienna',
        narration: ['Sienna pulls bottles from the top shelf without looking, tasting, discarding, narrating the disaster under her breath.', 'She pours the final version into a coupe, adds a twist, and slides it over with the confidence of someone who has never lost a bet.'],
        dialogue: [
          { speaker: 'Sienna', text: 'It is called “You Should Know Better.” Try not to take that personally.' },
          { speaker: 'You', text: 'And if I do take it personally?' },
          { speaker: 'Sienna', text: 'Then I will have to make you a second one.' },
        ],
        choices: [
          { id: 's2a-toast', label: 'Toast to bad decisions', tone: 'playful', effects: { tension: 6, affection: 5 }, next: 's3' },
          { id: 's2a-name', label: 'Ask what she would call a drink named after herself', tone: 'romantic', effects: { affection: 5, trust: 5 }, next: 's3' },
        ],
      },
      s2b: {
        id: 's2b', chapter: 'Chapter II', title: 'The Quiet Glass', location: 'The Velvet Room · corner booth',
        image: '/scenes/rooftop-evening.jpg', characterId: 'sienna',
        narration: ['Sienna sits opposite you and, for a moment, stops performing.', '“I like it here,” she says. “I just do not know if I like the person who stays here.”'],
        dialogue: [
          { speaker: 'Sienna', text: 'Everyone thinks I am the loud one. I am the one who notices first and says nothing.' },
          { speaker: 'You', text: 'So what did you notice about me?' },
          { speaker: 'Sienna', text: 'That you are trying not to look at my hands.' },
        ],
        choices: [
          { id: 's2b-honest', label: 'Tell her she is allowed to want more', tone: 'honest', effects: { trust: 8, courage: 4 }, next: 's3' },
          { id: 's2b-flirt', label: 'Tell her you are looking at more than her hands', tone: 'bold', effects: { tension: 8, affection: 4 }, next: 's3' },
        ],
      },
      s3: {
        id: 's3', chapter: 'Chapter III', title: 'Rooftop Inventory', location: 'The Velvet Room · roof',
        image: '/scenes/rooftop-evening.jpg', characterId: 'sienna',
        narration: ['The bar owner calls Sienna upstairs with an offer: run a new place across town. Her name on the door. Money she has never had.', 'She hangs up and looks at the city like it has personally challenged her.'],
        dialogue: [
          { speaker: 'Sienna', text: 'Six months ago that was the only thing I wanted.' },
          { speaker: 'You', text: 'And now?' },
          { speaker: 'Sienna', text: 'Now I have a very inconvenient reason to stay.' },
        ],
        choices: [
          { id: 's3-take', label: 'Tell her to take it — she should not shrink for anyone', tone: 'honest', effects: { trust: 10, courage: 6 }, flag: 'sienna-offer', next: 's4' },
          { id: 's3-stay', label: 'Tell her you want her here, and let her decide', tone: 'romantic', effects: { affection: 8, tension: 5 }, next: 's4' },
        ],
      },
      s4: {
        id: 's4', chapter: 'Chapter IV', title: 'Closing Tab', location: 'The Velvet Room · 4:02am',
        image: '/scenes/couple-glow.jpg', characterId: 'sienna',
        narration: ['Sienna locks the door and leans against it. The neon sign outside turns her pink, then red, then pink again.', '“I am not good at endings,” she says. “So I usually leave first.”'],
        dialogue: [
          { speaker: 'You', text: 'We could try a different ending.' },
          { speaker: 'Sienna', text: 'Or we could try not having one. Just for tonight.' },
        ],
        choices: [
          { id: 's4-walk', label: 'Walk her home and stop at the door', tone: 'romantic', effects: { trust: 8, affection: 6 }, next: 'se1' },
          { id: 's4-kiss', label: 'Kiss her under the sign', tone: 'bold', effects: { affection: 8, tension: 6 }, next: 'se2' },
          { id: 's4-go', label: 'Let her leave first', tone: 'cautious', effects: { trust: 3, tension: 8 }, next: 'se3' },
        ],
      },
      se1: {
        id: 'se1', chapter: 'Ending', title: 'The Short Way Home', location: 'Six blocks · 4:20am',
        image: '/scenes/rooftop-evening.jpg', characterId: 'sienna',
        narration: ['She walks slowly, which she never does. At her door she does not invite you in. She asks what time you finish work tomorrow.'],
        ending: { id: 'short-way-home', title: 'The Short Way Home', subtitle: 'She asked tomorrow before tomorrow existed.', description: 'It takes three weeks before she stops expecting you to vanish. By then, you have a shared playlist, a favourite booth, and a running argument about whether olives belong in a martini.', tone: 'tender' },
      },
      se2: {
        id: 'se2', chapter: 'Ending', title: 'You Should Know Better', location: 'The Velvet Room · outside',
        image: '/scenes/couple-glow.jpg', characterId: 'sienna',
        narration: ['The kiss is a decision, not an accident. She tastes of citrus and bad decisions and she laughs against your mouth when the sign buzzes overhead.'],
        ending: { id: 'should-know-better', title: 'You Should Know Better', subtitle: 'The drink was not the only thing she invented.', description: 'Six months later, the bar has a new drink on the menu. It has your name. She refuses to explain it to anyone.', tone: 'electric' },
      },
      se3: {
        id: 'se3', chapter: 'Ending', title: 'Last Call, Missed', location: 'The Velvet Room · doorway',
        image: '/scenes/city-night.jpg', characterId: 'sienna',
        narration: ['She leaves first. You tell yourself it is the graceful thing to do.', 'The next night, there is a drink waiting for you. No note. Just a second glass, upside down, meaning not tonight.'],
        ending: { id: 'missed-call', title: 'Last Call, Missed', subtitle: 'Still, she set out a second glass.', description: 'You come back. She is surprised, then annoyed, then pretending not to be pleased. Neither of you is good at this yet. You order the drink and ask her to tell you what is in it.', tone: 'bittersweet' },
      },
    },
  },
  {
    id: 'dating-dorian',
    gameId: 'dating-simulator',
    gameTitle: 'After Dark: Dating Simulator',
    title: 'The Honest Pour',
    subtitle: 'Dorian Kane · a table for two',
    description: 'Dorian promises a tasting. He does not mention that the last table is reserved for someone who has not arrived in three years.',
    cover: '/scenes/velvet-bar.jpg',
    characterId: 'dorian',
    characterIds: ['dorian'],
    start: 'd1',
    initialStats: { affection: 18, trust: 20, tension: 10, courage: 12 },
    contentNotes: ['Slow-burn romance', 'Grief and moving on', 'Consensual romance', 'No explicit content'],
    endingCount: 3,
    accent: '#e8c47a',
    scenes: {
      d1: {
        id: 'd1', chapter: 'Chapter I', title: 'The Tasting', location: 'The Velvet Room · cellar',
        image: '/scenes/velvet-bar.jpg', characterId: 'dorian',
        narration: ['Dorian has set two places in the cellar, surrounded by bottles that cost more than your rent. He pours without asking whether you like wine.', '“Tonight is about honesty,” he says. “You do not have to know anything. You do have to tell me the truth.”'],
        dialogue: [
          { speaker: 'Dorian', text: 'First question: what do you actually think of the room?' },
          { speaker: 'You', text: 'That you are trying very hard to make me feel underdressed.' },
          { speaker: 'Dorian', text: 'Second question: is it working?' },
        ],
        choices: [
          { id: 'd1-honest', label: 'Admit you know nothing about wine', tone: 'honest', effects: { trust: 8, courage: 4 }, next: 'd2a' },
          { id: 'd1-confident', label: 'Invent a wildly confident tasting note', tone: 'playful', effects: { affection: 6, tension: 5 }, next: 'd2b' },
        ],
      },
      d2a: {
        id: 'd2a', chapter: 'Chapter II', title: 'The Honest Pour', location: 'The Velvet Room · cellar',
        image: '/scenes/velvet-bar.jpg', characterId: 'dorian',
        narration: ['Dorian laughs, genuinely, and takes the bottle away from you. Then he starts again, slower.', 'He teaches you to smell the glass before the wine: cedar, cherry, a little smoke. You notice his hands more than the lesson.'],
        dialogue: [
          { speaker: 'Dorian', text: 'You know what you like. That is the only qualification that matters.' },
          { speaker: 'You', text: 'And what do you like?' },
          { speaker: 'Dorian', text: 'Oh, no. That is a third-question kind of answer.' },
        ],
        choices: [
          { id: 'd2a-earn', label: 'Earn the third question', tone: 'romantic', effects: { affection: 6, trust: 5 }, next: 'd3' },
          { id: 'd2a-wait', label: 'Tell him you are happy to wait', tone: 'cautious', effects: { trust: 7 }, next: 'd3' },
        ],
      },
      d2b: {
        id: 'd2b', chapter: 'Chapter II', title: 'The Performance', location: 'The Velvet Room · cellar',
        image: '/scenes/velvet-bar.jpg', characterId: 'dorian',
        narration: ['You describe the wine as “a cathedral with a parking problem.” Dorian pauses. Then he writes it down.', '“I am going to put that on a menu,” he says. “You are a menace.”'],
        dialogue: [
          { speaker: 'Dorian', text: 'You are performing for me.' },
          { speaker: 'You', text: 'Is it working?' },
          { speaker: 'Dorian', text: 'Yes. That is the problem.' },
        ],
        choices: [
          { id: 'd2b-drop', label: 'Drop the performance and say something true', tone: 'honest', effects: { trust: 7, affection: 4 }, next: 'd3' },
          { id: 'd2b-double', label: 'Double down with an even worse tasting note', tone: 'playful', effects: { tension: 7, affection: 4 }, next: 'd3' },
        ],
      },
      d3: {
        id: 'd3', chapter: 'Chapter III', title: 'The Empty Chair', location: 'The Velvet Room · after close',
        image: '/scenes/city-night.jpg', characterId: 'dorian',
        narration: ['The third place setting is still on the table. Dorian finally notices you noticing.', '“An old friend,” he says. “She moved away. I kept the chair because it is easier to explain than the habit.”'],
        dialogue: [
          { speaker: 'Dorian', text: 'I have been very good at making rooms feel full. Less good at letting them change.' },
          { speaker: 'You', text: 'Do you want the chair to stay empty?' },
          { speaker: 'Dorian', text: 'I want someone to be honest enough to ask.' },
        ],
        choices: [
          { id: 'd3-chair', label: 'Put the extra chair away, gently', tone: 'romantic', effects: { affection: 7, courage: 5 }, flag: 'chair-away', next: 'd4' },
          { id: 'd3-listen', label: 'Ask him to tell you about her', tone: 'honest', effects: { trust: 9, affection: 3 }, next: 'd4' },
        ],
      },
      d4: {
        id: 'd4', chapter: 'Chapter IV', title: 'Last Glass', location: 'The Velvet Room · 3:07am',
        image: '/scenes/velvet-bar.jpg', characterId: 'dorian',
        narration: ['He opens a bottle he says he has been saving for no occasion in particular. The cork makes a sound like a decision.', '“I have one rule,” Dorian says. “I do not ask people to stay. I ask them what they want.”'],
        dialogue: [
          { speaker: 'You', text: 'What do you want?' },
          { speaker: 'Dorian', text: 'I asked first.' },
        ],
        choices: [
          { id: 'd4-breakfast', label: 'Say you want breakfast with him tomorrow', tone: 'romantic', effects: { affection: 8, trust: 5 }, next: 'de1' },
          { id: 'd4-toast', label: 'Make a toast to the unknown', tone: 'bold', effects: { tension: 7, affection: 6 }, next: 'de2' },
          { id: 'd4-go', label: 'Thank him and leave before the bill', tone: 'cautious', effects: { tension: 5, trust: 2 }, next: 'de3' },
        ],
      },
      de1: {
        id: 'de1', chapter: 'Ending', title: 'The Morning Table', location: 'A cafe · 9:30am',
        image: '/scenes/rooftop-evening.jpg', characterId: 'dorian',
        narration: ['He is ten minutes early. You are eleven. There is no wine list, no cellar, no performance — just two cups and a plate of pastry he pretends not to be nervous about.'],
        ending: { id: 'morning-table', title: 'The Morning Table', subtitle: 'The first thing he ever asked for plainly.', description: 'It becomes a Sunday habit. He learns your coffee order. You learn that a person can be elegant and still burn the toast. Neither of you mentions the empty chair.', tone: 'tender' },
      },
      de2: {
        id: 'de2', chapter: 'Ending', title: 'Better Vintage', location: 'The Velvet Room · cellar',
        image: '/scenes/velvet-bar.jpg', characterId: 'dorian',
        narration: ['The toast is ridiculous. The kiss is not. He catches your glass before it tips and sets it down with the care of a man handling something irreplaceable.'],
        ending: { id: 'better-vintage', title: 'Better Vintage', subtitle: 'He finally opened the bottle.', description: 'You never find out what the bottle cost. He refuses to tell you. What he does tell you, three months later, is that the chair has been moved to the staff room.', tone: 'electric' },
      },
      de3: {
        id: 'de3', chapter: 'Ending', title: 'The Unopened Bottle', location: 'The Velvet Room · doorway',
        image: '/scenes/city-night.jpg', characterId: 'dorian',
        narration: ['He walks you to the door but does not follow. The next week, a bottle arrives at your apartment with a note: “For the next occasion you decide to stay.”'],
        ending: { id: 'unopened-bottle', title: 'The Unopened Bottle', subtitle: 'He left the decision with you.', description: 'You keep the bottle on the counter for a month. Then you book a table for two and ask him to bring the corkscrew. He does not gloat. He is too well-mannered for that.', tone: 'bittersweet' },
      },
    },
  },
  {
    id: 'dating-jace',
    gameId: 'dating-simulator',
    gameTitle: 'After Dark: Dating Simulator',
    title: 'Feedback',
    subtitle: 'Jace Wilder · soundcheck at midnight',
    description: 'Jace plays one song for an empty room. You are the only person who hears it. He would prefer you had not.',
    cover: '/scenes/couple-glow.jpg',
    characterId: 'jace',
    characterIds: ['jace'],
    start: 'j1',
    initialStats: { affection: 16, trust: 10, tension: 20, courage: 14 },
    contentNotes: ['Moody romance', 'Emotional walls', 'Consensual romance', 'No explicit content'],
    endingCount: 3,
    accent: '#ff7a59',
    scenes: {
      j1: {
        id: 'j1', chapter: 'Chapter I', title: 'Soundcheck', location: 'The Midnight Set · empty venue',
        image: '/scenes/couple-glow.jpg', characterId: 'jace',
        narration: ['The venue is empty except for Jace, a guitar and a single stage light. You were supposed to meet the band. The band is not here.', 'He sees you and stops playing mid-chord, as if caught doing something more intimate than music.'],
        dialogue: [
          { speaker: 'Jace', text: 'They cancelled. Or I did. One of those.' },
          { speaker: 'You', text: 'Should I go?' },
          { speaker: 'Jace', text: 'That depends. Do you want to hear the rest?' },
        ],
        choices: [
          { id: 'j1-stay', label: 'Sit in the empty front row and listen', tone: 'cautious', effects: { trust: 7, affection: 4 }, next: 'j2a' },
          { id: 'j1-callout', label: 'Ask who the song is really about', tone: 'bold', effects: { tension: 8, courage: 5 }, next: 'j2b' },
        ],
      },
      j2a: {
        id: 'j2a', chapter: 'Chapter II', title: 'The Empty Seats', location: 'The Midnight Set · stage',
        image: '/scenes/couple-glow.jpg', characterId: 'jace',
        narration: ['He plays the whole song. It is half-finished and honest in a way his conversation is not.', 'When the last chord fades, he does not look up. You clap once, softly, and he exhales like he has been holding his breath for a week.'],
        dialogue: [
          { speaker: 'Jace', text: 'It is not finished.' },
          { speaker: 'You', text: 'It is not supposed to be. It is a soundcheck.' },
          { speaker: 'Jace', text: 'That is the nicest thing anyone has said about my emotional damage.' },
        ],
        choices: [
          { id: 'j2a-song', label: 'Ask him to play the unfinished part again', tone: 'romantic', effects: { affection: 7, trust: 4 }, next: 'j3' },
          { id: 'j2a-joke', label: 'Tell him the second verse is terrible', tone: 'playful', effects: { tension: 5, trust: 5 }, next: 'j3' },
        ],
      },
      j2b: {
        id: 'j2b', chapter: 'Chapter II', title: 'Feedback Loop', location: 'The Midnight Set · backstage',
        image: '/scenes/couple-glow.jpg', characterId: 'jace',
        narration: ['Jace’s jaw tightens. For a second you think he will walk. Instead he laughs, joyless, and sets the guitar down.', '“That is the problem with people who listen,” he says. “They hear things.”'],
        dialogue: [
          { speaker: 'Jace', text: 'I write about other people. It is safer.' },
          { speaker: 'You', text: 'It does not sound safer. It sounds lonely.' },
          { speaker: 'Jace', text: 'Yeah. That is the part I was hoping to keep private.' },
        ],
        choices: [
          { id: 'j2b-apologize', label: 'Tell him you will stop pushing', tone: 'cautious', effects: { trust: 7 }, next: 'j3' },
          { id: 'j2b-keep', label: 'Tell him you are not going to pretend you did not hear it', tone: 'honest', effects: { trust: 5, tension: 6, courage: 4 }, next: 'j3' },
        ],
      },
      j3: {
        id: 'j3', chapter: 'Chapter III', title: 'The Setlist', location: 'The Midnight Set · rooftop',
        image: '/scenes/couple-glow.jpg', characterId: 'jace',
        narration: ['A label calls. They want him to write for someone else, polished and safe. Jace holds the phone away from his ear like it might bite.', '“I would not have to play the songs myself,” he says. “I could just write them and disappear.”'],
        dialogue: [
          { speaker: 'You', text: 'Do you want to disappear?' },
          { speaker: 'Jace', text: 'I want to make something that matters and not have to stand next to it while people decide what it says about me.' },
          { speaker: 'You', text: 'That is not a career plan. That is a hiding place.' },
        ],
        choices: [
          { id: 'j3-honest', label: 'Tell him to write one song he would not hide behind', tone: 'honest', effects: { trust: 9, affection: 5 }, flag: 'honest-song', next: 'j4' },
          { id: 'j3-front-row', label: 'Tell him you will be in the front row either way', tone: 'romantic', effects: { affection: 8, courage: 5 }, next: 'j4' },
        ],
      },
      j4: {
        id: 'j4', chapter: 'Chapter IV', title: 'Encore', location: 'The Midnight Set · 2:24am',
        image: '/scenes/couple-glow.jpg', characterId: 'jace',
        narration: ['The venue is closed. The crew is gone. Jace sits on the edge of the stage with the guitar across his knees.', '“I have one more,” he says. “But it is not finished. And you have to promise not to be nice about it.”'],
        dialogue: [
          { speaker: 'You', text: 'I promise to be honest.' },
          { speaker: 'Jace', text: 'That is worse.' },
        ],
        choices: [
          { id: 'j4-stay', label: 'Stay until the crew comes back', tone: 'romantic', effects: { affection: 8, trust: 6 }, next: 'je1' },
          { id: 'j4-sing', label: 'Ask to sing the harmony', tone: 'playful', effects: { tension: 7, affection: 6 }, next: 'je2' },
          { id: 'j4-slip', label: 'Slip out before the lights come up', tone: 'cautious', effects: { tension: 8, affection: -2 }, next: 'je3' },
        ],
      },
      je1: {
        id: 'je1', chapter: 'Ending', title: 'Unplugged', location: 'The Midnight Set · after hours',
        image: '/scenes/couple-glow.jpg', characterId: 'jace',
        narration: ['The crew returns to find you both asleep on the stage, guitar between you, one stage light still burning. Nobody says anything. Someone turns the light off.'],
        ending: { id: 'unplugged', title: 'Unplugged', subtitle: 'He let you hear the unfinished part.', description: 'The song takes another year to finish. He plays it for you first. By then, you know the difference between a person who wants an audience and a person who wants to be heard.', tone: 'tender' },
      },
      je2: {
        id: 'je2', chapter: 'Ending', title: 'Encore, With You', location: 'The Midnight Set · stage',
        image: '/scenes/couple-glow.jpg', characterId: 'jace',
        narration: ['You do not know the words. He does not care. The harmony is awful and he is laughing by the second chorus, really laughing, the kind that makes the empty room feel full.'],
        ending: { id: 'encore-with-you', title: 'Encore, With You', subtitle: 'Two people, one microphone, no audience.', description: 'He puts a rough recording on his phone. Months later, at a real show, he introduces the last song and asks you to come up. You still do not know the words. You do it anyway.', tone: 'electric' },
      },
      je3: {
        id: 'je3', chapter: 'Ending', title: 'Silence Between Songs', location: 'Outside the venue · 2:31am',
        image: '/scenes/city-night.jpg', characterId: 'jace',
        narration: ['You get halfway down the street before the guitar starts again, amplified just enough to follow you.', 'He is not playing the unfinished song. He is playing the one you said was terrible.'],
        ending: { id: 'silence-between-songs', title: 'Silence Between Songs', subtitle: 'He played the bad verse anyway.', description: 'Three days later, a demo arrives with no message. The bad verse is gone. In its place is a line that sounds suspiciously like something you once said.', tone: 'bittersweet' },
      },
    },
  },
]

export const datingStoryByCharacter = (characterId: string) => datingStories.find((story) => story.characterId === characterId)
