import Datas from "./components/Datas"


const App = () => {
  
  const obj=[
    {
    ename:"Bala", erole:"Developer", estatus:"Active"
  },{
    ename:"Revanth",erole:"Tester",estatus:"Active"
  },{
    ename:"Karthi",erole:"Student",estatus:"Active"
  }] 
  
  return (
    <>
    <Datas datas= {obj}/> 
    </>
  )
}

export default App