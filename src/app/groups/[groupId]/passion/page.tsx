import { TripPassion } from '@/app/groups/[groupId]/passion/page.client'
import { getTranslations } from 'next-intl/server'

export async function generateMetadata() {
  const t = await getTranslations('Passion')

  return {
    title: t('title'),
  }
}

export default async function PassionPage({
  params,
}: {
  params: Promise<{ groupId: string }>
}) {
  const { groupId } = await params
  return <TripPassion groupId={groupId} />
}
