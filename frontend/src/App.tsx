
import './App.css'
import TaskList from './components/TaskList'
//import { Button } from '@/components/ui/button'

function App() {

  return (
    <>
      <section className="min-h-screen bg-[#00ffc3] p-8">
        <h1 className="text-2xl font-bold mb-6 text-center">Task Manager</h1>
        <TaskList />
      </section>
    </>
  )
}

export default App
