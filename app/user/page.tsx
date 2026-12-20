"use client"
import LoginForm from "@/components/LoginForm"
import SignUpForm from "@/components/SignupForm"
import { Button } from "@/components/ui/button"
import { Ghost } from "lucide-react"
import { useState } from "react"
export default function User(){
    const [isLogin,setIsLogin]=useState(true)
    return(
        <div className="min-h-screen flex flex-col justify-center items-center content-center bg-black text-white">
            <div className="mb-4">
                <Button className="text-sm" onClick={(isLogin)=>setIsLogin(!isLogin)}
                    variant={"ghost"}>
                        {isLogin ? "Need a account: Create":"Login with your current account"}
                    </Button>
            </div>
{isLogin ? <LoginForm/> : <SignUpForm/>}
        </div>
    )
}