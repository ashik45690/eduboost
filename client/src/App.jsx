import {BrowserRouter, Routes, Route} from 'react-router-dom'
import './App.css'
import Home from './assets/Components/Pages/Home'
import Dashboard from './assets/Components/Pages/Dashboard'
import CreateExams from './assets/Components/Exams/CreateExams'

function App() {
  
  return (
    <>
      

      <BrowserRouter>
      <Routes>
        <Route path='/' element={<Home/>}></Route>
        <Route path='/dash' element={<Dashboard/>}></Route>
        <Route path='/create-exam' element={<CreateExams/>}></Route>
      </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
