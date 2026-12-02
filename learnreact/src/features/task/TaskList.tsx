import TaskItem from './TaskItem'
import type { Task } from './TaskTypes'

interface TaskListProps {
    tasks: Task[]
    onTaskChange: (task: Task) => void
    onTaskDelete: (taskId: number) => void
}

export default function TaskList({
    tasks,
    onTaskChange,
    onTaskDelete,
}: TaskListProps) {
    return (
        <ul className="flex flex-col gap-2">
            {tasks.map((task) => (
                <li key={task.id}>
                    <TaskItem
                        task={task}
                        onchange={onTaskChange}
                        onDelete={onTaskDelete}
                    />
                </li>
            ))}
        </ul>
    )
}
