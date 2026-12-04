/**
 * "Trip passion": what a group likes doing together, and where that could take
 * them next. A fixed catalogue, no database: the choice is kept in the browser.
 */

export const passionIds = ['reading', 'food', 'hiking', 'surf'] as const
export type PassionId = (typeof passionIds)[number]

export const moodIds = ['lively', 'nature', 'quiet'] as const
export type MoodId = (typeof moodIds)[number]

export type Destination = {
  id: string
  passion: PassionId
  mood: MoodId
  photo: {
    src: string
    author: string
    license: string
    sourceUrl: string
  }
}

function destination(
  id: string,
  passion: PassionId,
  mood: MoodId,
  author: string,
  license: string,
  commonsFile: string,
): Destination {
  return {
    id,
    passion,
    mood,
    photo: {
      src: `/passion/${id}.jpg`,
      author,
      license,
      sourceUrl: `https://commons.wikimedia.org/wiki/File:${commonsFile}`,
    },
  }
}

export const destinations: Destination[] = [
  destination(
    'edinburgh',
    'reading',
    'lively',
    'Giuseppe Milo',
    'CC BY 3.0',
    'View_Of_Edinburgh_From_Calton_Hill_Scotland_United_Kingdom_%28104800359%29.jpeg',
  ),
  destination(
    'hay-on-wye',
    'reading',
    'nature',
    'Philip Pankhurst',
    'CC BY-SA 2.0',
    'Booth%27s_Bookshop,_Lion_Street,_Hay-on-Wye_-_geograph.org.uk_-_2619469.jpg',
  ),
  destination(
    'montolieu',
    'reading',
    'quiet',
    'FrDr',
    'CC BY-SA 4.0',
    'Montolieu_2026_03.jpg',
  ),
  destination(
    'palermo',
    'food',
    'lively',
    'Alessandro Cataldo',
    'CC BY-SA 3.0',
    'Ballar%C3%B2_Palermo.JPG',
  ),
  destination(
    'san-sebastian',
    'food',
    'nature',
    'Phillip Maiwald',
    'CC BY-SA 3.0',
    'San_Sebastian_Bay_Panorama.jpg',
  ),
  destination(
    'bologna',
    'food',
    'quiet',
    'Armin Kleiner',
    'CC BY-SA 4.0',
    'Bologna,_panorama_%28W%29.jpg',
  ),
  destination(
    'corsica',
    'hiking',
    'lively',
    'Davric',
    'CC BY-SA 4.0',
    'Corse_GR20_Lac_de_Melo_et_Capitello.jpg',
  ),
  destination(
    'madeira',
    'hiking',
    'nature',
    'Mike Finn',
    'CC BY 2.0',
    'Madeira_-_Levada_das_25_Fontes_%2823997682723%29.jpg',
  ),
  destination(
    'dolomites',
    'hiking',
    'quiet',
    'Wolfgang Moroder',
    'CC BY-SA 3.0',
    'Drei_Zinnen_Tre_Cime_di_Lavaredo_Dolomites.jpg',
  ),
  destination(
    'ericeira',
    'surf',
    'lively',
    'GualdimG',
    'CC BY-SA 4.0',
    'Praia_dos_Pescadores_Ericeira_01.jpg',
  ),
  destination(
    'hossegor',
    'surf',
    'nature',
    'Remi Jouan',
    'CC BY-SA 3.0',
    'Hossegor_plage.jpg',
  ),
  destination(
    'taghazout',
    'surf',
    'quiet',
    'Elyassini yassine',
    'CC BY-SA 4.0',
    'Taghazout_beach_sunset.jpg',
  ),
]

/** The destinations of a passion, the one matching the mood first. */
export function rankDestinations(passion: PassionId, mood: MoodId) {
  const matching = destinations.filter((d) => d.passion === passion)
  return [
    ...matching.filter((d) => d.mood === mood),
    ...matching.filter((d) => d.mood !== mood),
  ]
}

export type TripChoice = {
  passion: PassionId | null
  mood: MoodId
  destinationId: string | null
}

export const emptyTripChoice: TripChoice = {
  passion: null,
  mood: 'lively',
  destinationId: null,
}

export const tripChoiceKey = (groupId: string) => `${groupId}-tripPassion`

/** Reads a stored choice, dropping anything the catalogue no longer knows. */
export function parseTripChoice(raw: string | null): TripChoice {
  let stored: Partial<Record<keyof TripChoice, unknown>>
  try {
    stored = JSON.parse(raw ?? '{}') ?? {}
  } catch {
    return emptyTripChoice
  }

  const passion = passionIds.find((id) => id === stored.passion) ?? null
  const mood = moodIds.find((id) => id === stored.mood) ?? emptyTripChoice.mood
  const destinationId =
    destinations.find(
      (d) => d.id === stored.destinationId && d.passion === passion,
    )?.id ?? null

  return { passion, mood, destinationId }
}
