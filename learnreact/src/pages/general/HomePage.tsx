import { Link } from 'react-router-dom'
import HomeCard from '../../components/HomeCard'
import PageLayout from '../../components/PageLayout'

function HomePage() {
    return (
        <>
            <PageLayout>
                <section className="bg-blue-400 p-4 max-lg:my-32 mx-12 rounded shadow-md flex flex-col items-center justify-center ">
                    <div className="flex flex-col lg:flex-row w-full items-stretch justify-center">
                        <Link to="/state">
                            <HomeCard
                                title="State"
                                description="State is data a component owns and can update over time. When state changes, React renders the component again. Use state for things that change through interaction, such as a counter value or whether a menu is open."
                            />
                        </Link>
                        <Link to="/props">
                            <HomeCard
                                title="Props"
                                description="Props are read-only values passed to a component. They are used to pass data from a parent component to a child component. Props are immutable, meaning they cannot be changed by the child component."
                            />
                        </Link>
                        <Link to="/form">
                            <HomeCard
                                title="Form"
                                description="Forms are used to collect user input. In React, forms can be controlled or uncontrolled. Controlled forms are managed by React state, while uncontrolled forms are managed by the DOM."
                            />
                        </Link>
                        <Link to="/hooks">
                            <HomeCard
                                title="Hooks"
                                description="Explore custom Hooks, memoization, and reducer patterns in React."
                            />
                        </Link>
                        <Link to="/context">
                            <HomeCard
                                title="Context"
                                description="Context provides a way to pass data through the component tree without having to pass props down manually at every level. It's useful for sharing data that can be considered global to a component tree, such as user information or theme settings."
                            />
                        </Link>
                        <Link to="/hoc">
                            <HomeCard
                                title="HOC"
                                description="Higher Order Components (HOCs) are functions that take a component and return a new component with additional props or behavior. HOCs are used to reuse component logic and enhance components with additional functionality."
                            />
                        </Link>
                        <Link to="/redux">
                            <HomeCard
                                title="Redux"
                                description="Redux is a predictable state container for JavaScript apps. It helps you manage the state of your application in a single store, making it easier to reason about and debug."
                            />
                        </Link>
                        <Link to="/hero">
                            <HomeCard
                                title="Hero"
                                description="List of Mobile Legend heroes with their descriptions. the main characters in the game."
                            />
                        </Link>
                    </div>
                </section>
            </PageLayout>
        </>
    )
}

export default HomePage
