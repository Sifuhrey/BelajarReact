import PageLayout from '../components/PageLayout'
import { UserProvider } from '../features/context/UserContext'
import HocUserDemo from '../features/hoc/HocUserDemo'

export default function HocPage() {
    return (
        <PageLayout>
            <article className="mx-4 flex max-w-2xl flex-col gap-4 rounded-lg bg-blue-400 p-6 text-center shadow-md">
                <div>
                    <h2 className="text-2xl font-bold">
                        Higher Order Components
                    </h2>
                    <p className="mt-2">
                        A higher order component takes a component and returns a
                        new component with extra behavior. This withUser example
                        reads the user context and injects its values as props.
                    </p>
                    <p className="mt-2">
                        The wrapped components receive userName and setUserName
                        as props; they do not call useUser themselves.
                    </p>
                </div>
                <UserProvider>
                    <HocUserDemo />
                </UserProvider>
            </article>
        </PageLayout>
    )
}
