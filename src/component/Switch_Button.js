import { useState } from "react";
import '../App.css';

function Switch_Button() {
  const [isOn, setIsOn] = useState(false);

  return (
    <label className="toggle">
      <input
        type="checkbox"
        checked={isOn}
        onChange={() => setIsOn(!isOn)}
      />
      <span className="toggle-slider"></span>
    </label>
  );
}

export default Switch_Button;
