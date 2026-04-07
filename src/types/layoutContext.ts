import type { Dispatch, SetStateAction } from 'react'
import type { UserProfile } from '../lib/userProfileStorage'

export type MainLayoutContextValue = {
  contactProfile: UserProfile
  setContactProfile: Dispatch<SetStateAction<UserProfile>>
}
