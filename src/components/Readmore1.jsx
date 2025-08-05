import React from 'react'

function Readmore1() {
  return (
    <>

    <div className="basis-1/3 w-full border border-gray-100 dark:border-gray-600 rounded-md mt-6 md:mr-4">
  <div className="relative">
    
    <img 
      src="https://images.unsplash.com/photo-1618773928121-c32242e63f39?q=80&w=2670&auto=format&fit=crop&ixlib=rb-4.0.3"
      alt="Single room with amenities"
      className="w-full max-h-80 object-cover z-10 relative"
    />
    <div className="absolute z-20 bg-emerald-600 uppercase px-3 py-1 top-3 right-3 text-white text-sm">
      Wifi — TV (Cable)
    </div>
  </div>
  <div className="px-4">
    <p className="text-sm mt-3 text-gray-500 font-semibold">Saison room</p>
    <h2 className="text-2xl my-2 font-bold text-gray-700">
      <span className="text-emerald-600">Single</span> room
    </h2>
    <p className="text-sm mb-3 line-clamp-3 hover:line-clamp-none text-gray-500">
      You can cancel by 6pm on the day of arrival. Dogs must be requested in advance. Tap or hover to read more.
    </p>
  </div>
  <div className="flex justify-between py-3 px-4 border-t border-gray-100 dark:border-gray-600">
    <div className="text-gray-700 dark:text-gray-400 font-medium">$89.00 / Night</div>
    <div className="text-yellow-400 font-semibold">
      ★★★★<span className="text-gray-400">☆</span>
    </div>
  </div>
</div>

    </>
  )
}

export default Readmore1