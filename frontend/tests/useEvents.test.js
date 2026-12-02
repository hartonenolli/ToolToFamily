/** @vitest-environment jsdom */

import {
  renderHook,
  waitFor,
  cleanup,
} from '@testing-library/react'

import {
  describe,
  test,
  expect,
  vi,
  afterEach,
  beforeEach,
} from 'vitest'

import { useEvents } from '../src/hooks/useEvents'
import { fetchEvents } from '../src/requests'

vi.mock('../src/requests', () => ({
  fetchEvents: vi.fn(),
}))

const mockEvents = [
  {
    id: 'test-event-1',
    title: 'Family dinner',
    start: '2025-06-15T18:00:00',
    end: '2025-06-15T20:00:00',
    location: 'Home',
  },
  {
    id: 'test-event-2',
    title: 'Park visit',
    start: '2025-06-21T12:00:00',
    end: '2025-06-21T14:00:00',
    location: 'City Park',
  },
]

describe('useEvents', () => {
  beforeEach(() => {
    fetchEvents.mockResolvedValue(mockEvents)
  })

  afterEach(() => {
    cleanup()
    vi.clearAllMocks()
  })

  test('returns an empty array initially', () => {
    const { result } = renderHook(() => useEvents())

    expect(result.current[0]).toEqual([])
  })

  test('fetches and returns events', async () => {
    const { result } = renderHook(() => useEvents())

    await waitFor(() => {
      expect(result.current[0]).toHaveLength(2)
    })

    expect(fetchEvents).toHaveBeenCalledTimes(1)
    expect(result.current[0][0].title).toBe('Family dinner')
    expect(result.current[0][1].title).toBe('Park visit')
  })

  test('converts start and end dates to Date objects', async () => {
    const { result } = renderHook(() => useEvents())

    await waitFor(() => {
      expect(result.current[0]).toHaveLength(2)
    })

    const event = result.current[0][0]

    expect(event.start).toBeInstanceOf(Date)
    expect(event.end).toBeInstanceOf(Date)
  })
})