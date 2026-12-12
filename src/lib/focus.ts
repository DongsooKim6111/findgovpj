// 관심 분야(물류자동화장비 · OHT) 관련 항목을 골라내는 규칙이에요.
// 과제 제목에 아래 키워드가 들어 있거나, notices.ts에서 과제에 focus: true를 직접 넣으면 관련 항목으로 봐요.
// 키워드를 바꾸면 모든 공고에 바로 반영돼요.

import type { Notice, NoticeTask } from '../data/notices'

export const FOCUS_NAME = '물류자동화 · OHT'

export const FOCUS_KEYWORDS = [
  'OHT',
  'Overhead Hoist',
  '오버헤드',
  '호이스트',
  '천장 반송',
  '천장반송',
  '반송',
  'AMHS',
  '스토커',
  '물류자동화',
  '물류 자동화',
  '물류',
  '이송',
  'AGV',
  'AMR',
  '무인운반',
  '자동창고',
]

export function isFocusText(text: string) {
  const t = text.toLowerCase()
  return FOCUS_KEYWORDS.some((k) => t.includes(k.toLowerCase()))
}

export function isFocusTask(task: NoticeTask) {
  if (task.focus !== undefined) return task.focus
  return isFocusText(task.title)
}

export function focusTasks(notice: Notice) {
  return notice.tasks.filter(isFocusTask)
}

export function isFocusNotice(notice: Notice) {
  return isFocusText(notice.title) || focusTasks(notice).length > 0
}
