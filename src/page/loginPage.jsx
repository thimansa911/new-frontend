import { useState } from "react"
import axios from "axios"
import toast from "react-hot-toast"
import { useNavigate } from "react-router-dom"
import { useGoogleLogin } from "@react-oauth/google"
import { Link } from "react-router-dom"

function LoginPage(){

    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const navigate = useNavigate()
    const googleLogin = useGoogleLogin({
  flow: "implicit",   // ✅ VERY IMPORTANT
  onSuccess: async (tokenResponse) => {

    console.log("Google Response:", tokenResponse); // debug

    try {
      const res = await axios.post(
        import.meta.env.VITE_BACKEND_URL + "/api/user/google-login",
        {
          token: tokenResponse.access_token
        }
      );

      localStorage.setItem("token", res.data.token);
      toast.success("Login successful");

      if(res.data.role === "admin"){
        navigate("/admin");
      } else {
        navigate("/");
      }

    } catch (error) {
      console.log(error);
      toast.error("Login failed");
    }
  }
});

    function handleLogin(){

        if(!email || !password){
            toast.error("Please fill all fields")
            return
        }

        axios.put(import.meta.env.VITE_BACKEND_URL + "/api/user/login", {
            email: email,
            password: password  
        }).then(
            (response)=>{
                toast.success("Login successful")
                localStorage.setItem("token", response.data.token)

                if(response.data.role === "admin"){
                    navigate("/admin")
                }else{
                    if(response.data.role === "user"){
                        navigate("/")
                    }
                }
            }
        ).catch(
            (error)=>{
                console.log(error)
                toast.error("Login failed")
            }
        )
    }

    return(
        <div className="min-h-screen flex justify-center items-center bg-red-500 px-4">
            <div className="w-full max-w-sm bg-black rounded-2xl p-6">

                <h1 className="text-red-500 font-bold text-center text-3xl mb-6">
                    Login
                </h1>

                <div className="flex flex-col gap-4">

                    <div className="flex flex-col">
                        <h1 className="text-red-500 text-[16px] mb-1">
                            Email
                        </h1>
                        <input 
                            type="text" 
                            className="text-white p-3 border-white border-2 w-full rounded-lg bg-transparent"
                            onChange={(e)=>{ setEmail(e.target.value) }}
                        />
                    </div>

                    <div className="flex flex-col">
                        <h1 className="text-red-500 text-[16px] mb-1">
                            Password
                        </h1>
                        <input 
                            type="password" 
                            className="text-white p-3 border-white border-2 w-full rounded-lg bg-transparent"
                            onChange={(e)=>{ setPassword(e.target.value) }}
                        />
                    </div>

                </div>

                <div className="p-2 text-sm w-full h-12 flex flex-col items-center">
                    <div className="p-1"><h1 className="text-white">Forget Password ? <Link className="text-blue-300 cursor-pointer" to="/forget" >Reset Password</Link> from here</h1></div>
                    <div className="p-1"><h1 className="text-white">Don't have an account ? <Link className="text-blue-300 cursor-pointer" to="/register" >Sign up</Link> from here</h1></div>
                </div>

                <div className="flex justify-center mt-6">
                    <button 
                        className="bg-blue-400 w-full py-3 rounded-full text-[16px] font-semibold active:translate-y-1"
                        onClick={handleLogin}
                    >
                        Login
                    </button>
                </div>

                <div className="flex justify-center mt-4">
                    <button 
                        className="bg-white text-blue-500 w-full py-3 rounded-full text-[16px] font-semibold active:translate-y-1"
                        onClick={googleLogin}
                    >
                        Google Login
                    </button>
                </div>

            </div>
        </div>
    )
}

export default LoginPage
