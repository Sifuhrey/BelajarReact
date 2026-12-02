type LoadingCardProps = {
    name: string
}

export default function LoadingCard({ name }: LoadingCardProps) {
    return (
        <div className="flex items-center justify-center h-32 gap-4 bg-blue-300">
            <p className=" text-3xl">Loading {name}...</p>
            <div
                className="w-12 h-12 border-4 border-blue-500
                        border-t-transparent rounded-full 
                        animate-spin"
            ></div>
        </div>
    )
}
