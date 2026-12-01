
import { useState } from 'react'
import TodoInput from './components/TodoInput'
import TodoList from './components/TodoList'

const CHIAVE = "todo-tasks"

// Carica i task salvati
function caricaStato() {
  const testo = localStorage.getItem(CHIAVE)

  if (testo === null) return []

  return JSON.parse(testo)
}

// Salva i task
function salvaStato(tasks) {
  localStorage.setItem(CHIAVE, JSON.stringify(tasks))
}

function App() {
  const [tasks, setTasks] = useState(caricaStato)

  // Aggiorna lo stato e salva i dati
  function aggiorna(nuoviTasks) {
    setTasks(nuoviTasks)
    salvaStato(nuoviTasks)
  }

  // Aggiunge un task
  function aggiungiTask(title) {
    aggiorna([
      ...tasks,
      {
        id: Date.now(),
        title: title,
        completed: false
      }
    ])
  }

  // Completa o riattiva un task
  function toggleTask(id) {
    aggiorna(
      tasks.map(t =>
        t.id === id
          ? { ...t, completed: !t.completed }
          : t
      )
    )
  }

  // Elimina un task
  function eliminaTask(id) {
    aggiorna(tasks.filter(t => t.id !== id))
  }

  // Calcola i task completati
  const completati = tasks.filter(t => t.completed).length

  return (
    <main>
      <h1>I miei task</h1>

      <TodoInput onAggiungi={aggiungiTask} />

      <TodoList
        tasks={tasks}
        onToggle={toggleTask}
        onElimina={eliminaTask}
      />

      <p id="info">
        Totali: {tasks.length} · Completati: {completati}
      </p>
    </main>
  )
}

export default App