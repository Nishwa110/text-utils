import React, {useState} from 'react'


export default function TextForm(props) {
  const handleUpClick = () => {
    console.log("UpperCase was clicked");
    let newText = text.toUpperCase();
    setText(newText);
  };

  const handleOnChange=(event)=>{
    console.log("on change");
    setText(event.target.value);
  }
  const [text, setText] = useState("Enter Text here2"); 

  return (
    <>
    <div className='container'>
      <h1>{props.heading}</h1>
      <div className="mb-3">
      <textarea className="form-control" value={text} onChange={handleOnChange} id="myBox" rows="3"></textarea>
      </div>
      <button className="btn btn-primary" onClick={handleUpClick}>Convert to uppercase</button>
    </div>
    <div className="container my-2">
      <h1>Your test summary</h1>
      <p>{text.split("").length} words and {text.length} characters</p>
    </div>
    </>
  )
}
