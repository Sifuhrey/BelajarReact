import { useDispatch, useSelector } from 'react-redux'
import type { RootState } from '../app/redux-plain/store'
import PageLayout from '../components/PageLayout'
import {
    decrement,
    increment,
    incrementByAmount,
} from '../features/redux-counter/counterSlice'
import Button from '../features/state/Button'

export default function ReduxPage() {
    const count = useSelector((state: RootState) => state.counter.value)
    const dispatch = useDispatch()
    return (
        <PageLayout>
            <div className="flex flex-col gap-2 items-center bg-amber-200 p-2 rounded min-w-1/4">
                <h1 className="text-lg font-bold">Redux Page</h1>
                <p>{count}</p>
                <Button handleClick={() => dispatch(increment())}>
                    Increment
                </Button>
                <Button handleClick={() => dispatch(decrement())}>
                    Decrement
                </Button>
                <Button handleClick={() => dispatch(incrementByAmount(5))}>
                    Increment by 5
                </Button>
            </div>
        </PageLayout>
    )
}
