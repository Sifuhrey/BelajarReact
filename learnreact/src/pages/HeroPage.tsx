import { useState } from "react";
import PageLayout from "../components/PageLayout";
import HeroFilter from "../features/hero/HeroFilter";
import type { CategoryOption } from "../features/hero/category";
import { HERO_PAGE_SIZE, useGetPositionsQuery } from "../features/hero/HeroSlicer";

function HeroPage() {
    const [selectedCategories, setSelectedCategories] = useState<CategoryOption[]>([]);
    const [currentPage, setCurrentPage] = useState(1);
    const roles = selectedCategories
        .filter((option) => option.queryParam === "role")
        .map((option) => option.value);
    const lanes = selectedCategories
        .filter((option) => option.queryParam === "lane")
        .map((option) => option.value);

    const { currentData, isLoading, isFetching, isError, error } =
        useGetPositionsQuery({ roles, lanes, index: currentPage });
    const heroes = currentData?.heroes ?? [];
    const totalPages = currentData
        ? Math.ceil(currentData.total / HERO_PAGE_SIZE)
        : 0;

    const handleFilterChange = (options: CategoryOption[]) => {
        setSelectedCategories(options);
        setCurrentPage(1);
    };

    const errorMessage = error
        ? "status" in error
            ? `Request failed (${error.status})`
            : error.message ?? "Failed to fetch heroes"
        : "Failed to fetch heroes";

    return (
        <PageLayout>
            <section className="w-full max-w-6xl px-4 py-8">
                <h1 className="mb-2 font-semibold">Filter heroes by role and lane</h1>
                <HeroFilter
                    value={selectedCategories}
                    onChange={handleFilterChange}
                />
                {isLoading || (isFetching && !currentData) ? (
                    <p className="py-8 text-center" role="status">Loading heroes...</p>
                ) : isError ? (
                    <p className="py-8 text-center" role="alert">Error: {errorMessage}</p>
                ) : heroes.length === 0 ? (
                    <p className="py-8 text-center">No heroes found.</p>
                ) : (
                    <ul className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3 lg:grid-cols-4">
                        {heroes.map((hero) => (
                            <li
                                key={hero.name}
                                className="flex items-center gap-4 rounded-lg bg-blue-400 p-4 shadow-md transition-colors hover:bg-blue-500"
                            >
                                <img
                                    src={hero.smallmap}
                                    alt={hero.name}
                                    loading="lazy"
                                    className="h-24 w-24 shrink-0 rounded object-cover"
                                />
                                <h2 className="wrap-anywhere text-lg font-bold">{hero.name}</h2>
                            </li>
                        ))}
                    </ul>
                )}
                {(currentPage > 1 || totalPages > 1) && (
                    <nav
                        className="mt-6 flex items-center justify-center gap-4"
                        aria-label="Hero pages"
                    >
                        <button
                            type="button"
                            onClick={() => setCurrentPage((page) => page - 1)}
                            disabled={currentPage === 1 || isFetching}
                            className="rounded bg-blue-500 px-4 py-2 font-semibold text-white hover:bg-blue-600 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                            Previous
                        </button>
                        <span aria-live="polite">
                            Page {currentPage}{totalPages > 0 ? ` of ${totalPages}` : ""}
                        </span>
                        <button
                            type="button"
                            onClick={() => setCurrentPage((page) => page + 1)}
                            disabled={totalPages === 0 || currentPage >= totalPages || isFetching}
                            className="rounded bg-blue-500 px-4 py-2 font-semibold text-white hover:bg-blue-600 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                            Next
                        </button>
                    </nav>
                )}
            </section>
        </PageLayout>
    );
}

export default HeroPage;
