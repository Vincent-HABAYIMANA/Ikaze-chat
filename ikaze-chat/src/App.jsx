import { useState } from 'react'
import ChatRoom from './components/ChatRoom'
import JoinScreen from './components/JoinScreen'
import SetupNotice from './components/SetupNotice'
import { isConfigured } from './lib/supabase'
import { createId, loadUser, saveUser } from './lib/user'

export default function App() {
  const [user, setUser] = useState(loadUser)
  const [joined, setJoined] = useState(Boolean(user?.name))

  function handleJoin(name) {
    const newUser = { id: user?.id ?? createId(), name }
    saveUser(newUser)
    setUser(newUser)
    setJoined(true)
  }

  if (!isConfigured) return <SetupNotice />
  if (!joined) return <JoinScreen initialName={user?.name ?? ''} onJoin={handleJoin} />
  return <ChatRoom user={user} onChangeName={() => setJoined(false)} />
}
