import { useState , useEffect } from "react"
import { useDispatch } from "react-redux"
import authService from "./appwrite/auth"
import {login,logout} from './store/authSlice'
import Header from './components/Header'
import Footer from "./components/Footer"
import { Outlet } from "react-router-dom"

const App = () => {
  const [loading, setLoading] = useState(true)
  const dispatch=useDispatch()

  useEffect(() => {
    authService.getUser()
    .then(userData => {
      if(userData){
        dispatch(login(userData))
      }
      else dispatch(logout())
    })
    .finally(()=>setLoading(false))
    },[])
  

  console.log(import.meta.env.VITE_APPWRITE_URL)
  return   loading ?
  <p>loading</p>
  : 
  <>
  <Header/>
  <Outlet/>
  <Footer/>
  </>
  
}

export default App