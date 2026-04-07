import Contact from '../components/Contact'
import { useMainLayoutContext } from '../hooks/useMainLayoutContext'

function ContactPage() {
  const { contactProfile } = useMainLayoutContext()

  return (
    <Contact
      email={contactProfile.email.trim() || undefined}
      githubUrl={contactProfile.github.trim() || undefined}
    />
  )
}

export default ContactPage
