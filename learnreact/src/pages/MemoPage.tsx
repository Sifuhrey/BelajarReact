import PageLayout from "../components/PageLayout"

import WithoutUseMemo from "../features/memo/WithoutUseMemo"
import WithUseMemo from "../features/memo/WithUseMemo"

export default function MemoPage() {
    return (
        <PageLayout>
            <WithoutUseMemo />
            <WithUseMemo />
        </PageLayout>
    )
}
