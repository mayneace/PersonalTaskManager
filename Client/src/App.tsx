import { BrowserRouter, Route, Routes } from "react-router-dom";
import "./App.css";
import NavBar from "./Components/NavBar";
import Cover from "./Pages/Cover";
import MyTask from "./Pages/MyTask";
import NewTask from "./Pages/NewTask";
import Edit from "./Pages/Edit";

function App() {
  return (
    <>
      <BrowserRouter>
        <NavBar />
        <Routes>
          <Route path="/" element={<Cover />} />
          <Route path="/myTask" element={<MyTask />} />
          <Route path="/newTask" element={<NewTask />} />
          <Route path="/editTask" element={<Edit />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
