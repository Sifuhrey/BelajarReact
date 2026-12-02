import Greeting from './Greeting'
import withBorder from './WithBorder'

const GreetingWithBorder = withBorder(Greeting)

export default function HocUserDemo() {
    return (
        <div className="flex w-full max-w-md flex-col gap-4 rounded-lg bg-blue-300 p-6 shadow">
            <Greeting name="John" />
            <GreetingWithBorder name="Jane" />
        </div>
    )
}
