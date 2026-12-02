import { useState } from 'react'

interface AddTaskProps {
    onAddTask: (text: string) => void
}

export default function AddTask({ onAddTask }: AddTaskProps) {
    const [text, setText] = useState('')
    console.log('AddTask rendered')
    return (
        <div className="flex gap-2 ">
            <input
                placeholder="Add a new task..."
                value={text}
                onChange={(e) => setText(e.target.value)}
                className=" bg-white rounded outline-1 p-1"
            />
            <button
                onClick={() => {
                    setText('')
                    onAddTask(text)
                }}
                className="bg-gray-300  rounded outline-1 p-1"
            >
                Add
            </button>
        </div>
    )
}
