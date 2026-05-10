import { useState } from 'react'
import './index.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <div
      style={{
        height: "100vh",
        background: "#000",
        color: "white",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        fontSize: "24px",
        fontFamily: "sans-serif",
      }}
    >
      Keey ⌨️
    </div>
      </>
  )
}

export default App
