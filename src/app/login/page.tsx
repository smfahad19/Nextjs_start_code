"use client"
import Link from "next/link"
import React, { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import axios from "axios"
import toast from "react-hot-toast"

export default function LoginPage() {
    const router = useRouter()
    const [user, setUser] = useState({
        email: "",
        password: "",
    })

    const [enableButton, setEnableButton] = useState(false);

    const onLogin = async () => {
        try {
            const response = await axios.post('/api/users/login', user)
            console.log("Login success", response.data);

            router.push("/profile")
            toast.success("Login Successfully")

        } catch (error: any) {
            console.log("Login failed", error.message);
            toast.error("Invalid credentials", )

        }
    }

    useEffect(() => {
        if (user.email.length > 0 && user.password.length > 0) {
            setEnableButton(true);
        } else {
            setEnableButton(false);
        }
    }, [user])

    return (
        <div className="flex flex-col justify-center items-center min-h-screen py-2">
            <h1 className="text-5xl mb-8 font-sans">Welcome to this <span className="font-serif text-blue-400">webiste</span></h1>
            <p className="text-4xl mb-6 font-serif" >Login</p>
            <p className="text-xl mb-6">Need to Study new things Login now!</p>

            <label>email</label>
            <input
                className="p-2 rounded-md text-black bg-gray-300 mb-4 focus:outline-none focus:border-gray-600"
                type="email"
                placeholder="Enter email"
                value={user.email}
                onChange={(e) => setUser({ ...user, email: e.target.value })}
            />

            <label>password</label>
            <input
                className="p-2 rounded-md text-black bg-gray-300 mb-4 focus:outline-none focus:border-gray-600"
                type="password"
                placeholder="Enter password"
                value={user.password}
                onChange={(e) => setUser({ ...user, password: e.target.value })}
            />

            {/* Fixed button layout and disabled attribute */}
            <button
                onClick={onLogin}
                disabled={!enableButton}
                className={`p-2 border-blue-600 rounded-md mb-3 focus:outline-none focus:border-blue-800 text-black 
                    ${enableButton ? 'bg-blue-400 hover:bg-blue-500 cursor-pointer' : 'bg-gray-400 cursor-not-allowed'}`}
            >
                Login
            </button>

            <span>
                Dont have an account?
                <Link className="text-blue-400 ml-2" href="/signup">Signup</Link>
            </span>
        </div>
    )
}