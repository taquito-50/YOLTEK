import { useState, useEffect } from 'react'
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts'

function Dashboard({ user, onLogout }) {
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem(`yoltek-tasks-${user?.id || 'default'}`)
    return saved ? JSON.parse(saved) : [
      { id: 1, name: 'Diseñar interfaz', responsable: 'Ana', estado: 'En curso', prioridad: 'Alta', presupuesto: '$500', fecha: '2024-05-17' },
      { id: 2, name: 'Desarrollar backend', responsable: 'Luis', estado: 'Listo', prioridad: 'Alta', presupuesto: '$2000', fecha: '2024-05-18' },
      { id: 3, name: 'Revisar código', responsable: 'Carlos', estado: 'Detenido', prioridad: 'Media', presupuesto: '$300', fecha: '2024-05-19' },
    ]
  })

  const [showModal, setShowModal] = useState(false)
  const [newTask, setNewTask] = useState({ name: '', responsable: '', estado: 'En curso', prioridad: 'Media', presupuesto: '' })
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    localStorage.setItem(`yoltek-tasks-${user?.id || 'default'}`, JSON.stringify(tasks))
  }, [tasks, user])

  const addTask = () => {
    if (!newTask.name || !newTask.responsable) return alert('Completa los campos')
    setTasks([{ id: Date.now(), ...newTask, presupuesto: newTask.presupuesto ? `$${newTask.presupuesto}` : '$0', fecha: new Date().toISOString().split('T')[0] }, ...tasks])
    setShowModal(false)
    setNewTask({ name: '', responsable: '', estado: 'En curso', prioridad: 'Media', presupuesto: '' })
  }

  const deleteTask = (id) => setTasks(tasks.filter(t => t.id !== id))
  const updateEstado = (id, estado) => setTasks(tasks.map(t => t.id === id ? { ...t, estado } : t))

  const stats = { total: tasks.length, enCurso: tasks.filter(t => t.estado === 'En curso').length, listo: tasks.filter(t => t.estado === 'Listo').length, detenido: tasks.filter(t => t.estado === 'Detenido').length }
  const pieData = [{ name: 'En curso', value: stats.enCurso, color: '#f59e0b' }, { name: 'Listo', value: stats.listo, color: '#10b981' }, { name: 'Detenido', value: stats.detenido, color: '#ef4444' }]
  const prioridadData = [{ name: 'Alta', value: tasks.filter(t => t.prioridad === 'Alta').length }, { name: 'Media', value: tasks.filter(t => t.prioridad === 'Media').length }, { name: 'Baja', value: tasks.filter(t => t.prioridad === 'Baja').length }]

  const getEstadoColor = (estado) => {
    if (estado === 'En curso') return 'bg-yellow-100 text-yellow-800'
    if (estado === 'Listo') return 'bg-green-100 text-green-800'
    return 'bg-red-100 text-red-800'
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header Responsive */}
      <div className="bg-white border-b border-blue-100 px-4 sm:px-6 py-3 flex flex-wrap justify-between items-center gap-3 sticky top-0 z-10">
        <div className="flex items-center gap-3">
          <h1 className="text-lg sm:text-xl font-bold text-blue-600">YOLTEK-ASSISTAND</h1>
          <div className="text-gray-300">|</div>
          <span className="text-gray-500 text-sm hidden sm:inline">Dashboard</span>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-xs sm:text-sm text-gray-600 truncate max-w-[150px]">{user?.emailAddresses?.[0]?.emailAddress || 'Usuario'}</span>
          <button onClick={onLogout} className="text-red-500 hover:text-red-700 text-sm">Cerrar sesión</button>
        </div>
      </div>

      <div className="p-4 sm:p-6">
        {/* Gráficos - Grid Responsive */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-6 sm:mb-8">
          <div className="bg-white rounded-xl border border-blue-100 p-4">
            <h3 className="font-semibold text-gray-700 mb-2 text-sm sm:text-base">Estado de tareas</h3>
            <ResponsiveContainer width="100%" height={180}>
              <PieChart><Pie data={pieData} cx="50%" cy="50%" innerRadius={40} outerRadius={60} dataKey="value" label>{pieData.map((e, i) => <Cell key={i} fill={e.color} />)}</Pie><Tooltip /></PieChart>
            </ResponsiveContainer>
            <div className="flex justify-center gap-3 mt-2 text-xs flex-wrap">{pieData.map(item => <div key={item.name} className="flex items-center gap-1"><div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }}></div><span>{item.name}: {item.value}</span></div>)}</div>
          </div>

          <div className="bg-white rounded-xl border border-blue-100 p-4">
            <h3 className="font-semibold text-gray-700 mb-2 text-sm sm:text-base">Prioridades</h3>
            <ResponsiveContainer width="100%" height={180}><BarChart data={prioridadData}><XAxis dataKey="name" /><YAxis /><Tooltip /><Bar dataKey="value" fill="#3b82f6" radius={[4,4,0,0]} /></BarChart></ResponsiveContainer>
          </div>

          <div className="bg-white rounded-xl border border-blue-100 p-4">
            <h3 className="font-semibold text-gray-700 mb-2 text-sm sm:text-base">Resumen</h3>
            <div className="space-y-2">
              <div className="flex justify-between"><span className="text-gray-600">Total tareas</span><span className="text-xl font-bold text-blue-600">{stats.total}</span></div>
              <div className="flex justify-between"><span className="text-gray-600">Completadas</span><span className="text-xl font-bold text-green-600">{stats.listo}</span></div>
              <div className="flex justify-between"><span className="text-gray-600">Progreso</span><span className="text-xl font-bold text-yellow-600">{stats.total ? Math.round((stats.listo / stats.total) * 100) : 0}%</span></div>
              <div className="w-full bg-gray-200 rounded-full h-2"><div className="bg-green-500 h-2 rounded-full" style={{ width: `${stats.total ? (stats.listo / stats.total) * 100 : 0}%` }} /></div>
            </div>
          </div>
        </div>

        {/* Botón agregar tarea */}
        <div className="mb-4"><button onClick={() => setShowModal(true)} className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-blue-700 w-full sm:w-auto">+ Agregar tarea</button></div>

        {/* Tabla Responsive - Horizontal scroll en móvil */}
        <div className="bg-white rounded-xl border border-blue-100 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[600px]">
              <thead className="bg-gray-50 border-b"><tr className="text-left text-xs sm:text-sm text-gray-600"><th className="px-3 sm:px-4 py-2 sm:py-3">Tarea</th><th className="px-3 sm:px-4 py-2 sm:py-3">Responsable</th><th className="px-3 sm:px-4 py-2 sm:py-3">Estado</th><th className="px-3 sm:px-4 py-2 sm:py-3">Prioridad</th><th className="px-3 sm:px-4 py-2 sm:py-3">Presupuesto</th><th className="px-3 sm:px-4 py-2 sm:py-3"></th></tr></thead>
              <tbody>{tasks.map(task => (<tr key={task.id} className="border-b hover:bg-gray-50"><td className="px-3 sm:px-4 py-2 sm:py-3 font-medium text-sm">{task.name}</td><td className="px-3 sm:px-4 py-2 sm:py-3 text-sm">{task.responsable}</td><td className="px-3 sm:px-4 py-2 sm:py-3"><select value={task.estado} onChange={(e) => updateEstado(task.id, e.target.value)} className={`px-2 py-1 rounded-full text-xs border-none ${getEstadoColor(task.estado)}`}><option>En curso</option><option>Listo</option><option>Detenido</option></select></td><td className="px-3 sm:px-4 py-2 sm:py-3 text-sm">{task.prioridad}</td><td className="px-3 sm:px-4 py-2 sm:py-3 text-sm">{task.presupuesto}</td><td className="px-3 sm:px-4 py-2 sm:py-3"><button onClick={() => deleteTask(task.id)} className="text-red-400 hover:text-red-600">🗑️</button></td></tr>))}</tbody>
            </table>
          </div>
        </div>
        <div className="mt-4 text-sm text-gray-500">{tasks.length} tareas totales | Progreso: {stats.total ? Math.round((stats.listo / stats.total) * 100) : 0}%</div>
      </div>

      {/* Modal */}
      {showModal && (<div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"><div className="bg-white rounded-xl w-full max-w-md p-5 sm:p-6"><h2 className="text-lg sm:text-xl font-bold mb-4">Nueva tarea</h2><div className="space-y-3"><input type="text" placeholder="Nombre" className="w-full border rounded-lg px-3 py-2" value={newTask.name} onChange={(e) => setNewTask({...newTask, name: e.target.value})} /><input type="text" placeholder="Responsable" className="w-full border rounded-lg px-3 py-2" value={newTask.responsable} onChange={(e) => setNewTask({...newTask, responsable: e.target.value})} /><select className="w-full border rounded-lg px-3 py-2" value={newTask.estado} onChange={(e) => setNewTask({...newTask, estado: e.target.value})}><option>En curso</option><option>Listo</option><option>Detenido</option></select><select className="w-full border rounded-lg px-3 py-2" value={newTask.prioridad} onChange={(e) => setNewTask({...newTask, prioridad: e.target.value})}><option>Baja</option><option>Media</option><option>Alta</option></select><input type="number" placeholder="Presupuesto" className="w-full border rounded-lg px-3 py-2" value={newTask.presupuesto} onChange={(e) => setNewTask({...newTask, presupuesto: e.target.value})} /></div><div className="flex gap-3 mt-6"><button onClick={addTask} className="flex-1 bg-blue-600 text-white py-2 rounded-lg">Agregar</button><button onClick={() => setShowModal(false)} className="flex-1 border py-2 rounded-lg">Cancelar</button></div></div></div>)}
    </div>
  )
}

export default Dashboard