export default async function UserProfile({params}: any){

    const {id} = await params;

    return(
        <div className="flex flex-col items-center  min-h-screen py-2">
            <h1>Detailed Profile</h1>
            <h1 className="text-4xl">
                Profile Detail page
            </h1>
            <span className="p-2 rounded bg-cyan-600 text-black">{id}</span>
        </div>
    )
}