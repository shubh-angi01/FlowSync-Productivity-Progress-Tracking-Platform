export default function Settings() {
  return (
    <div>
      <h1 className="text-4xl font-bold text-white mb-8">
        Settings
      </h1>

      <div className="bg-slate-800 p-8 rounded-2xl max-w-2xl">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h2 className="text-white text-xl font-semibold">
              Dark Mode
            </h2>

            <p className="text-slate-400 mt-1">
              Optimize dashboard appearance.
            </p>
          </div>

          <button className="bg-cyan-400 text-black px-5 py-2 rounded-xl font-semibold">
            Enabled
          </button>
        </div>

        <div className="flex justify-between items-center">
          <div>
            <h2 className="text-white text-xl font-semibold">
              Notifications
            </h2>

            <p className="text-slate-400 mt-1">
              Receive productivity updates.
            </p>
          </div>

          <button className="bg-slate-700 text-white px-5 py-2 rounded-xl font-semibold">
            Active
          </button>
        </div>
      </div>
    </div>
  )
}