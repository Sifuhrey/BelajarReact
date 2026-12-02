import { Link } from 'react-router-dom'
import HomeCard from './HomeCard'
import PageLayout from './PageLayout'

function HooksLayout() {
    return (
        <PageLayout>
            <section className="bg-blue-400 p-4 mx-12 rounded shadow-md">
                <div className="flex flex-col lg:flex-row w-full items-stretch justify-center">
                    <Link to="custom">
                        <HomeCard
                            title="Custom Hook"
                            description="Build reusable stateful logic with custom React Hooks."
                        />
                    </Link>
                    <Link to="memo">
                        <HomeCard
                            title="Memo"
                            description="Explore useMemo and memoization to cache calculations between renders."
                        />
                    </Link>
                    <Link to="reducer">
                        <HomeCard
                            title="Reducer"
                            description="Manage related state updates with useReducer and actions."
                        />
                    </Link>
                </div>
            </section>
        </PageLayout>
    )
}

export default HooksLayout
