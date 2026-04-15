/*import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'*/
import Display from './components/Display';
import BtnContainer from './components/BtnContainer';
import styles from './App.module.css'
import { useState } from "react"

function App() {

  const [calVal,setCalVal] = useState("");

  const onButtonClick = (buttonText) => {
    console.log(buttonText);
    if(buttonText==='C'){
      setCalVal("");
    }else if(buttonText==='X'){
      setCalVal(calVal.slice(0,-1));
    }else if(buttonText==='='){
      const result = eval(calVal);
      setCalVal(result);
    }else{
      const newDisVal = calVal + buttonText;
      setCalVal(newDisVal);
    }
  }

  return (
    <div className={styles.calculator}>
      <Display disVal={calVal}/>
      <BtnContainer onButtonClick={onButtonClick}/>
    </div>
  );
}

export default App
