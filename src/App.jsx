import { Route,Routes } from "react-router-dom"
import "bootstrap/dist/css/bootstrap.min.css"
import Register from "./pages/Register"
import Login from "./pages/Login"
import Navbar from "./components/Navbar"
import List from "./pages/List"

const App = () => {
  return (
    <div>
      <Navbar />
    <Routes>
      <Route path="/" element={<h1>Home</h1>} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
       <Route path="/book/list" element={<List />} />
       

    </Routes>
    </div>
  )
}

export default App 