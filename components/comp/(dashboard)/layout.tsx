

const layout = ({children} : {children : React.ReactNode} ) => {
  return (
    <div>
        <div className="top-0 bg-blue-300">Header</div>
            {children}
        <div className="bottom-0 bg-gray-400">Footer</div>
    </div>
  )
}

export default layout