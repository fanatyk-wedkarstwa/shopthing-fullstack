import Navbar from "./Components/Navbar"
import { BrowserRouter, Routes, Route } from "react-router";
import HomePage from "./HomePage";
import CreatePage from "./CreatePage";

function App() {
  return (
    <div className="max-w-screen min-h-screen dark:bg-darkPurple bg-zinc-200 flex flex-col">
      <BrowserRouter>
        <Navbar/>
        <Routes>
          <Route path="/" element={<HomePage/>}/>
          <Route path="/create" element={<CreatePage/>}/>
        </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App
