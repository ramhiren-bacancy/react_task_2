import { Navigate, Outlet } from 'react-router-dom'

const ProtectedRoute = () => {
    const token = localStorage.getItem("token")

    if(!token){
        console.log("No token")
        return <Navigate to={'/login'} replace/>
    }
  return (
    <>
      <Outlet/>
    </>
  )
}

export default ProtectedRoute
