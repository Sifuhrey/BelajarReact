import type { Task, TaskAction } from './TaskTypes'

function TasksReducer(tasks: Task[], action: TaskAction): Task[] {
    switch (action.type) {
        case 'added': {
            return [
                ...tasks,
                {
                    id: action.id,
                    text: action.text,
                    done: false,
                },
            ]
        }
        case 'changed': {
            return tasks.map((t) => (t.id === action.task.id ? action.task : t))
        }
        case 'deleted': {
            return tasks.filter((t) => t.id !== action.id)
        }
        default: {
            const unknownAction: never = action
            throw Error('Unknown action: ' + (unknownAction as TaskAction).type)
        }
    }
}

export default TasksReducer
