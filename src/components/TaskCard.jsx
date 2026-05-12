export default function TaskCard({ task }) {
  return (
    <div className="bg-slate-800 p-5 rounded-2xl shadow-lg hover:shadow-cyan-500/20 hover:-translate-y-1 transition duration-300">
      <div className="flex justify-between items-start mb-4 gap-3">
        <h3 className="text-white text-lg font-semibold">
          {task.title}
        </h3>

        <span className="bg-cyan-500/20 text-cyan-400 px-3 py-1 rounded-full text-xs whitespace-nowrap">
          {task.category}
        </span>
      </div>

      <div className="w-full bg-slate-700 rounded-full h-3 mb-3">
        <div
          className="bg-cyan-400 h-3 rounded-full"
          style={{ width: `${task.progress}%` }}
        ></div>
      </div>

      <div className="flex justify-between items-center">
        <p className="text-slate-400 text-sm">
          Progress Status
        </p>

        <p className="text-cyan-400 font-bold">
          {task.progress}%
        </p>
      </div>
    </div>
  )
}