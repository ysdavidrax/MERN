import React from 'react'
import { DotLottieReact } from '@lottiefiles/dotlottie-react';
export default function HeroSection() {
  
    return (
        <div className="bg-white pb-6 sm:pb-8 lg:pb-12">
            <div className="mx-auto max-w-screen-2xl px-4 md:px-8">

                <section className="flex flex-col justify-between gap-6 sm:gap-10 md:gap-16 lg:flex-row h-[77vh]">

                    <div className="flex flex-col items-center justify-center sm:text-center lg:items-start lg:py-12 lg:text-left xl:w-5/12 xl:py-24">
                        <h1 className="mb-8 text-4xl font-bold text-black sm:text-5xl md:mb-12 md:text-4xl">Hire the Right Advocate for Your Case</h1>

                        <p className="mb-8 leading-relaxed text-gray-500 md:mb-12 lg:w-4/5 xl:text-lg">Connect with experienced criminal and civil lawyers in just a few clicks. Get legal guidance, chat directly with advocates, and find the right expert for your case.</p>

                        <form className="flex w-full gap-2 md:max-w-md">

                            <a className="inline-block rounded bg-indigo-500 px-8 py-2 text-center text-sm font-semibold text-white outline-none ring-indigo-300 transition duration-100 hover:bg-indigo-600 focus-visible:ring active:bg-indigo-700 md:text-base" href="/signup">Sign up</a>
                        </form>
                    </div>

                    <div className="h-40 overflow-hidden rounded-lg bg-gray-100 shadow-lg lg:h-[30em] xl:w-5/12">
                        <DotLottieReact src="https://lottie.host/4d0ae89d-6c06-4679-93c8-e1a42bf6e963/o86V2XT5ty.lottie" loading="lazy" loop autoplay className="h-full w-full object-cover object-center" />
                    </div>

                </section>
            </div>
        </div>
    )
}
