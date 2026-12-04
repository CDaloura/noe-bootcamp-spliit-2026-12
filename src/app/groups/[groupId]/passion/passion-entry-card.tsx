'use client'

import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Compass } from 'lucide-react'
import { useTranslations } from 'next-intl'
import Link from 'next/link'

export function PassionEntryCard({ groupId }: { groupId: string }) {
  const t = useTranslations('Passion')

  return (
    <Card className="mb-4">
      <CardHeader>
        <CardTitle>{t('entry.title')}</CardTitle>
        <CardDescription>{t('entry.description')}</CardDescription>
      </CardHeader>
      <CardContent>
        <Button asChild className="h-11 gap-2">
          <Link href={`/groups/${groupId}/passion`}>
            <Compass className="h-4 w-4" aria-hidden="true" />
            {t('entry.cta')}
          </Link>
        </Button>
      </CardContent>
    </Card>
  )
}
