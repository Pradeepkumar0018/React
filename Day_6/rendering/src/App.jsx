import { Route, Routes } from "react-router-dom"
import Navbar from "./components/Navbar"
import Home from "./pages/Home"
import StringRendering from  "./pages/StringRendering"
import NumberRendering from  "./pages/NumberRendering"
import Null_Undefined from  "./pages/Null_Undefined"
import BooleanRendering from  "./pages/BooleanRendering"


const App = () => {
  return (
    <>
    <Navbar/>
    <Routes>
      <Route path="/" element={<Home/>}/>
      <Route path="/string" element={<StringRendering/>}/>
      <Route path="/number" element={<NumberRendering/>}/>
      <Route path="/null" element={<Null_Undefined/>}/>
      <Route path="/boolean" element={<BooleanRendering/>}/>
    </Routes>
    </>
  )
}

export default App