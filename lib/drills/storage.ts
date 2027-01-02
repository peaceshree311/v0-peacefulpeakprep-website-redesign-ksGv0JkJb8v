'use client'

import { useSyncExternalStore } from 'react'
import { EMPTY_STORE, type AvatarConfig, type DrillStore, type NavigatorProfile } from '@/lib/drills/types'

const KEY = 'pp-drills-v1'
const EVENT = 'pp-drills-change'

let cachedRaw: string | null | undefined
let cachedValue: DrillStore = EMPTY_STORE

function parse(raw: string | null): DrillStore {
  if (!raw) return EMPTY_STORE
  try {
    const data = JSON.parse(raw) as Partial<DrillStore>
    return {
      avatar: data.avatar ?? null,
      profile: data.profile ?? null,
      points: typeof data.points === 'number' ? data.points : 0,
      badges: data.badges && typeof data.badges === 'object' ? data.badges : {},
      situations: Array.isArray(data.situations) ? data.situations.slice(0, 5) : [],
    }
  } catch {
    return EMPTY_STORE
  }
}

function read(): DrillStore {
  if (typeof window === 'undefined') return EMPTY_STORE
  let raw: string | null = null
  try {
    raw = window.localStorage.getItem(KEY)
  } catch {
    return cachedValue
  }
  if (raw !== cachedRaw) {
    cachedRaw = raw
    cachedValue = parse(raw)
  }
  return cachedValue
}

function write(next: DrillStore) {
  try {
    window.localStorage.setItem(KEY, JSON.stringify(next))
  } catch {
    cachedValue = next
    cachedRaw = undefined
  }
  window.dispatchEvent(new Event(EVENT))
}

function subscribe(listener: () => void) {
  window.addEventListener(EVENT, listener)
  window.addEventListener('storage', listener)
  return () => {
    window.removeEventListener(EVENT, listener)
    window.removeEventListener('storage', listener)
  }
}

export function useDrillStore(): DrillStore {
  return useSyncExternalStore(subscribe, read, () => EMPTY_STORE)
}

export function useStoreHydrated(): boolean {
  return useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  )
}

export function saveAvatar(avatar: AvatarConfig, profile: NavigatorProfile | null) {
  write({ ...read(), avatar, profile })
}

export function recordRun(scenarioId: string, score: number) {
  const current = read()
  const previous = current.badges[scenarioId]
  write({
    ...current,
    points: current.points + score,
    badges: {
      ...current.badges,
      [scenarioId]: {
        best: Math.max(previous?.best ?? 0, score),
        runs: (previous?.runs ?? 0) + 1,
        earnedAt: previous?.earnedAt ?? new Date().toISOString(),
      },
    },
  })
}

export function saveSituation(text: string) {
  const current = read()
  const trimmed = text.trim()
  if (!trimmed) return
  const rest = current.situations.filter((item) => item.text !== trimmed)
  write({
    ...current,
    situations: [{ text: trimmed, savedAt: new Date().toISOString() }, ...rest].slice(0, 5),
  })
}

export function clearAllDrillData() {
  try {
    window.localStorage.removeItem(KEY)
  } catch {
    // Storage may be unavailable; the in-memory view still resets below.
  }
  cachedRaw = undefined
  cachedValue = EMPTY_STORE
  window.dispatchEvent(new Event(EVENT))
}
