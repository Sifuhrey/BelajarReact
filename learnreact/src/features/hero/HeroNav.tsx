import { useAppDispatch, useAppSelector } from '../../app/redux-plain/hooks'
import { nextPage, selectCurrentPage } from './HeroSlicer'
import { previousPage } from './HeroSlicer'

type HeroNavProps = {
    totalPages: number
    isFetching: boolean
}

function HeroNav({ totalPages, isFetching }: HeroNavProps) {
    const dispatch = useAppDispatch()
    const currentPage = useAppSelector(selectCurrentPage)

    return (
        <nav
            className="mt-6 flex items-center justify-center gap-4"
            aria-label="Hero pages"
        >
            <button
                type="button"
                onClick={() => dispatch(previousPage())}
                disabled={currentPage === 1 || isFetching}
                className="rounded bg-blue-500 px-4 py-2 font-semibold text-white hover:bg-blue-600 disabled:cursor-not-allowed disabled:opacity-50"
            >
                Previous
            </button>
            <span aria-live="polite">
                Page {currentPage}
                {totalPages > 0 ? ` of ${totalPages}` : ''}
            </span>
            <button
                type="button"
                onClick={() => dispatch(nextPage())}
                disabled={
                    totalPages === 0 || currentPage >= totalPages || isFetching
                }
                className="rounded bg-blue-500 px-4 py-2 font-semibold text-white hover:bg-blue-600 disabled:cursor-not-allowed disabled:opacity-50"
            >
                Next
            </button>
        </nav>
    )
}

export default HeroNav
