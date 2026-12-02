export type Achievement = {
  id: string
  title: string
  description: string
  mark: string
}

export const achievements: Achievement[] = [
  {
    id: 'first-night',
    title: 'First Night',
    description: 'Open your first After Hours story.',
    mark: '01',
  },
  {
    id: 'first-ending',
    title: 'One More Chapter',
    description: 'Reach any story ending.',
    mark: '02',
  },
  {
    id: 'dating-heart',
    title: 'Heart on the Line',
    description: 'Complete a Dating Simulator route.',
    mark: '03',
  },
  {
    id: 'secret-keeper',
    title: 'Secret Keeper',
    description: 'Uncover an ending in Secret Desires.',
    mark: '04',
  },
  {
    id: 'realm-walker',
    title: 'Realm Walker',
    description: 'Finish a Fantasy Romance route.',
    mark: '05',
  },
  {
    id: 'midnight-regular',
    title: 'Midnight Regular',
    description: 'Complete a Midnight Stories tale.',
    mark: '06',
  },
  {
    id: 'companion-bond',
    title: 'Real Chemistry',
    description: 'Send 10 messages to a Virtual Companion.',
    mark: '07',
  },
  {
    id: 'collector',
    title: 'The Collector',
    description: 'Favourite three characters.',
    mark: '08',
  },
  {
    id: 'fashion-icon',
    title: 'Fashion Icon',
    description: 'Unlock and wear a premium outfit.',
    mark: '09',
  },
  {
    id: 'polyamorous-reader',
    title: 'Many Lives',
    description: 'Complete stories in three different After Hours games.',
    mark: '10',
  },
]

export const achievementById = (id: string) => achievements.find((achievement) => achievement.id === id)
