import Header from "./components/Header";
import Result from "./components/Result";
import UserInput from "./components/UserInput";
import React, { useState } from "react";

function App() {
  const [userInput, setUserInput] = useState({
    initialInvestment: 10000,
    annualInvestment: 1000,
    expectedReturn: 5,
    duration: 10,
  });

  const handleChange = (inputIdentifier, userInputValue) => {
    setUserInput((prevState) => {
      return {
        ...prevState,
        [inputIdentifier]: +userInputValue,
      };
    });
  };
  return (
    <>
      <Header />
      <UserInput userInput={userInput} onChangeInput={handleChange} />
      <Result input={userInput} />
    </>
  );
}

export default App;
