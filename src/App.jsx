import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import CarouselComponent from "./component/CarouselComponent";

function App() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <h2>My Image Carousel</h2>
      <CarouselComponent />
    </div>
  );
}

export default App;
