import { Trainer, Status } from '@/types'

interface Props {
  trainer: Trainer
}

const statusConfig: Record<Status, { bg: string; text: string; label: string }> = {
  disponible: { bg: 'bg-[#EAF3DE]', text: 'text-[#27500A]', label: 'Disponible' },
  bientot:    { bg: 'bg-[#E1F5EE]', text: 'text-[#085041]', label: 'Bientôt disponible' },
  occupe:     { bg: 'bg-[#FAEEDA]', text: 'text-[#633806]', label: 'Occupé' },
}

export default function TrainerRow({ trainer }: Props) {
  const status = statusConfig[trainer.statut]

  return (
    <div className="flex items-center gap-3 py-3 border-b border-gray-100 last:border-0">
      <div className="w-10 h-10 rounded-full bg-teal flex items-center justify-center text-white text-sm font-semibold shrink-0">
        {trainer.initiales}
      </div>

      <div className="flex-1 min-w-0">
        <p className="text-navy font-semibold text-sm">{trainer.nom}</p>
        <p className="text-secondary text-xs truncate">{trainer.specialite}</p>
        {trainer.prochaineDispo && trainer.statut !== 'disponible' && (
          <p className="text-secondary text-xs">Dispo le {trainer.prochaineDispo}</p>
        )}
      </div>

      <span className={`shrink-0 inline-block px-2 py-0.5 rounded-full text-xs font-medium ${status.bg} ${status.text}`}>
        {status.label}
      </span>
    </div>
  )
}
