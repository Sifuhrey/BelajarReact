
import WithoutUseMemo from "../../features/memo/WithoutUseMemo"
import WithUseMemo from "../../features/memo/WithUseMemo"
import PageLayout from "../../components/PageLayout"

export default function MemoPage() {
    return (
        <PageLayout>
            <WithoutUseMemo />
            <WithUseMemo />
        </PageLayout>
    )
}
