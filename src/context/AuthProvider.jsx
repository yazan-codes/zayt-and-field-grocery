import { API_BASE_URL } from "../data/apiBaseUrl";
import {  useState } from "react";
import { AuthContext } from "./Context";
import { useNavigate } from "react-router";
import { toast } from "react-toastify";
import { toastIcons } from "../data/toastIcons.js";

function AuthProvider({ children }) {



  const [user, setUser] = useState(null);
  const [errorServer, setErrorServer] = useState(false);
  const [loadingUser, setLoadingUser] = useState(false);


  let [fieldErrors, setFieldErrors] = useState(false);
  let [errorUser, setErrorUser] = useState(false);
  let navigate = useNavigate()




async function login({email, password}, returnToCheckout = false) {
  setErrorUser(false);
  setErrorServer(false);
  setLoadingUser(true);
    try {
      let response = await fetch(
        `${API_BASE_URL}/users?email=${encodeURIComponent(email)}`,
      );
      if (!response.ok) {
        throw new Error("Failed to fetch user");
      }
      let data = await response.json();
    
      let userData = data.find((user) => user.password === password);
       if(userData){
        setErrorUser(false);
         setUser(userData);
         toast.success("You have signed in.", { icon: toastIcons.signedIn });
         navigate(returnToCheckout ? "/checkout" : "/", {
           replace: returnToCheckout,
         });
         console.log("Login successful");
       }else{
        setErrorUser(true)
          console.log("Invalid email or password");
        }
    } catch (errorServer) {
      setErrorServer(true);
      console.log(errorServer);
    } finally {
      setLoadingUser(false);
    }
      
    }
    

    function handleLogout(message = "You have signed out.", icon = toastIcons.signedOut) {
      setUser(null);
      toast.success(message, { icon });
      navigate("/");
    }
 
  
  


  return (
    <AuthContext
      value={{
        user,
        setUser,
        login,
        fieldErrors,
        setFieldErrors,
        errorUser,
        setErrorUser,
        loadingUser,
        errorServer,
        handleLogout,
        
      }}
    >
      {children}
    </AuthContext>
  );
}

export default AuthProvider;
