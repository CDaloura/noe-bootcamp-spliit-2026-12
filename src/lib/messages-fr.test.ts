import en from '../../messages/en-US.json'
import fr from '../../messages/fr-FR.json'

describe('fr-FR messages', () => {
  it('translates every string of the global balance card', () => {
    const enKeys = Object.keys(en.Groups.GlobalBalance).sort()
    const frBlock = (fr.Groups as Record<string, unknown>).GlobalBalance as
      Record<string, string> | undefined

    expect(Object.keys(frBlock ?? {}).sort()).toEqual(enKeys)
    for (const key of enKeys) {
      expect(frBlock?.[key]).not.toEqual(
        en.Groups.GlobalBalance[key as keyof typeof en.Groups.GlobalBalance],
      )
    }
  })
})
