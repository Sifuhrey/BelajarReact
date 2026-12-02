/* eslint-disable react-refresh/only-export-components */
import { lazy, Suspense } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './Global.css'
import { Provider } from 'react-redux'
import { store } from './redux-plain/store'
import LoadingCard from '../components/LoadingCard'
const HomePage = lazy(() => import('../pages/general/HomePage'))
const StatePage = lazy(() => import('../pages/StatePage'))
const AboutPage = lazy(() => import('../pages/general/AboutPage'))
const PropsPage = lazy(() => import('../pages/PropsPage'))
const FormPage = lazy(() => import('../pages/FormPage'))
const HookPage = lazy(() => import('../pages/hook/HookPage'))
const MemoPage = lazy(() => import('../pages/hook/MemoPage'))
const ContextPage = lazy(() => import('../pages/ContextPage'))
const ReducerPage = lazy(() => import('../pages/hook/ReducerPage'))
const HocPage = lazy(() => import('../pages/HocPage'))
const HooksLayout = lazy(() => import('../components/HooksLayout'))
const ReduxPage = lazy(() => import('../pages/ReduxPage'))
const HeroPage = lazy(() => import('../pages/HeroPage'))

createRoot(document.getElementById('root')!).render(
    <BrowserRouter>
        <Provider store={store}>
            <Suspense fallback={<LoadingCard name="Pages" />}>
                <Routes>
                    <Route path="/" element={<HomePage />} />
                    <Route path="/state" element={<StatePage />} />
                    <Route path="/about" element={<AboutPage />} />
                    <Route path="/props" element={<PropsPage />} />
                    <Route path="/form" element={<FormPage />} />
                    <Route path="/context" element={<ContextPage />} />
                    <Route path="/hoc" element={<HocPage />} />
                    <Route path="/redux" element={<ReduxPage />} />
                    <Route path="/hero" element={<HeroPage />} />
                    <Route path="/hooks">
                        <Route index element={<HooksLayout />} />
                        <Route path="custom" element={<HookPage />} />
                        <Route path="memo" element={<MemoPage />} />
                        <Route path="reducer" element={<ReducerPage />} />
                    </Route>
                </Routes>
            </Suspense>
        </Provider>
    </BrowserRouter>
)
