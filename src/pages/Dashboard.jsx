import Header from '../components/Header'
import StatsCard from '../components/StatsCard'
import ProgressSection from '../components/ProgressSection'
import TaskCard from '../components/TaskCard'
import tasksData from '../data/tasks'

export default function Dashboard() {
  const overallProgress = Math.floor(
    tasksData.reduce((acc, task) => acc + task.progress, 0) /
      tasksData.length
  )

  return (
    <div>
      <Header search="" setSearch={() => {}} />

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-8">
        <StatsCard title="Tasks" value="12" />

        <StatsCard title="Completed" value="8" />

        <StatsCard
          title="Productivity"
          value={`${overallProgress}%`}
        />

        <StatsCard title="Focus Hours" value="18h" />
      </div>

      <ProgressSection overallProgress={overallProgress} />

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 mt-8">
        {tasksData.map((task) => (
          <TaskCard key={task.id} task={task} />
        ))}
      </div>
    </div>
  )
}