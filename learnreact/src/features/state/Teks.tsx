import { memo } from 'react'

interface TeksProps {
    text: string
    value: string | number | boolean
}

function Teks({ text, value }: TeksProps) {
    console.log(`Teks rendered: ${text}, ${value}`)
    return (
        <div>
            {text}: {value}
        </div>
    )
}

export default memo(Teks)
