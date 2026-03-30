import React from 'react'
import { useNavigate,Link } from "react-router-dom";
export default function Navbar() {
    const navigate = useNavigate();

    const handleCategoryClick = (path) => {
        const user = localStorage.getItem("user");

        if (!user) {
            navigate("/login", { state: { from: path } }); // ❌ not logged in
        } else {
            navigate(path); // ✅ go to category
        }
    };
    return (
        <header className="bg-white">
            <nav aria-label="Global" className="mx-auto flex max-w-7xl items-center justify-between p-6 lg:px-8">
                <div className="flex lg:flex-1">
                    <Link to="/" className="-m-1.5 p-1.5">
                        <span className="sr-only">Hire Wakeel</span>
                        <img src="https://tailwindcss.com/plus-assets/img/logos/mark.svg?color=indigo&shade=600" alt="" className="h-8 w-auto" />
                    </Link>
                </div>
                <div className="flex lg:hidden">
                    <button type="button" command="show-modal" commandfor="mobile-menu" className="-m-2.5 inline-flex items-center justify-center rounded-md p-2.5 text-gray-700">
                        <span className="sr-only">Open main menu</span>
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" data-slot="icon" aria-hidden="true" className="size-6">
                            <path d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" stroke-linecap="round" stroke-linejoin="round" />
                        </svg>
                    </button>
                </div>
                <el-popover-group className="hidden lg:flex lg:gap-x-12">
                    <Link to="/" className="text-sm/6 font-semibold text-gray-900">Home </Link>

                    <div className="relative">
                        <button popovertarget="desktop-menu-product" className="flex items-center gap-x-1 text-sm/6 font-semibold text-gray-900">
                            Categories
                            <svg viewBox="0 0 20 20" fill="currentColor" data-slot="icon" aria-hidden="true" className="size-5 flex-none text-gray-400">
                                <path d="M5.22 8.22a.75.75 0 0 1 1.06 0L10 11.94l3.72-3.72a.75.75 0 1 1 1.06 1.06l-4.25 4.25a.75.75 0 0 1-1.06 0L5.22 9.28a.75.75 0 0 1 0-1.06Z" clip-rule="evenodd" fill-rule="evenodd" />
                            </svg>
                        </button>

                        <el-popover id="desktop-menu-product" popover className="w-screen max-w-md overflow-hidden rounded-3xl bg-white shadow-lg outline-1 outline-gray-900/5 transition transition-discrete [--anchor-gap:--spacing(3)] backdrop:bg-transparent open:block data-closed:translate-y-1 data-closed:opacity-0 data-enter:duration-200 data-enter:ease-out data-leave:duration-150 data-leave:ease-in">
                            <div className="p-4">
                                <div className="group relative flex items-center gap-x-6 rounded-lg p-4 text-sm/6 hover:bg-gray-50">

                                    <div className="flex-auto">
                                        
                                        <button
                                            onClick={() => handleCategoryClick("/criminal")}
                                            className="block font-semibold text-gray-900"
                                        >
                                            Criminal Lawyers ⚖️
                                        </button>
                                        <p className="mt-1 text-gray-600">Handle cases like theft, assault, fraud, and other criminal offenses.</p>
                                    </div>
                                </div>
                                <div className="group relative flex items-center gap-x-6 rounded-lg p-4 text-sm/6 hover:bg-gray-50">

                                    <div className="flex-auto">
                                        <button
                                            onClick={() => handleCategoryClick("/civil")}
                                            className="block font-semibold text-gray-900"
                                        >
                                            Civil Lawyers 📜
                                        </button>
                                        <p className="mt-1 text-gray-600">Deal with disputes like property, contracts, family, and business matters.</p>
                                    </div>
                                </div>
                            </div>
                        </el-popover>
                    </div>

                    <Link to="/about" className="text-sm/6 font-semibold text-gray-900">About </Link>
                    <Link to="/contact" className="text-sm/6 font-semibold text-gray-900">Contact</Link>
                </el-popover-group>
                <div className="hidden lg:flex lg:flex-1 lg:justify-end">
                    <Link to="/login" className="text-sm/6 font-semibold text-gray-900">Log in <span aria-hidden="true">&rarr;</span></Link>
                </div>
            </nav>

        </header>

    )
}
