export default function LoadingCard() {
  return (
      <div className="flex items-center justify-center h-32 gap-4 bg-blue-300">
          <p className=" text-3xl">Loading page…</p>
          <div className="w-8 h-8 border-4 border-blue-500
                        border-t-transparent rounded-full 
                        animate-spin">
          </div>
      </div>
  )
}
