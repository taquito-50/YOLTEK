import { useEffect, useState } from 'react'
import { supabase } from './lib/supabase'

function TestSupabase() {
  const [result, setResult] = useState('Probando...')
  const [tasks, setTasks] = useState([])

  useEffect(() => {
    testConnection()
  }, [])

  const testConnection = async () => {
    try {
      // Probar insertar una tarea
      const { data: insertData, error: insertError } = await supabase
        .from('tasks')
        .insert([{ 
          name: 'Tarea desde prueba', 
          responsable: 'Sistema', 
          estado: 'En curso', 
          prioridad: 'Media' 
        }])
        .select()

      if (insertError) {
        setResult('❌ Error al insertar: ' + insertError.message)
        return
      }

      // Probar leer tareas
      const { data: selectData, error: selectError } = await supabase
        .from('tasks')
        .select('*')

      if (selectError) {
        setResult('❌ Error al leer: ' + selectError.message)
        return
      }

      setResult('✅ Conexión exitosa! Tareas en la base de datos: ' + selectData.length)
      setTasks(selectData)
    } catch (error) {
      setResult('❌ Error: ' + error.message)
    }
  }

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">Prueba de Supabase</h1>
      <div className="p-4 bg-gray-100 rounded-lg mb-4">
        {result}
      </div>
      {tasks.length > 0 && (
        <div>
          <h2 className="font-bold mb-2">Tareas en la base de datos:</h2>
          <ul className="list-disc pl-5">
            {tasks.map(task => (
              <li key={task.id}>{task.name} - {task.responsable}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}

export default TestSupabase