import Link from "next/link";

export default function Sidebar(){
    return(
        <aside className="w-64 flex flex-col h-screen text-white bg-gray-900">
            <div className="h-16 flex items-center justify-center text-xl fornt-bold border-b border-gray-700">
                DineFlow POS
            </div>
        <nav className="flex-1 p-4 space-y-2">
            <Link href="/restaurants" className="block p-3 bg-gray-800 rounded">Restaurants</Link>
            <Link href="/users" className="block p-3 bg-gray-800 rounded">users</Link>
            <Link href="/tables" className="block p-3 bg-gray-800 rounded">tables</Link>
            <Link href="/orders" className="block p-3 bg-gray-800 rounded">orders</Link>
            <Link href="/menucategories" className="block p-3 bg-gray-800 rounded">Menu Categories</Link>
            <Link href="/menuitems" className="block p-3 bg-gray-800 rounded">Menu Items</Link>
            <Link href="/orderitems" className="block p-3 bg-gray-800 rounded">Order Items</Link>
        </nav>
        
        </aside>
    )
}