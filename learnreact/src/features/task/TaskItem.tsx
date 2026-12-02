import type { Task } from './TaskTypes'
import { useState } from 'react'

interface TaskItemProps {
    task: Task
    onchange: (task: Task) => void
    onDelete: (taskId: number) => void
}

export default function TaskItem({ task, onchange, onDelete }: TaskItemProps) {
    const [isEditing, setIsEditing] = useState(false)
    const taskContent = isEditing ? (
        <>
            <input
                value={task.text}
                onChange={(e) =>
                    onchange({
                        ...task,
                        text: e.target.value,
                    })
                }
                className="bg-white rounded outline-1 p-1"
            />
            <button
                onClick={() => setIsEditing(false)}
                className="bg-gray-300 rounded outline-1 p-1"
            >
                Save
            </button>
        </>
    ) : (
        <>
            {task.done ? '✓' : '✗'} {task.text}
            <button
                onClick={() => setIsEditing(true)}
                className="bg-gray-300 rounded outline-1 p-1"
            >
                Edit
            </button>
        </>
    )
    return (
        <label className="flex items-center gap-3">
            <input
                type="checkbox"
                checked={task.done}
                onChange={(e) =>
                    onchange({
                        ...task,
                        done: e.target.checked,
                    })
                }
            />
            {taskContent}
            <button
                onClick={() => onDelete(task.id)}
                className="bg-red-500 text-white rounded outline-1 p-1"
            >
                Delete
            </button>
        </label>
    )
}
