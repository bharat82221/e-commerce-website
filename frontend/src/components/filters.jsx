import React from 'react'

const filters = () => {
  return (
    <section className='w-[18%] min-w-[240px] border-r border-gray-200 px-4 py-4 mt-20 h-[calc(100vh-80px)] overflow-hidden hover:overflow-y-auto'>
    <div className='mt-2 mb-7'>
        <select
          className="w-full px-4 py-2 rounded-lg border border-gray-300 bg-white
          focus:outline-none focus:ring-2 focus:ring-[#5C0D14]"
        >
          <option value="">Sort By :Recommended</option>
          <option>Price:High To Low</option>
          <option>Price:Low To High</option>
          <option>Popularity</option>
          <option>Rating</option>
        </select>
    </div>
    <div className="">

      {/* FILTER TITLE */}
      <h2 className="text-lg font-semibold text-gray-900 mb-4">
        FILTERS
      </h2>

      <hr />
      <br />
      {/* CATEGORY FILTER */}
      <div className="mb-6">
        <h3 className="text-sm font-semibold text-gray-900 mb-3 uppercase">
          Category
        </h3>

        {["Men", "Women", "Boys", "Girls"].map((item) => (
          <label key={item} className="flex items-center gap-2 mb-2 cursor-pointer">
            <input
              type="radio"
              name="category"
              className="accent-pink-600"
            />
            <span className="text-sm text-gray-800">{item}</span>
          </label>
        ))}
      </div>

      <hr />
      <br />
      {/* BRAND FILTER */}
      <div className="mb-6">
        <h3 className="text-sm font-semibold text-gray-900 mb-3 uppercase">
          Brand
        </h3>

        {[
          "HIGHLANDER",
          "Roadster",
          "Crimsoune Club",
          "Van Heusen",
          "Allen Solly",
          "Arrow",
          "Snitch",
          "Campus Sutra",
        ].map((brand) => (
          <label key={brand} className="flex items-center gap-2 mb-2 cursor-pointer">
            <input
              type="checkbox"
              className="accent-pink-600"
            />
            <span className="text-sm text-gray-800">{brand}</span>
          </label>
        ))}

        <button className="text-sm text-pink-600 mt-2">
          + More
        </button>
      </div>

      <hr />
      <br />
      {/* PRICE FILTER */}
      <div className="mb-6">
        <h3 className="text-sm font-semibold text-gray-900 mb-3 uppercase">
          Price
        </h3>

        <input
          type="range"
          min="100"
          max="10000"
          className="w-full accent-pink-600"
        />

        <div className="text-sm text-gray-700 mt-2">
          ₹100 - ₹10,000+
        </div>
      </div>

      <hr />
      <br />
      {/* COLOR FILTER */}
      <div className="mb-6">
        <h3 className="text-sm font-semibold text-gray-900 mb-3 uppercase">
          Color
        </h3>

        <div className="flex flex-col gap-2">
          {[
            { name: "Black", color: "bg-black" },
            { name: "White", color: "bg-white border" },
            { name: "Red", color: "bg-red-500" },
            { name: "Blue", color: "bg-blue-600" },
            { name: "Green", color: "bg-green-600" },
            { name: "Yellow", color: "bg-yellow-400" },
            { name: "Grey", color: "bg-gray-500" },
          ].map((item) => (
            <button
              key={item.name}
              className="flex items-center gap-3 group"
            >
              <span
                className={`w-5 h-5 rounded-full ${item.color} group-hover:ring-2 ring-gray-400`}
              />
              <span className="text-sm text-gray-800">
                {item.name}
              </span>
            </button>
          ))}
        </div>
      </div>

    </div>
    </section>
  )
}

export default filters
