import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { useAppSelector } from '../app/redux-plain/hooks'
import PageLayout from '../components/PageLayout'
import VehicleFilter from '../features/vehicle/VehicleFilter'
import VehicleList from '../features/vehicle/VehicleList'

function PropsPage() {
    const queryClient = new QueryClient()
    const { country, type } = useAppSelector((state) => state.vehicle)

    return (
        <>
            <PageLayout>
                <div className="max-lg:hidden">
                    <VehicleFilter />
                </div>
                <QueryClientProvider client={queryClient}>
                    <VehicleList country={country} type={type} />
                </QueryClientProvider>
            </PageLayout>
        </>
    )
}

export default PropsPage
