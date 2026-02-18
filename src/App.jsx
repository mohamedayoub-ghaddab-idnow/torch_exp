import { useState } from "react";
import "./App.css";
import LiveSwitchTorchControl from "./components/LiveSwitchTorchControl";

function App() {
  return (
    <div className="App">
      <h1>LiveSwitch Torch Control POC</h1>
      <p>
        This demo shows how to control the device torch/flashlight using
        LiveSwitch library
      </p>
      <LiveSwitchTorchControl />
    </div>
  );
}

export default App;
