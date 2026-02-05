// Import the useState hook from React
import { useState } from 'react'

// Import the ColorPicker component from the local file
import ColorPicker from './ColorPicker'

// Main App component
function App() {
  // Create a state variable called count (not used in this app)
  // This comes from the default Vite/React template
  const [count, setCount] = useState(0)

  // JSX returned by the App component
  return (
    <>
      {/* Render the ColorPicker component */}
      <ColorPicker/>
    </>
  )
}

// Export the App component as the default export
export default App
