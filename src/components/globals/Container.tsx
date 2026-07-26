export default function Container({ children }: { children: React.ReactNode     }) {
  return (
    <div className="container px-4 mx-auto">
      <div className="border-l-3 border-r-3 border-dotted border-gray-300">
      {children}
      </div>
    </div>
  )
}
