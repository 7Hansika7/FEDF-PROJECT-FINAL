import { useState } from "react";

function Calculator() {
  const [value, setValue] = useState("");

  return (
    <div>
      <h2>Calculator</h2>

      <input type="text" value={value} readOnly />

      <br /><br />

      <button onClick={() => setValue(value + "1")}>1</button>
      <button onClick={() => setValue(value + "2")}>2</button>
      <button onClick={() => setValue(value + "3")}>3</button>
      <button onClick={() => setValue(value + "+")}>+</button>

      <br />

      <button onClick={() => setValue(value + "4")}>4</button>
      <button onClick={() => setValue(value + "5")}>5</button>
      <button onClick={() => setValue(value + "6")}>6</button>
      <button onClick={() => setValue(value + "-")}>-</button>

      <br />

      <button onClick={() => setValue(value + "7")}>7</button>
      <button onClick={() => setValue(value + "8")}>8</button>
      <button onClick={() => setValue(value + "9")}>9</button>
      <button onClick={() => setValue(value + "*")}>*</button>

      <br />

      <button onClick={() => setValue("")}>C</button>
      <button onClick={() => setValue(value + "0")}>0</button>
      <button onClick={() => setValue(eval(value))}>=</button>
      <button onClick={() => setValue(value + "/")}>/</button>
    </div>
  );
}

export default Calculator;