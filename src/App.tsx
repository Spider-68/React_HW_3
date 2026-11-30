import { useState } from "react";
import "./App.css";
import Restaurant from "./components/Restaurant";
import Login from "./components/Login";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <Restaurant
        title="Nihonryori"
        adress="c. Kyiv, st. Kyivska 35"
        rait={4.8}
        image="https://i.pinimg.com/736x/30/70/64/3070641cf78b9744e5db5f73290c5206.jpg"
        kitchenType="Japanese"
      />
      <hr />
      <Login />
    </>
  );
}

export default App;
