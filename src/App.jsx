import { useState } from "react";
import "./App.css";
import Header from "./Comps/Header";
import UserProfile from "./Comps/UserProfile";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <Header />
      <UserProfile />
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
    </>
  );
}

export default App;
