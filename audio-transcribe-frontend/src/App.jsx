import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import heroImg from "./assets/hero.png";
import "./App.css";
import AudioUploader from "./AudioUploader";

function App() {
  const [count, setCount] = useState(0);

  return (
    <div className="bg-gray-800 h-screen p-10">
      <AudioUploader />
    </div>
  );
}

export default App;
