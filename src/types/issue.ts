export type Priority = 'low' | 'medium' | 'high'
export type Status = 'backlog' | 'in_progress' | 'done'

export interface Issue {
  id: string
  title: string
  status: Status
  priority: Priority
  createdAt: string
}
