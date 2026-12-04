'use client'

import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import {
  Destination,
  emptyTripChoice,
  moodIds,
  parseTripChoice,
  PassionId,
  passionIds,
  rankDestinations,
  TripChoice,
  tripChoiceKey,
} from '@/lib/trip-passion'
import { cn } from '@/lib/utils'
import { BookOpen, Check, Mountain, UtensilsCrossed, Waves } from 'lucide-react'
import { useTranslations } from 'next-intl'
import Image from 'next/image'
import { useEffect, useState } from 'react'

const passionIcons = {
  reading: BookOpen,
  food: UtensilsCrossed,
  hiking: Mountain,
  surf: Waves,
} satisfies Record<PassionId, unknown>

const enter =
  'animate-in fade-in slide-in-from-bottom-4 fill-mode-both duration-500 motion-reduce:animate-none'

function useTripChoice(groupId: string) {
  const [choice, setChoice] = useState<TripChoice>(emptyTripChoice)

  useEffect(() => {
    try {
      setChoice(parseTripChoice(localStorage.getItem(tripChoiceKey(groupId))))
    } catch {
      // Storage can be blocked: the page then just starts empty.
    }
  }, [groupId])

  const update = (changes: Partial<TripChoice>) => {
    const next = { ...choice, ...changes }
    setChoice(next)
    try {
      localStorage.setItem(tripChoiceKey(groupId), JSON.stringify(next))
    } catch {
      // Same: the choice lasts as long as the page does.
    }
  }

  return [choice, update] as const
}

export function TripPassion({ groupId }: { groupId: string }) {
  const t = useTranslations('Passion')
  const [choice, update] = useTripChoice(groupId)
  const { passion, mood, destinationId } = choice
  const ChosenIcon = passion ? passionIcons[passion] : null

  return (
    <>
      <Card className="mb-4">
        <CardHeader>
          <CardTitle>{t('title')}</CardTitle>
          <CardDescription>{t('description')}</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {passionIds.map((id) => {
              const Icon = passionIcons[id]
              return (
                <Button
                  key={id}
                  variant={passion === id ? 'default' : 'outline'}
                  className="h-auto min-h-11 gap-2 py-3"
                  aria-pressed={passion === id}
                  onClick={() => {
                    if (passion !== id)
                      update({ passion: id, destinationId: null })
                  }}
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                  {t(`passions.${id}.label`)}
                </Button>
              )
            })}
          </div>
          <div aria-live="polite">
            {passion && ChosenIcon && (
              <div
                key={passion}
                className="flex animate-stamp flex-col items-center gap-2 rounded-lg border-2 border-dashed border-primary p-4 text-center motion-reduce:animate-none"
              >
                <ChosenIcon
                  className="h-12 w-12 text-primary"
                  aria-hidden="true"
                />
                <p className="text-xl font-bold">
                  {t(`passions.${passion}.label`)}
                </p>
                <p className="text-sm text-muted-foreground">
                  {t(`passions.${passion}.why`)}
                </p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {passion && (
        <Card className="mb-4">
          <CardHeader>
            <CardTitle>{t('next.title')}</CardTitle>
            <CardDescription>{t('next.description')}</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
            <div
              role="group"
              aria-label={t('moodLabel')}
              className="flex gap-2"
            >
              {moodIds.map((id) => (
                <Button
                  key={id}
                  variant={mood === id ? 'default' : 'outline'}
                  className="h-11 flex-1 rounded-full"
                  aria-pressed={mood === id}
                  onClick={() => update({ mood: id })}
                >
                  {t(`moods.${id}`)}
                </Button>
              ))}
            </div>
            <ul className="grid gap-3 sm:grid-cols-2">
              {rankDestinations(passion, mood).map((destination, index) => (
                <DestinationCard
                  key={`${destination.id}-${index === 0}`}
                  destination={destination}
                  featured={index === 0}
                  picked={destinationId === destination.id}
                  onPick={() =>
                    update({
                      destinationId:
                        destinationId === destination.id
                          ? null
                          : destination.id,
                    })
                  }
                />
              ))}
            </ul>
            <p className="text-sm text-muted-foreground">{t('deviceOnly')}</p>
          </CardContent>
        </Card>
      )}
    </>
  )
}

function DestinationCard({
  destination: { id, photo },
  featured,
  picked,
  onPick,
}: {
  destination: Destination
  featured: boolean
  picked: boolean
  onPick: () => void
}) {
  const t = useTranslations('Passion')
  const name = t(`destinations.${id}.name` as 'destinations.montolieu.name')

  return (
    <li
      className={cn(
        'flex flex-col overflow-hidden rounded-lg border-2',
        picked && 'border-primary',
        featured && 'sm:col-span-2',
        enter,
      )}
    >
      <div
        className={cn(
          'relative overflow-hidden bg-muted',
          featured ? 'aspect-video' : 'aspect-[2/1]',
        )}
      >
        <Image
          src={photo.src}
          alt={name}
          fill
          sizes="(min-width: 640px) 640px, 100vw"
          priority={featured}
          className="animate-kenburns object-cover motion-reduce:animate-none"
        />
        <a
          href={photo.sourceUrl}
          target="_blank"
          rel="noreferrer"
          className="absolute bottom-1 right-1 rounded bg-black/70 px-1.5 py-1 text-xs text-white underline-offset-2 hover:underline"
        >
          {t('photoCredit', { author: photo.author, license: photo.license })}
        </a>
      </div>
      <div className="flex flex-1 flex-col gap-2 p-3">
        <h3 className={cn('font-semibold', featured && 'text-xl')}>{name}</h3>
        <p className="flex-1 text-sm text-muted-foreground">
          {t(`destinations.${id}.hook` as 'destinations.montolieu.hook')}
        </p>
        <Button
          variant={picked ? 'default' : 'secondary'}
          className="h-11 gap-2"
          aria-pressed={picked}
          aria-label={t(picked ? 'picked' : 'pick', { name })}
          onClick={onPick}
        >
          {picked && <Check className="h-4 w-4" aria-hidden="true" />}
          {t(picked ? 'pickedShort' : 'pickShort')}
        </Button>
      </div>
    </li>
  )
}
