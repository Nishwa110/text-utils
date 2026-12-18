import "./App.css";
import Navbar from "./Components/Navbar";
import TextForm from "./Components/TextForm";
// I do not need to write "import React from 'react'" bcs I am using function based components

function App() {
  return (
    <>
    <Navbar title="TextUtils2" />
    <div className="container">

    <TextForm heading="Enter the text to analyze"/>
    </div>


    </>

  );
}

export default App;
