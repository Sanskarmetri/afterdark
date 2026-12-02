import { secretDesiresStory } from '../../data/stories'
import StoryPlayer from '../../components/StoryPlayer'

export default function SecretDesires() {
  return <StoryPlayer story={secretDesiresStory} backTo="/after-hours" backLabel="After Hours" />
}
