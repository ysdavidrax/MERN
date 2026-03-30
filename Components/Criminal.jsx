import React from 'react'
import { useNavigate } from "react-router-dom";
export default function Criminal() {
    const navigate = useNavigate();
    const handleLogout = () => {
        localStorage.removeItem("user");
        navigate("/");
    };
    // Bina state aur useEffect ke direct data nikalna
    const savedData = localStorage.getItem("user");
    const user = savedData ? JSON.parse(savedData) : { name: "Guest" };
    return (

        <div class="bg-white py-6 sm:py-8 lg:py-12">
            <div class="mx-auto max-w-screen-2xl px-4 md:px-8">
                <div class="mb-6 flex items-end justify-between gap-4">
                    <h2 class="text-2xl font-bold text-gray-800 lg:text-3xl">Welcome {user.name}</h2>
                    <button
                        onClick={handleLogout}
                        className="inline-block rounded-lg border bg-white px-4 py-2 text-center text-sm font-semibold text-gray-500 outline-none ring-indigo-300 transition duration-100 hover:bg-gray-100 focus-visible:ring active:bg-gray-200 md:px-8 md:py-3 md:text-base"
                    >
                        Logout
                    </button>

                </div>

                <div class="grid gap-x-4 gap-y-8 sm:grid-cols-2 md:gap-x-6 lg:grid-cols-3 xl:grid-cols-4">

                    <div>
                        <a href="#" class="group relative mb-2 block h-80 overflow-hidden rounded-lg bg-gray-100 lg:mb-3">
                            <img src="https://pbs.twimg.com/profile_images/1097711818611609600/ubHoaofB_400x400.jpg" loading="lazy" alt="Photo by Abhishek Mishra" class="h-full w-full object-cover object-center transition duration-200 group-hover:scale-110" />
                        </a>

                        <div>
                            <a href="#" class="hover:gray-800 mb-1 text-gray-500 transition duration-100 lg:text-lg">Harish salve</a>

                            <div class="flex items-end gap-2">
                                <span class="font-bold text-gray-800 lg:text-lg">₹50000.00/hearing</span>
                                <span class="mb-0.5 text-red-500 line-through">₹100000.00</span>
                            </div>
                            <button onClick={() => navigate("/chat", { state: { type: "criminal" } })}>
                                Chat Now
                            </button>
                        </div>
                    </div>

                    <div>
                        <a href="#" class="group relative mb-2 block h-80 overflow-hidden rounded-lg bg-gray-100 lg:mb-3">
                            <img src="https://cdn.lawctopus.com/wp-content/uploads/2014/02/Sidharth-Luthra-Distinguished-Alumni-Awards-organized.jpg" loading="lazy" alt="Photo by Galina N" class="h-full w-full object-cover object-center transition duration-200 group-hover:scale-110" />
                        </a>

                        <div>
                            <a href="#" class="hover:gray-800 mb-1 text-gray-500 transition duration-100 lg:text-lg">Sidharth Luthra</a>

                            <div class="flex items-end gap-2">
                                <span class="font-bold text-gray-800 lg:text-lg">₹45000.00/hearing</span>
                                <span class="mb-0.5 text-red-500 line-through">₹80000.00</span>
                            </div>
                            <button onClick={() => navigate("/chat", { state: { type: "criminal" } })}>
                                Chat Now
                            </button>
                        </div>
                    </div>

                    <div>
                        <a href="#" class="group relative mb-2 block h-80 overflow-hidden rounded-lg bg-gray-100 lg:mb-3">
                            <img src="https://www.livelaw.in/cms/wp-content/uploads/2016/10/Mukul-Rohatgi-Cover-pic.jpg" loading="lazy" alt="Photo by eniko kis" class="h-full w-full object-cover object-center transition duration-200 group-hover:scale-110" />
                        </a>

                        <div>
                            <a href="#" class="hover:gray-800 mb-1 text-gray-500 transition duration-100 lg:text-lg">Mukul Rohatgi</a>

                            <div class="flex items-end gap-2">
                                <span class="font-bold text-gray-800 lg:text-lg">₹40000.00/hearing</span>
                                <span class="mb-0.5 text-red-500 line-through">₹70000.00</span>
                            </div>
                            <button onClick={() => navigate("/chat", { state: { type: "criminal" } })}>
                                Chat Now
                            </button>
                        </div>
                    </div>

                    <div>
                        <a href="#" class="group relative mb-2 block h-80 overflow-hidden rounded-lg bg-gray-100 lg:mb-3">
                            <img src="https://media.licdn.com/dms/image/v2/D4D12AQGgV5I2OdaGPg/article-cover_image-shrink_600_2000/article-cover_image-shrink_600_2000/0/1716018744229?e=2147483647&v=beta&t=TGpI1Mk1JT_SAhL_1D-yJMiGy_5FwMvIhcRwLyNKgjY" loading="lazy" alt="Photo by Irene Kredenets" class="h-full w-full object-cover object-center transition duration-200 group-hover:scale-110" />
                        </a>

                        <div>
                            <a href="#" class="hover:gray-800 mb-1 text-gray-500 transition duration-100 lg:text-lg">Kapil Sibal</a>

                            <div class="flex items-end gap-2">
                                <span class="font-bold text-gray-800 lg:text-lg">₹38000.00/hearing</span>
                                <span class="mb-0.5 text-red-500 line-through">₹70000.00</span>
                            </div>
                            <button onClick={() => navigate("/chat", { state: { type: "criminal" } })}>
                                Chat Now
                            </button>
                        </div>
                    </div>



                </div>
            </div>
        </div>

    )
}
