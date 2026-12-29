import { useCallback, useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'
import { createId } from '../lib/user'
import { HISTORY_SIZE } from '../config'

// Adds new messages to the list: no duplicates, oldest first.
function mergeMessages(oldList, newList) {
  const byId = new Map(oldList.map((message) => [message.id, message]))
  newList.forEach((message) => byId.set(message.id, message))
  return [...byId.values()].sort((a, b) => new Date(a.created_at) - new Date(b.created_at))
}

// All the real-time work is in this hook. Components only show the result.
export function useChat(user) {
  const [messages, setMessages] = useState([])
  const [onlineUsers, setOnlineUsers] = useState([])
  const [status, setStatus] = useState('connecting') // connecting | online | reconnecting
  const [loadState, setLoadState] = useState('loading') // loading | ready | error

  // Gets the latest messages from the database.
  const loadMessages = useCallback(async () => {
    const { data, error } = await supabase
      .from('messages')
      .select('id, created_at, sender_id, username, content')
      .order('created_at', { ascending: false })
      .limit(HISTORY_SIZE)

    if (error) {
      console.error('Could not load messages:', error.message)
      setLoadState((state) => (state === 'ready' ? state : 'error'))
      return
    }
    setMessages((list) => mergeMessages(list, data))
    setLoadState('ready')
  }, [])

  useEffect(() => {
    let active = true

    const channel = supabase.channel('public-room', {
      config: { presence: { key: user.id } },
    })

    channel
      // 1. Someone sent a message
      .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'messages' }, (change) =>
        setMessages((list) => mergeMessages(list, [change.new])),
      )
      // 2. Someone came online or left
      .on('presence', { event: 'sync' }, () => {
        const people = Object.entries(channel.presenceState()).map(([id, tabs]) => ({
          id,
          name: tabs.at(-1).name,
        }))
        setOnlineUsers(people.sort((a, b) => a.name.localeCompare(b.name)))
      })
      // 3. Live updates are ready. Load again so we do not miss a message.
      .on('system', {}, (event) => {
        if (event.extension === 'postgres_changes' && event.status === 'ok') loadMessages()
      })
      // This also runs again after the internet comes back.
      .subscribe((state) => {
        if (!active) return
        if (state === 'SUBSCRIBED') {
          setStatus('online')
          channel.track({ name: user.name })
          loadMessages()
        } else {
          setStatus('reconnecting')
        }
      })

    // Phones pause hidden pages. Catch up when the user returns.
    const catchUp = () => {
      if (document.visibilityState === 'visible') loadMessages()
    }
    document.addEventListener('visibilitychange', catchUp)
    window.addEventListener('online', catchUp)
    loadMessages()

    return () => {
      active = false
      document.removeEventListener('visibilitychange', catchUp)
      window.removeEventListener('online', catchUp)
      supabase.removeChannel(channel)
    }
  }, [user.id, user.name, loadMessages])

  // Saves one message. Supabase then sends it to everyone.
  const deliver = useCallback(async (message) => {
    // Show it on our screen immediately
    setMessages((list) => mergeMessages(list, [{ ...message, state: 'sending' }]))

    const { error } = await supabase.from('messages').insert({
      id: message.id,
      sender_id: message.sender_id,
      username: message.username,
      content: message.content,
    })

    // 23505 = this message is already saved, so it is not a real problem
    const failed = error && error.code !== '23505'
    if (failed) console.error('Could not send message:', error.message)

    setMessages((list) =>
      list.map((item) =>
        // If "state" is already gone, the live copy arrived first
        item.id === message.id && item.state
          ? { ...item, state: failed ? 'failed' : undefined }
          : item,
      ),
    )
  }, [])

  const sendMessage = (content) =>
    deliver({
      id: createId(),
      created_at: new Date().toISOString(),
      sender_id: user.id,
      username: user.name,
      content,
    })

  return { messages, onlineUsers, status, loadState, sendMessage, retryMessage: deliver, reload: loadMessages }
}
