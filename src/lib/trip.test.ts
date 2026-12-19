import { describe, expect, it } from 'vitest'
import { dayNote, formatMinutes } from './dates'
import { earliestLeave, getTiming, leaveSlots, suggestLeave } from './trip'

const at = (time: string) => new Date(`2026-12-19T${time}:00`)

describe('getTiming', () => {
  it('works back from the leaving time', () => {
    const timing = getTiming(at('18:52'), at('20:30'))
    expect(timing.arrivesAt).toEqual(at('19:52'))
    expect(timing.orderBy).toEqual(at('19:15'))
    expect(timing).toMatchObject({ minutesToDress: 38, minutesToOrder: 23, status: 'ready' })
  })
  it('needs 15 minutes to dress before it says you are ready', () => {
    expect(getTiming(at('18:00'), at('19:15')).status).toBe('ready')
    expect(getTiming(at('18:00'), at('19:14')).status).toBe('tight')
    expect(getTiming(at('18:00'), at('19:00')).status).toBe('tight')
    expect(getTiming(at('18:00'), at('18:59')).status).toBe('late')
  })
  it('keeps the door on the line even when it is too late', () => {
    expect(getTiming(at('18:00'), at('20:00')).doorPosition).toBe(0.5)
    expect(getTiming(at('18:00'), at('18:10')).doorPosition).toBe(1)
  })
  it('works across midnight', () => {
    const timing = getTiming(at('23:30'), new Date('2026-12-20T01:15:00'))
    expect(timing).toMatchObject({ minutesToDress: 45, status: 'ready' })
  })
})

describe('leaving times', () => {
  it('always suggests one that works', () => {
    for (const time of ['00:00', '09:07', '18:52', '23:59']) {
      expect(getTiming(at(time), suggestLeave(at(time))).status).toBe('ready')
      expect(getTiming(at(time), earliestLeave(at(time))).status).toBe('ready')
    }
  })
  it('offers quarter hours, and includes the suggested one', () => {
    const slots = leaveSlots(at('18:52'))
    expect(slots[0]).toEqual(at('19:30'))
    expect(slots.every((slot) => slot.getMinutes() % 15 === 0)).toBe(true)
    expect(slots).toContainEqual(suggestLeave(at('18:52')))
  })
  it('covers a full day, whatever the time is now', () => {
    for (const time of ['00:57', '10:00', '18:52']) {
      const hours = new Set(leaveSlots(at(time)).map((slot) => slot.getHours()))
      expect(hours.size).toBe(24)
    }
    expect(leaveSlots(at('10:00'))).toContainEqual(at('20:30'))
  })
})

it('says tomorrow only when it is', () => {
  expect(dayNote(at('20:30'), at('10:00'))).toBe('')
  expect(dayNote(new Date('2026-12-20T11:30:00'), at('21:05'))).toBe(' tomorrow')
})

it('writes minutes the way people say them', () => {
  expect(formatMinutes(1)).toBe('1 minute')
  expect(formatMinutes(0)).toBe('0 minutes')
  expect(formatMinutes(60)).toBe('1 hour')
  expect(formatMinutes(125)).toBe('2 hours 5 minutes')
})
