import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useAppDispatch, useAppSelector } from '../app/redux-plain/hooks'
import LoadingCard from '../components/LoadingCard'
import PageLayout from '../components/PageLayout'
import type { CategoryOption } from '../features/hero/category'
import { HERO_PAGE_SIZE, useGetPositionsQuery } from '../features/hero/HeroApi'
import HeroFilter from '../features/hero/HeroFilter'
import HeroNav from '../features/hero/HeroNav'
import { resetPage, selectCurrentPage } from '../features/hero/HeroSlicer'

function HeroPage() {
    const [selectedCategories, setSelectedCategories] = useState<
        CategoryOption[]
    >([])
    const dispatch = useAppDispatch()
    const currentPage = useAppSelector(selectCurrentPage)
    const roles = selectedCategories
        .filter((option) => option.queryParam === 'role')
        .map((option) => option.value)
    const lanes = selectedCategories
        .filter((option) => option.queryParam === 'lane')
        .map((option) => option.value)

    const { currentData, isLoading, isFetching, isError, error } =
        useGetPositionsQuery({
            roles,
            lanes,
            index: currentPage,
        })
    const heroes = currentData?.heroes ?? []
    const totalPages = currentData
        ? Math.ceil(currentData.total / HERO_PAGE_SIZE)
        : 0

    const handleFilterChange = (options: CategoryOption[]) => {
        setSelectedCategories(options)
        dispatch(resetPage())
    }

    const errorMessage = error
        ? 'status' in error
            ? `Request failed (${error.status})`
            : (error.message ?? 'Failed to fetch heroes')
        : 'Failed to fetch heroes'

    return (
        <PageLayout>
            <section className="w-full max-w-6xl px-4 py-8">
                <h1 className="mb-2 font-semibold">
                    Filter heroes by role and lane
                </h1>
                <HeroFilter
                    value={selectedCategories}
                    onChange={handleFilterChange}
                />
                {isLoading || (isFetching && !currentData) ? (
                    <LoadingCard name="heroes" />
                ) : heroes == null || heroes.length === 0 ? (
                    <p className="py-8 text-center">No heroes found.</p>
                ) : isError ? (
                    <p className="py-8 text-center" role="alert">
                        Error: {errorMessage}
                    </p>
                ) : (
                    <ul className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3 lg:grid-cols-4">
                        {heroes.map((hero) => (
                            <Link
                                to={`https://liquipedia.net/mobilelegends/${encodeURIComponent(hero.name)}`}
                                key={hero.name}
                                className="flex items-center gap-4 rounded-lg bg-blue-400 p-4 shadow-md transition-colors hover:bg-blue-500"
                            >
                                <img
                                    src={hero.smallmap}
                                    alt={hero.name}
                                    loading="lazy"
                                    className="h-39 w-24 shrink-0 rounded object-cover"
                                />
                                <div className="flex flex-col gap-1">
                                    <h2 className="wrap-anywhere text-lg font-bold">
                                        {hero.name}
                                    </h2>
                                </div>
                            </Link>
                        ))}
                    </ul>
                )}
                {(currentPage > 1 || totalPages > 1) && (
                    <HeroNav totalPages={totalPages} isFetching={isFetching} />
                )}
            </section>
        </PageLayout>
    )
}

export default HeroPage
