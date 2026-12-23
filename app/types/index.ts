export type AvatarKey = 'jack' | 'viking' | 'ramie' | 'sarah' | 'michael' | 'me'
export type ChannelIcon = 'compass' | 'clover' | 'bolt' | 'heart' | 'hash'
export type TabKey = 'conversation' | 'team' | 'docs' | 'meetings' | 'projects'

export interface User {
  id: string
  name: string
  avatar: AvatarKey
  role: string
  email: string
  online: boolean
  status?: string
}

export interface Conversation {
  id: string
  name: string
  kind: 'channel' | 'dm'
  icon?: ChannelIcon
  userId?: string
  memberIds: string[]
  favorite: boolean
  unread: number
}

export interface FileItem { id: string, name: string, meta: string }
export interface Reaction { emoji: string, userIds: string[] }
export interface MeetingRef { title: string, date: string, time: string }
export interface Reply { id: string, userId: string, time: string, text: string }

export interface Message {
  id: string
  type: 'text' | 'call' | 'divider'
  userId: string
  time: string
  text: string
  meeting?: MeetingRef
  files?: FileItem[]
  code?: string
  replies?: Reply[]
  unreadReplies?: number
  reactions?: Reaction[]
  participants?: string[]
  participantAvatars?: AvatarKey[]
  edited?: boolean
}

export type TaskStatus = 'todo' | 'progress' | 'review' | 'done'
export interface Task {
  id: string
  title: string
  status: TaskStatus
  label: string
  assigneeId: string
  due: string
  conversationId: string
}

export interface DocItem {
  id: string
  kind: 'doc' | 'note'
  title: string
  body: string
  updated: string
  authorId: string
  conversationId?: string
}

export interface CalendarEvent {
  id: string
  title: string
  date: string
  start: string
  end: string
  color: 'violet' | 'blue' | 'green' | 'orange'
  conversationId: string
}

export interface NotificationItem {
  id: string
  userId: string
  text: string
  target: string
  time: string
  read: boolean
  kind: 'mention' | 'activity'
  archived: boolean
  to: string
}

export interface Integration { id: string, name: string, description: string, color: string, connected: boolean }
export interface AiMessage { id: string, from: 'me' | 'ai', text: string }
