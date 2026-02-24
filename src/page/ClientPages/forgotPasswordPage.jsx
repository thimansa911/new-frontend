import { useState } from "react";
import { FaLock } from "react-icons/fa";
import toast from "react-hot-toast";
import axios from "axios"
import { useNavigate } from "react-router-dom";

export default function ForgotPassword(){

    const [emailSent, setEmailSent] = useState(false)
    const [email, setEmail] = useState("")
    const [otp, setOtp] = useState("")
    const navigate = useNavigate()
    const [newPassword, setNewPassword] = useState("")
    const [confirmPassword, setConfirmPassword] = useState("")

    async function sendOTP(){
        try{
            await axios.post(import.meta.env.VITE_BACKEND_URL+"/api/user/send-otp",{ email : email })
            toast.success("OTP send successfully")
            setEmailSent(true)
        }catch{
            console.error()
            toast.error("Failed to send OTP")
        }
    }
    async function resetPassword(){
        if(newPassword !== confirmPassword){
            toast.error("Passwords do not match")
            return;
        }

        try{
            await axios.post(import.meta.env.VITE_BACKEND_URL+"/api/user/reset-password",{
                email : email,
                otp: otp,
                newPassword: newPassword
            })
            toast.success("Password reset successfully")
            navigate("/")
        }catch{
            toast.error("Failed to reset Password")
        }

    }

    return(
        <div className="w-full h-full justify-center items-center flex">
            { !emailSent ? (  
            <div className="md:w-full md:h-110 md:shadow-none w-90 h-180 bg-white md:bg-gray-100 shadow-2xl justify-center items-center flex relative flex-col">
                <FaLock className="text-black text-6xl absolute top-40 md:top-8"/>
                <h1 className="text-blue-400 text-2xl font-bold">Reset Password</h1>
                <div className="w-80 h-45 flex items-center justify-center flex-col gap-5">
                    <input onChange={
                        (e)=> setEmail(e.target.value)
                    } autoComplete="email" className="border w-70 h-9 p-2" type="email" placeholder="Enter your email" ></input>
                    <button onClick={sendOTP} className="active:bg-blue-400 text-center w-40 h-10 active:translate-y-1 bg-blue-500 text-white">Send OTP</button>                
                </div>
            </div>
           ): (
            <div className="gap-10 md:w-full md:h-110 md:shadow-none w-90 h-180 bg-white md:bg-gray-100 shadow-2xl justify-center items-center flex relative flex-col">
                <FaLock className="text-black text-6xl absolute top-40 md:top-8"/>
                <h1 className="text-blue-400 text-2xl font-bold">Reset Password</h1>
                <div className="w-80 h-45 flex items-center justify-center flex-col gap-5">
                    <input onChange={
                        (e)=> setOtp(e.target.value)
                    } className="border w-70 h-9 p-2" autoComplete="off" type="text" placeholder="Enter your OTP code" ></input>

                     <input onChange={
                        (e)=> setNewPassword(e.target.value)
                    } autoComplete="new-password" className="border w-70 h-9 p-2" type="password" placeholder="Enter your new password" ></input>

                     <input onChange={
                        (e)=> setConfirmPassword(e.target.value)
                    } autoComplete="new-password" className="border w-70 h-9 p-2" type="password" placeholder="Confirm your new password" ></input>
                    <button onClick={resetPassword} className="active:bg-blue-400 text-center w-40 h-10 active:translate-y-1 bg-blue-500 text-white">Verify OTP</button>                
                </div>
            </div>
           )} 
        </div>

    )
}