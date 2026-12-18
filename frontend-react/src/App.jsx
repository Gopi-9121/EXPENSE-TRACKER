import { useState } from 'react'
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css'
import Home from './Home'
import { BrowserRouter,Route,Routes } from 'react-router-dom';
import GetData from './GetData';
import EditExpense from './EditExpense';

function App() {
  const [count, setCount] = useState(0)

  return (
   <div>

     <h1>REACT COMPONENT</h1>
        <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />}></Route>
          <Route path="/get" element={<GetData />}></Route>
          <Route path="/edit/:expenseId" element={<EditExpense />}></Route>

        </Routes>
        </BrowserRouter>
       
       
    </div> 
  )
}

export default App
