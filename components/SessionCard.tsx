'use client'

import { Session, AxeThematique } from '@/types'

interface Props {
  session: Session
}

const axeConfig: Record<AxeThematique, { bg: string; text: string; label: string }> = {
  data:    { bg: 'bg-[#EEEDFE]', text: 'text-[#3C3489]', label: 'Culture Data & IA' },
  digital: { bg: 'bg-[#E6F1FB]', text: 'text-[#0C447C]', label: 'Outils digitaux' },
  tech:    { bg: 'bg-[#FAECE7]', text: 'text-[#712B13]', label: 'Compétences techniques' },
}

export default function SessionCard({ session }: Props) {
  const axe = axeConfig[session.axe]
  const urgent = session.places <= 5

  return (
    <div className="bg-white rounded-xl border border-gray-100 p-4 flex gap-4 shadow-sm">
      <div className="bg-orange rounded-lg w-14 h-14 flex flex-col items-center justify-center shrink-0 text-white">
        <span className="text-xl font-bold leading-none">{session.date}</span>
        <span className="text-xs uppercase leading-tight">{session.mois}</span>
      </div>

      <div className="flex-1 min-w-0">
        <span className={`inline-block px-2 py-0.5 rounded text-xs font-medium mb-2 ${axe.bg} ${axe.text}`}>
          {axe.label}
        </span>

        <h3 className="text-navy font-semibold text-base leading-snug mb-2">
          {session.titre}
        </h3>

        <p className="text-secondary text-xs mb-2">
          {session.duree} &middot; {session.format} &middot; {session.lieu} &middot; {session.formateur}
        </p>

        <p className="text-xs mb-3">
          <span className={`font-medium ${urgent ? 'text-[#712B13]' : 'text-teal'}`}>
            {session.places} place{session.places > 1 ? 's' : ''} restante{session.places > 1 ? 's' : ''}
          </span>
          <span className="text-secondary"> sur {session.placesMax}</span>
        </p>

        <div className="flex gap-2">
          <button
            onClick={() => console.log('Détails', session.id)}
            className="px-3 py-1.5 text-xs font-medium border border-navy text-navy rounded-lg hover:bg-navy hover:text-white transition-colors"
          >
            Détails
          </button>
          <button
            onClick={() => console.log('Inscription', session.id)}
            className="px-3 py-1.5 text-xs font-medium bg-orange text-white rounded-lg hover:opacity-90 transition-opacity"
          >
            M&apos;inscrire
          </button>
        </div>
      </div>
    </div>
  )
}
