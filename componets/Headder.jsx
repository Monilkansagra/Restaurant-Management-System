export default function Headder(){
    return(
        <header className="h-16 flex text-white items-center justify-between px-6 shadow-md ">
            <h2 className="text-lg front-bold text-gray-800">Headder Part</h2>

            <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">Logout</button>
        </header>
    )
}