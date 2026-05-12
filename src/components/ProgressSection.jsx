export default function ProgressSection({ overallProgress }) {
  return (
    <div className="bg-slate-800 p-6 rounded-2xl shadow-lg mb-8">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold text-white">
          Weekly Progress
        </h2>

        <span className="text-cyan-400 font-bold">
          {overallProgress}%
        </span>
      </div>

      <div className="w-full bg-slate-700 rounded-full h-4">
        <div
          className="bg-cyan-400 h-4 rounded-full transition-all duration-500"
          style={{ width: `${overallProgress}%` }}
        ></div>
      </div>
    </div>
  )
}