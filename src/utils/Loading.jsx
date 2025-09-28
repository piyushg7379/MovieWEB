import React from 'react'



const Loading = () => {
  return (
    <div className="flex  justify-center items-center space-x-2 h-screen">
    <span className="w-10 h-10 bg-blue-600 rounded-full animate-bounce"></span>
    <span className="w-10 h-10 bg-blue-600 rounded-full animate-bounce delay-150"></span>
    <span className="w-10 h-10 bg-blue-600 rounded-full animate-bounce delay-300"></span>
  </div>
  )
}

export default Loading