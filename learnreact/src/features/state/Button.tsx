import { memo, type ReactNode } from 'react'

interface ButtonProps {
    handleClick: () => void
    children: ReactNode
}

function Button({ handleClick, children }: ButtonProps) {
    console.log('Button rendered', children)
    return (
        <button
            onClick={handleClick}
            className="bg-gray-500 rounded px-4 py-2 text-white hover:bg-gray-600"
        >
            {children}
        </button>
    )
}

export default memo(Button)
