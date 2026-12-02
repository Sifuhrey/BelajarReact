import { useReducer } from 'react'
import TasksReducer from '../../features/task/TasksReducer'
import type { Task } from '../../features/task/TaskTypes'
import AddTask from '../../features/task/AddTask'
import TaskList from '../../features/task/TaskList'
import PageLayout from '../../components/PageLayout'

let nextId = 3

const initialTasks = [
    {
        id: 0,
        text: 'Learn React',
        done: true,
    },
    {
        id: 1,
        text: 'Learn Redux',
        done: false,
    },
    {
        id: 2,
        text: 'Build something fun!',
        done: false,
    },
]

function ReducerPage() {
    const [tasks, dispatch] = useReducer(TasksReducer, initialTasks)
    function handleAddTask(text: string) {
        dispatch({
            type: 'added',
            id: nextId++,
            text,
        })
    }
    function handleChangeTask(task: Task) {
        dispatch({
            type: 'changed',
            task,
        })
    }

    function handleDeleteTask(taskId: number) {
        dispatch({
            type: 'deleted',
            id: taskId,
        })
    }
    return (
        <PageLayout>
            <div className="flex flex-col gap-2 bg-amber-200 p-2 rounded min-w-1/4">
                <h1 className="text-lg font-bold">Learning activity</h1>
                <AddTask onAddTask={handleAddTask} />
                <TaskList
                    tasks={tasks}
                    onTaskChange={handleChangeTask}
                    onTaskDelete={handleDeleteTask}
                />
            </div>
        </PageLayout>
    )
}

export default ReducerPage
