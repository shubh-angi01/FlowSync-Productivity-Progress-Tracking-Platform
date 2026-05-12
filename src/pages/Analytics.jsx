import tasksData from '../data/tasks'

export default function Analytics() {
  const completed = tasksData.filter(
    (task) => task.progress >= 70
  ).length

  const pending = tasksData.length - completed

  return (
    <div>
      <h1 className="text-4xl font-bold text-white mb-8">
        Analytics Dashboard
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-slate-800 p-8 rounded-2xl">
          <h2 className="text-slate-400 text-lg mb-4">
            Completed Tasks
          </h2>

          <p className="text-5xl font-bold text-cyan-400">
            {completed}
          </p>
        </div>

        <div className="bg-slate-800 p-8 rounded-2xl">
          <h2 className="text-slate-400 text-lg mb-4">
            Pending Tasks
          </h2>

          <p className="text-5xl font-bold text-red-400">
            {pending}
          </p>
        </div>
      </div>
    </div>
  )
}