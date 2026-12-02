import { createSlice } from '@reduxjs/toolkit'
import type { RootState } from '../../app/redux-plain/store'

type HeroState = {
    currentPage: number
}

const initialState: HeroState = {
    currentPage: 1,
}

const heroSlice = createSlice({
    name: 'hero',
    initialState,
    reducers: {
        nextPage: (state) => {
            state.currentPage += 1
        },
        previousPage: (state) => {
            state.currentPage -= 1
        },
        resetPage: (state) => {
            state.currentPage = 1
        },
    },
})

export const { resetPage, nextPage, previousPage } = heroSlice.actions
export const selectCurrentPage = (state: RootState) => state.hero.currentPage
export default heroSlice.reducer
