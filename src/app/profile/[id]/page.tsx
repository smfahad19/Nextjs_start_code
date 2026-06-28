// src/app/profile/[id]/page.tsx
import { connect } from "@/src/app/dbConfig/dbConfig";
import User from "@/src/models/userModel";

// Database se user ka name lane ke liye function
async function getUserDetails(id: string) {
    try {
        await connect();
        // Database se sirf username aur email nikalenge, password nahi
        const user = await User.findOne({ _id: id }).select("username email");
        return user;
    } catch (error) {
        console.error("Error fetching user:", error);
        return null;
    }
}

export default async function UserProfile({ params }: any) {
    const resolvedParams = await params;
    const userId = resolvedParams.id;

    // 2. Database se user ka data fetch kiya
    const user = await getUserDetails(userId);

    return (
        <div className="flex flex-col items-center justify-center min-h-screen py-2 bg-black text-white gap-4">
            <h1 className="text-xl font-light text-gray-400">Detailed Profile</h1>
            <h1 className="text-4xl font-bold">Profile Detail page</h1>
            
            <div className="flex flex-col items-center gap-3 mt-4 bg-slate-900 p-6 rounded-lg border border-slate-800 min-w-[300px]">
                {/* 3. Agar user mil gaya toh uska username dikhao, warna Not Found */}
                {user ? (
                    <>
                        <span className="p-3 rounded bg-cyan-600 text-white font-bold text-xl w-full text-center">
                            Welcome, {user.username}!
                        </span>
                        <p className="text-sm text-gray-400 mt-1">Email: {user.email}</p>
                    </>
                ) : (
                    <span className="p-3 rounded bg-red-600 text-white font-semibold w-full text-center">
                        User Not Found
                    </span>
                )}
                
                <span className="text-xs text-gray-500 mt-2">ID: {userId}</span>
            </div>
        </div>
    );
}