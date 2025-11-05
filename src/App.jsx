import React, { useState } from "react";

const App = () => {
  const [num, setnum] = useState([10, 20, 30]);

  const btnClicked = () => {
    /* Destructuring ..... 
     const newNum = { ...num };
    newNum.user = "Sijan";
    newNum.age = 17;
    setnum(newNum); */

    const newNum = [...num];
    newNum.push(40);
    // console.log(newNum);
    setnum(newNum);
  };
  return (
    <div>
      <h1>{num}</h1>
      <button onClick={btnClicked}>Click</button>
    </div>
  );
};

export default App;
