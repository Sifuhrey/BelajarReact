import { useState } from "react"
import MemoExample from "./MemoExample"
import { initialItems } from "./initialItem"


export default function WithoutUseMemo() {
    const [count, setCount] = useState(0)
    const [items] = useState(initialItems)

    // Dijalankan lagi setiap kali komponen render.
    const selectedItem = items.find((item) => item.isSelected)
    

    return (
        <MemoExample
            title="Without useMemo"
            color="red"
            count={count}
            selectedItemId={selectedItem?.id}
            onIncrement={() => setCount((current) => current + 1)}
        />
    )
}