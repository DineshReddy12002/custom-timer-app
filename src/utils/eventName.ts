import { MAX_EVENT_NAME_LENGTH } from './constants'

/** Trim and cap event name length for storage and display */
export function normalizeEventName(raw: string): string {
  return raw.trim().slice(0, MAX_EVENT_NAME_LENGTH)
}

export function hasEventName(name: string): boolean {
  return normalizeEventName(name).length > 0
}
