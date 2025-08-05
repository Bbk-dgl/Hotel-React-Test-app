import React from 'react'
import { Link } from 'react-router-dom'

const Footers = () => {

    return (

        <footer className="bg-white shadow-sm dark:bg-blue-900">
            <div className="w-full max-w-screen-xl mx-auto p-4 md:py-8">
                <div className="sm:flex sm:items-center sm:justify-between">
                    <a
                        href="https://flowbite.com/"
                        className="flex items-center mb-4 sm:mb-0 space-x-3 rtl:space-x-reverse"
                    >
                        <img
                            src="https://images-platform.99static.com/sGQYhjrjFGtGB4nEoFrljGSEUcs=/72x0:1031x959/fit-in/500x500/projects-files/18/1810/181061/7e082d4f-8c4c-3721-9277-8d7d46a9beb3.png"
                            className="h-8"
                            alt="Flowbite Logo"
                        />
                        <span className="self-center text-2xl font-semibold whitespace-nowrap dark:text-white">
                            Hotel Home
                        </span>
                    </a>
                    <ul className="flex flex-wrap items-center mb-6 text-sm font-medium text-gray-500 sm:mb-0 dark:text-gray-400">
                        <li>
                            <Link to="/" className="hover:underline me-4 md:me-6">
                                Home
                            </Link>
                        </li>
                        <li>
                            <Link to="/about" className="hover:underline me-4 md:me-6">
                                About
                            </Link>
                        </li>
                        <li>
                            <Link to="/rooms" className="hover:underline me-4 md:me-6">
                                Rooms
                            </Link>
                        </li>
                        <li>
                           <Link to="/contact" className="hover:underline me-4 md:me-6">
                                Contacts
                            </Link>
                        </li>
                    </ul>
                </div>
                <hr className="my-6 border-gray-200 sm:mx-auto dark:border-gray-700 lg:my-8" />
                <span className="block text-sm text-gray-500 sm:text-center dark:text-gray-400">
                    © 2025{" "}
                    <a href="https://flowbite.com/" className="hover:underline">
                        Hotel Home™
                    </a>
                    . All Rights Reserved. Serving the nation on the earth.
                </span>
            </div>
        </footer>

    )
}
export default Footers