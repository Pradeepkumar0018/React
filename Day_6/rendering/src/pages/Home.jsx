import { Link } from "react-router-dom"

const Home = () => {
  return (
    <>
    <div className="p-10 bg-red-700 flex gap-10 justify-center items-center">
        <Link to="/string" className="bg-amber-300 p-2 rounded ">String Rendering</Link>
        <Link to="/number" className="bg-amber-300 p-2 rounded ">Number Rendering</Link>
        <Link to="/boolean" className="bg-amber-300 p-2 rounded ">Boolean Rendering</Link>
        <Link to="/null" className="bg-amber-300 p-2 rounded ">Null & Undefined Rendering</Link>

    </div>
    </>
    
  )
}

export default Home