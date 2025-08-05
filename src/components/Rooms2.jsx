import React from 'react'
import { Link } from 'react-router-dom'

const Rooms2 = () => {
    return (
        <>

            <section class="py-24 relative">
                <div class="w-full max-w-7xl px-4 md:px-5 lg:px-5 mx-auto">
                    <div class="w-full justify-start items-center gap-12 grid lg:grid-cols-2 grid-cols-1">
                        <div
                            class="w-full justify-center items-start gap-6 grid sm:grid-cols-2 grid-cols-1 lg:order-first order-last">
                            <div class="pt-24 lg:justify-center sm:justify-end justify-start items-start gap-2.5 flex">
                                <img class=" rounded-xl object-cover" src="https://media.istockphoto.com/id/2162496231/photo/living-room-interior-with-lcd-tv-set-potted-plant-armchair-and-decorations.jpg?s=1024x1024&w=is&k=20&c=Kgat1CRo7Ou-Yh0lP1y_b_G-B7umyOCj-L8yq8oyfiE=" alt="about Us image" />
                            </div>
                            <img class="sm:ml-0 ml-auto rounded-xl object-cover" src="https://plus.unsplash.com/premium_photo-1675615667752-2ccda7042e7e?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8cm9vbXN8ZW58MHx8MHx8fDA%3D"
                                alt="about Us image" />
                        </div>
                        <div class="w-full flex-col justify-center lg:items-start items-center gap-10 inline-flex">
                            <div class="w-full flex-col justify-center items-start gap-8 flex">
                                <div class="w-full flex-col justify-start lg:items-start items-center gap-3 flex">
                                    <h2
                                        class="text-gray-900 text-4xl font-bold font-manrope leading-normal lg:text-start text-center">
                                        Empowering Luxury now </h2>
                                    <p class="text-gray-500 text-base font-normal leading-relaxed lg:text-start text-center">
                                        Our rooms are fancy and one of the best.
                                        Imagine a room that is so beautiful
                                        Spend your lovely time here ⭐</p>
                                </div>
                                <div class="w-full lg:justify-start justify-center items-center sm:gap-10 gap-5 inline-flex">
                                    <div class="flex-col justify-start items-start inline-flex">
                                        <h3 class="text-gray-900 text-4xl font-bold font-manrope leading-normal">33+</h3>
                                        <h6 class="text-gray-500 text-base font-normal leading-relaxed">Years of Experience👍</h6>
                                    </div>
                                    <div class="flex-col justify-start items-start inline-flex">
                                        <h4 class="text-gray-900 text-4xl font-bold font-manrope leading-normal">125+</h4>
                                        <h6 class="text-gray-500 text-base font-normal leading-relaxed">Dishes</h6>
                                    </div>
                                    <div class="flex-col justify-start items-start inline-flex">
                                        <h4 class="text-gray-900 text-4xl font-bold font-manrope leading-normal">100+</h4>
                                        <h6 class="text-gray-500 text-base font-normal leading-relaxed">Awards</h6>
                                    </div>
                                </div>
                            </div>
                            <button
                                class="sm:w-fit w-full px-3.5 py-2 bg-indigo-600 hover:bg-indigo-800 transition-all duration-700 ease-in-out rounded-lg shadow-[0px_1px_2px_0px_rgba(16,_24,_40,_0.05)] justify-center items-center flex">
                                <Link to={'/rooms/readmore'} class="px-1.5 text-white text-sm font-medium leading-6">Read More</Link>
                            </button>
                        </div>
                    </div>
                </div>
            </section>


        </>



    )
}

export default Rooms2