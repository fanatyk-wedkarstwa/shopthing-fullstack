import Navbar from "./Components/NavBar.jsx";
import { BrowserRouter, Routes, Route } from "react-router";
import HomePage from "./HomePage";
import CreatePage from "./CreatePage";
import { useStore } from "./zustandStore.js";

function App() {
  const theme = useStore((state) => state.theme);

  return (
    <div
      className={`${theme ? "dark" : ""}  max-w-screen min-h-screen dark:bg-darkPurple bg-white flex flex-col`}
    >
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/create" element={<CreatePage />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
