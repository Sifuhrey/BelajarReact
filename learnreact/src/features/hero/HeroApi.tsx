import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'

export const HERO_PAGE_SIZE = 12

export type HeroFilters = {
    roles: string[]
    lanes: string[]
    index: number
}

export type Hero = {
    name: string
    smallmap: string
}

type HeroPositionsResponse = {
    code: number
    message: string
    data: {
        total: number
        records: {
            data: {
                hero: {
                    data: Hero
                }
            }
        }[]
    }
}

export type HeroPageResult = {
    heroes: Hero[]
    total: number
}

export const heroesApi = createApi({
    reducerPath: 'heroesApi',
    baseQuery: fetchBaseQuery({
        baseUrl: 'https://arena.rone.dev/api/heroes/',
    }),
    endpoints: (builder) => ({
        getPositions: builder.query<HeroPageResult, HeroFilters>({
            query: ({ roles, lanes, index }) => {
                const params = new URLSearchParams({
                    size: String(HERO_PAGE_SIZE),
                    index: String(index),
                    order: 'asc',
                    lang: 'en',
                })

                roles.forEach((role) => params.append('role', role))
                lanes.forEach((lane) => params.append('lane', lane))

                return `positions?${params.toString()}`
            },
            transformResponse: (
                response: HeroPositionsResponse
            ): HeroPageResult => {
                if (response.code !== 0) {
                    throw new Error(
                        response.message || 'Failed to fetch heroes'
                    )
                }

                return {
                    heroes: response.data.records.map(({ data }) => ({
                        name: data.hero.data.name,
                        smallmap: data.hero.data.smallmap,
                    })),
                    total: response.data.total,
                }
            },
        }),
    }),
})

export const { useGetPositionsQuery } = heroesApi
