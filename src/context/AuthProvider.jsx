import { API_BASE_URL } from "../data/apiBaseUrl";
import { useCallback, useRef, useState } from "react";
import { AuthContext } from "./Context";
import { useNavigate } from "react-router";
import { toast } from "react-toastify";
import { toastIcons } from "../data/toastIcons.js";
import {
  clearDemoSession,
  DEMO_ACCOUNT_ID,
  openDemoSession,
  readDemoSession,
  requestDemoAccount,
} from "../data/demoSession.js";

function AuthProvider({ children }) {



  const [user, setUser] = useState(() => readDemoSession()?.user ?? null);
  const [errorServer, setErrorServer] = useState(false);
  const [loadingUser, setLoadingUser] = useState(false);
  const [loadingDemoAccount, setLoadingDemoAccount] = useState(false);
  const [demoAccountError, setDemoAccountError] = useState("");
  const signInPending = useRef(false);
  const isDemoAccount = user?.id === DEMO_ACCOUNT_ID;
  const accountFetch = useCallback(async (path, options) => {
    if (isDemoAccount) return requestDemoAccount(path, options);
    return fetch(`${API_BASE_URL}${path}`, options);
  }, [isDemoAccount]);


  let [fieldErrors, setFieldErrors] = useState(false);
  let [errorUser, setErrorUser] = useState(false);
  let navigate = useNavigate()

  async function startDemoAccount(returnToCheckout = false) {
    if (signInPending.current) return;
    signInPending.current = true;
    setLoadingDemoAccount(true);
    setDemoAccountError("");

    try {
      const catalogUrl = import.meta.env.VITE_API_URL?.trim() ? API_BASE_URL : null;
      const { user: demoUser } = await openDemoSession(catalogUrl);
      setUser(demoUser);
      toast.success("Your demo account is ready.", { icon: toastIcons.signedIn });
      navigate(returnToCheckout ? "/checkout" : `/account/${encodeURIComponent(demoUser.id)}`, { replace: returnToCheckout });
    } catch {
      setDemoAccountError("Could not start the demo account. Please try again.");
    } finally {
      signInPending.current = false;
      setLoadingDemoAccount(false);
    }
  }



async function login({email, password}, returnToCheckout = false) {
  if (signInPending.current) return;
  signInPending.current = true;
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
        clearDemoSession();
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
      signInPending.current = false;
      setLoadingUser(false);
    }
      
    }
    

    function handleLogout(message = "You have signed out.", icon = toastIcons.signedOut) {
      clearDemoSession();
      setUser(null);
      toast.success(message, { icon });
      navigate(isDemoAccount ? "/login" : "/", { replace: isDemoAccount });
    }
 
  
  


  return (
    <AuthContext
      value={{
        user,
        setUser,
        login,
        startDemoAccount,
        loadingDemoAccount,
        demoAccountError,
        isDemoAccount,
        accountFetch,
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
