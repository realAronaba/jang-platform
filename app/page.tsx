import SessionCard from '@/components/SessionCard'
import TrainerRow from '@/components/TrainerRow'
import sessionsData from '@/data/sessions.json'
import trainersData from '@/data/trainers.json'
import { Session, Trainer } from '@/types'

const sessions = sessionsData as Session[]
const trainers = trainersData as Trainer[]

export default function Home() {
  return (
    <main className="bg-cream min-h-screen py-8 px-6">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-8">
        <section className="md:w-[60%]">
          <h2 className="text-navy text-xl font-bold mb-5">Sessions à venir</h2>
          <div className="flex flex-col gap-4">
            {sessions.map(session => (
              <SessionCard key={session.id} session={session} />
            ))}
          </div>
        </section>

        <section className="md:w-[40%]">
          <h2 className="text-navy text-xl font-bold mb-5">Formateurs disponibles</h2>
          <div className="bg-white rounded-xl border border-gray-100 px-4 shadow-sm">
            {trainers.map(trainer => (
              <TrainerRow key={trainer.id} trainer={trainer} />
            ))}
          </div>
        </section>
      </div>
    </main>
  )
}
