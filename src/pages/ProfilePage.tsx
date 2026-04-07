import UserProfileManager from '../components/UserProfileManager'
import { useMainLayoutContext } from '../hooks/useMainLayoutContext'

function ProfilePage() {
  const { setContactProfile } = useMainLayoutContext()

  return <UserProfileManager onProfileSaved={setContactProfile} />
}

export default ProfilePage
