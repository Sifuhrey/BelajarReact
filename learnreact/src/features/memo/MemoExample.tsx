type MemoExampleProps = {
    title: string
    color: 'red' | 'green'
    count: number
    selectedItemId: number | undefined
    onIncrement: () => void
}

export default function MemoExample({
    title,
    color,
    count,
    selectedItemId,
    onIncrement,
}: MemoExampleProps) {
    const colorClass = color === 'red' ? 'bg-red-500' : 'bg-green-500'

    return (
        <div className={`${colorClass} p-4 rounded-md`}>
            <h2 className="text-2xl font-bold mb-4">{title}</h2>
            <p className="text-2xl text-white mb-4">Count: {count}</p>
            <p className="text-2xl text-white mb-4">
                Selected Item: {selectedItemId}
            </p>
            <button
                className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
                onClick={onIncrement}
            >
                Increment
            </button>
        </div>
    )
}
