import tasksData from '../data/tasks'

export default function Progress() {
  return (
    <div>
      <h1 className="text-4xl font-bold text-white mb-8">
        Progress Overview
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {tasksData.map((task) => (
          <div
            key={task.id}
            className="bg-slate-800 p-6 rounded-2xl shadow-lg"
          >
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-white text-xl font-semibold">
                {task.title}
              </h2>

              <span className="text-cyan-400 font-bold">
                {task.progress}%
              </span>
            </div>

            <div className="w-full bg-slate-700 rounded-full h-4">
              <div
                className="bg-cyan-400 h-4 rounded-full"
                style={{ width: `${task.progress}%` }}
              ></div>
            </div>

            <p className="text-slate-400 mt-4">
              Category: {task.category}
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}