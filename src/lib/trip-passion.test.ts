import { existsSync } from 'node:fs'
import { join } from 'node:path'
import en from '../../messages/en-US.json'
import fr from '../../messages/fr-FR.json'
import {
  destinations,
  emptyTripChoice,
  moodIds,
  parseTripChoice,
  passionIds,
  rankDestinations,
} from './trip-passion'

describe('destination catalogue', () => {
  it('has one destination per mood for every passion', () => {
    for (const passion of passionIds) {
      const moods = destinations
        .filter((d) => d.passion === passion)
        .map((d) => d.mood)
      expect(moods.sort()).toEqual([...moodIds].sort())
    }
  })

  it('ships a photo for every destination', () => {
    for (const { photo } of destinations) {
      expect(existsSync(join(process.cwd(), 'public', photo.src))).toBe(true)
    }
  })

  it.each([
    ['en-US', en],
    ['fr-FR', fr],
  ])('is fully named in %s', (_, messages) => {
    expect(Object.keys(messages.Passion.destinations).sort()).toEqual(
      destinations.map((d) => d.id).sort(),
    )
  })
})

describe('rankDestinations', () => {
  it('puts the destination matching the mood first', () => {
    expect(rankDestinations('reading', 'quiet').map((d) => d.id)).toEqual([
      'montolieu',
      'edinburgh',
      'hay-on-wye',
    ])
  })
})

describe('parseTripChoice', () => {
  it('reads a stored choice', () => {
    const choice = {
      passion: 'reading',
      mood: 'quiet',
      destinationId: 'montolieu',
    }
    expect(parseTripChoice(JSON.stringify(choice))).toEqual(choice)
  })

  it.each([null, 'not json', 'null', '42'])('falls back on %s', (raw) => {
    expect(parseTripChoice(raw)).toEqual(emptyTripChoice)
  })

  it('drops a destination that does not belong to the passion', () => {
    const raw = JSON.stringify({ passion: 'surf', destinationId: 'montolieu' })
    expect(parseTripChoice(raw)).toEqual({
      passion: 'surf',
      mood: 'lively',
      destinationId: null,
    })
  })
})
