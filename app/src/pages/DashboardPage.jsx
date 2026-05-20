import { useMemo, useState } from 'react'
import Logo from '../components/ui/Logo'
import PrimaryButton from '../components/ui/PrimaryButton'
import { IllustrationDashboard } from '../components/ui/Illustrations'

const seed = [
  { id: 1, tarea: 'Definir objetivos trimestrales', responsable: 'Ana', estado: 'En curso', prioridad: 'Alta' },
  { id: 2, tarea: 'Automatizar reportes', responsable: 'Luis', estado: 'Listo', prioridad: 'Media' },
  { id: 3, tarea: 'Propuesta para cliente', responsable: 'Carla', estado: 'Detenido', prioridad: 'Alta' },
]

function DashboardPage() {
  const [tasks, setTasks] = useState(seed)

  const stats = useMemo(
    () => ({
      total: tasks.length,
      done: tasks.filter((t) => t.estado === 'Listo').length,
      active: tasks.filter((t) => t.estado === 'En curso').length,
      blocked: tasks.filter((t) => t.estado === 'Detenido').length,
    }),
    [tasks]
  )

  const updateStatus = (id, estado) => setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, estado } : t)))

  return (
    <div className="min-h-screen bg-[#f8f9ff]">
      <header className="sticky top-0 z-20 border-b border-gray-100 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <Logo />
          <PrimaryButton className="px-5 py-2.5 text-sm">Nuevo tablero</PrimaryButton>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-6 py-8">
        <h1 className="text-3xl font-extrabold text-[#1F2937] sm:text-4xl">Dashboard de productividad</h1>
        <p className="mt-2 text-gray-600">Vista general de tus tareas y estado del equipo.</p>

        <section className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-4">
          {[
            ['Total', stats.total, '#6161FF'],
            ['Completadas', stats.done, '#00CA72'],
            ['En curso', stats.active, '#FDAB3D'],
            ['Bloqueadas', stats.blocked, '#FF3D57'],
          ].map(([label, value, color]) => (
            <article key={label} className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
              <p className="text-sm text-gray-500">{label}</p>
              <p className="mt-1 text-3xl font-extrabold" style={{ color }}>
                {value}
              </p>
            </article>
          ))}
        </section>

        <section className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
          <article className="rounded-2xl border border-gray-100 bg-white p-4 lg:col-span-2">
            <h2 className="text-lg font-bold text-[#1F2937]">Tareas activas</h2>
            <div className="mt-4 overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm">
                <thead>
                  <tr className="border-b text-left text-gray-500">
                    <th className="pb-2">Tarea</th>
                    <th className="pb-2">Responsable</th>
                    <th className="pb-2">Estado</th>
                    <th className="pb-2">Prioridad</th>
                  </tr>
                </thead>
                <tbody>
                  {tasks.map((task) => (
                    <tr key={task.id} className="border-b last:border-b-0">
                      <td className="py-3 font-medium text-[#1F2937]">{task.tarea}</td>
                      <td className="py-3">{task.responsable}</td>
                      <td className="py-3">
                        <select
                          aria-label={`Estado de ${task.tarea}`}
                          value={task.estado}
                          onChange={(e) => updateStatus(task.id, e.target.value)}
                          className="rounded-full border border-gray-300 px-3 py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6161FF]"
                        >
                          <option>En curso</option>
                          <option>Listo</option>
                          <option>Detenido</option>
                        </select>
                      </td>
                      <td className="py-3">{task.prioridad}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </article>

          <article className="rounded-2xl border border-gray-100 bg-white p-4">
            <h2 className="text-lg font-bold text-[#1F2937]">Rendimiento semanal</h2>
            <div className="mt-4">
              <IllustrationDashboard />
            </div>
          </article>
        </section>
      </main>
    </div>
  )
}

export default DashboardPage