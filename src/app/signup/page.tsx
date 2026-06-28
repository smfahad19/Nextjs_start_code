"use client"
import Link from "next/link"
import React, { useEffect } from "react"
import { useRouter } from "next/navigation"
import axios from "axios"
import toast from "react-hot-toast"

export default function SignupPage() {
    const router = useRouter();

    const [user, setUser] = React.useState({
        email: "",
        password: "",
        username: "",
    })
    const [buttonDisabled, setButtonDisabled] = React.useState(false)
    const [loading, setLoading] = React.useState(false)
    const [showPassword, setShowPassword] = React.useState(false)

    const onSignup = async () => {
        try {
            setLoading(true);
            await axios.post("/api/users/signup", user);
            toast.success("Account created Successfully", {
                duration: 5000
            })
            router.push("/login")

        } catch (error: any) {
            console.log("Signup failed", error.message);
            toast.error(error.message);
        } finally {
            setLoading(false);
        }
    }


    useEffect(() => {
        if (user.email.length > 0 && user.password.length > 0 && user.username.length > 0) {
            setButtonDisabled(false);
        } else {
            setButtonDisabled(true)
        }

    }, [user])

    return (
        <div className="flex flex-col justify-center items-center min-h-screen py-2">
            <h1 className="text-5xl mb-8 font-sans">Welcome to this <span className="font-serif text-blue-400">webiste</span></h1>
            <p className="text-4xl mb-6 font-serif" >{loading ? "Processing wait" : "Signup"}</p>
            <p className="text-xl mb-6">Need to Study new things signup now!</p>

            <label>Username</label>
            <input className="p-2 rounded-md text-black bg-gray-300 mb-4 focus:outline-none focus:border-gray-600" type="text" placeholder="Enter Name" value={user.username} onChange={(e) => {
                setUser({ ...user, username: e.target.value })
            }} />
            <label>email</label>
            <input className="p-2 rounded-md text-black bg-gray-300 mb-4 focus:outline-none focus:border-gray-600" type="email" placeholder="Enter email" value={user.email} onChange={(e) => {
                setUser({ ...user, email: e.target.value })
            }} />
            <label>password</label>
            <div>
                <input className="p-2 rounded-md text-black bg-gray-300 mb-4 focus:outline-none focus:border-gray-600" type={showPassword ? "text" : "password"} placeholder="Enter password" value={user.password} onChange={(e) => {
                    setUser({ ...user, password: e.target.value })
                }} />
                <button onClick={() => setShowPassword((prev) => !prev)} className="bg-amber-500 p-2 rounded-md ml-2">
                    {showPassword ? "Hide" : "Show"}
                </button>

            </div>
            <button
                onClick={onSignup}
                className="p-2 bg-blue-400 border-blue-600 rounded-md mb-3 focus:outline-none focus:border-blue-800 text-black">
                {buttonDisabled ? "No Signup" : "Signup"}
            </button>
            <span>
                Already have an account?
                <Link className="text-blue-400 ml-2" href="/login">Login</Link>
            </span>
        </div>
    )
}