"use client";
import axios from "axios";
import Link from "next/link";
import { useRouter } from "next/navigation";
import React from "react";
import toast from "react-hot-toast";

export default function ProfilePage() {
    const router = useRouter();
    const [data, setData] = React.useState("nothing")
    const logout = async () => {
        try {
            await axios.get("/api/users/logout")
            toast.success("user logout successfully");
            router.push('/login')
        } catch (error: any) {
            toast.error(error.message)
        }

    }

    const getUserDetails = async () => {
        const res = await axios.get('/api/users/me');
        console.log(res.data);
        if (res.data?.data?._id) {
            setData(res.data.data._id);
        } else {
            toast.error("User data could not be retrieved.");
        }

    }
    return (
        <div className="flex flex-col items-center  min-h-screen py-2">
            <h1>Profile</h1>
            <hr />
            <p>Profile Page</p>
            <h2 className="p-2 rounded-md bg-green-400">
                {data === "nothing" ? (
                    "No user Data"
                ) : (
                    <Link href={`/profile/${data}`} className="underline">
                        View Profile ({data})
                    </Link>
                )}
            </h2>
            <button onClick={logout} className=" bg-red-500 mt-2 text-white rounded-md p-2 text-xl hover:bg-red-400">
                Logout
            </button>
            <button onClick={getUserDetails} className=" bg-purple-400 mt-2 text-white rounded-md p-2 text-xl hover:bg-red-400">
                User Details
            </button>

        </div>
    )
}