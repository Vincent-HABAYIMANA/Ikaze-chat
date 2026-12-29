import { useState } from 'react'
import { useChat } from '../hooks/useChat'
import ChatHeader from './ChatHeader'
import MessageInput from './MessageInput'
import MessageList from './MessageList'
import OnlineUsers from './OnlineUsers'

export default function ChatRoom({ user, onChangeName }) {
  const chat = useChat(user)
  const [showPeople, setShowPeople] = useState(false) // only used on phones

  return (
    <div className="flex h-dvh overflow-hidden">
      <OnlineUsers
        people={chat.onlineUsers}
        user={user}
        open={showPeople}
        onClose={() => setShowPeople(false)}
        onChangeName={onChangeName}
      />
      <main className="flex min-w-0 flex-1 flex-col">
        <ChatHeader
          status={chat.status}
          onlineCount={chat.onlineUsers.length}
          onShowPeople={() => setShowPeople(true)}
        />
        <MessageList
          messages={chat.messages}
          loadState={chat.loadState}
          userId={user.id}
          onRetry={chat.retryMessage}
          onReload={chat.reload}
        />
        <MessageInput onSend={chat.sendMessage} />
      </main>
    </div>
  )
}
