// import './App.css'
// import { BrowserRouter,Routes,Route,Link,useNavigate } from 'react-router-dom'

// function App() {

//   return <div>
//     <BrowserRouter>
//     <Link to="/">IndexPage</Link>
//     |
//     <Link to="/neet/online-coaching/class12th">Class12th</Link>
//     |
//     <Link to="/neet/online-coaching/class11th">Class11th</Link>
//     <Routes>
//       <Route path="/" element={<IndexPage/>} />
//       <Route path="/neet/online-coaching/class12th" element={<Class12th/>}/>
//       <Route path="/neet/online-coaching/class11th" element={<Class11th/>}/>

//     </Routes>
//     </BrowserRouter>
//   </div>
// }

// function IndexPage() {
//   return <h1>
//     Hi there IndexPage
//     </h1>
// }

// function Class11th()
// {
//   return <h1>
//      class11th
//   </h1>
// }
// function Class12th()
// {

//   const navigate=useNavigate()

//   function redirectUser()
//   {
//     navigate("/");
//   }
  
//   return <h1>
//      class12th
//      <button onClick={redirectUser}>Go back to landing page</button>
//   </h1>
// }
// export default App


import { useRef, useState } from 'react';

// function App() {
//   const inputRef1 = useRef();
//   const inputRef2 = useRef();

//   function focusOnInputs() {
//     inputRef1.current.focus();
//     setTimeout(() => inputRef2.current.focus(), 500); 
//   }

//   return (
//     <div>
//       Sign Up
//       <input type="text" ref={inputRef1} />
//       <input type="text" ref={inputRef2} />
//       <button onClick={focusOnInputs}>Submit</button>
//     </div>
//   );
// }



function App()
{
  const [currentCount,setCurrentCount]=useState(0);
  // const [timer,setTimer]=useState(0);
  const timer=useRef();


  function incrementCount()
  {
    let value=setInterval(()=>setCurrentCount((prevCount)=>prevCount+1),1000);
    // setTimer(value);
    timer.current=value;
  }

  function stopCount()
  {
    clearInterval(timer);
  }
  return(
    <div>
      {currentCount}
      <button onClick={incrementCount}>Start</button>
      <button onClick={stopCount}>Stop</button>
    </div>
  )
  
}

export default App;
