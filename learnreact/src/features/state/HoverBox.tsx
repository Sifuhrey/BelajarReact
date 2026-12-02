import { memo } from 'react'

interface HoverBoxProps {
    isHovered: boolean
    setIsHovered: (hovered: boolean) => void
}

function HoverBox({ isHovered, setIsHovered }: HoverBoxProps) {
    console.log('HoverBox rendered', isHovered)
    return (
        <div
            className="h-16 w-96 bg-red-500 hover:bg-green-500 text-amber-50 p-4 rounded border flex items-center justify-center"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            {isHovered
                ? 'Kursor anda berada di kotak ini.'
                : 'Kursor anda tidak berada di kotak ini.'}
        </div>
    )
}

export default memo(HoverBox)
