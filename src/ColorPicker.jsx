// Import the useState hook from React
// useState allows us to store and update values inside a component
import { useState } from "react"

// Import the CSS file for styling this component
import './index.css' 

// Create a functional component called ColorPicker
function ColorPicker() {

    // Create a state variable called "colour"
    // Default value is white (#ffffff)
    // setColour is the function used to update the colour
    const [colour, setColour] = useState("#ffffff");


    // Function that runs whenever the user selects a new colour
    // It receives the event from the input element
    function handleColourchange(event){
        // Update the colour state with the selected value
        setColour(event.target.value);
    }


  // The JSX returned by the component (what appears on screen)
  return (
    // Main container for the colour picker
    <div className="colour-picker-container">
        
    {/* Heading text */}
    <h1>colour picker</h1>

    {/* This box shows the selected colour */}
    {/* The background color changes dynamically using the state */}
    <div className="colour-display" style={{backgroundColor : colour}}>
      {/* Display the currently selected colour value */}
      <p>Selected colour:  {colour}</p>
    </div>

    {/* Label for the colour input */}
    <label >Select a colour</label>

    {/* Colour input field */}
    {/* value is controlled by the state */}
    {/* onChange triggers the handleColourchange function */}
    <input type="color" value={colour} onChange={handleColourchange}/>
    </div>
  )
}

// Export the component so it can be used in other files
export default ColorPicker
