import React,{useState} from "react";

function ColorPicker(){
    const [color,setcolor] = useState('#ffffff');
    return(
        <div>
            <h1>Color Picker</h1>
            <p style={{backgroundColor:color}}>Select a Colour</p>
            <input type="color" value={color} onChange={(e)=> setcolor(e.target.value)}></input>
        </div>
    );
}
export default ColorPicker;