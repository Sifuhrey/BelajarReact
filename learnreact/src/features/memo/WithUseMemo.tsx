import { useState, useMemo } from "react";
import MemoExample from "./MemoExample";
import { initialItems } from "./initialItem";


export default function WithUseMemo() {
    const [count, setCount] = useState(0)
    const [items] = useState(initialItems)

    // Hasil pencarian dipakai ulang selama items tidak berubah.
    const selectedItem = useMemo(
        () => items.find((item) => item.isSelected),
        [items],
    )

    return (
        <MemoExample
            title="With useMemo"
            color="green"
            count={count}
            selectedItemId={selectedItem?.id}
            onIncrement={() => setCount((current) => current + 1)}
        />
    )
}