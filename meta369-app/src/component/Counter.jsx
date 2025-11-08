import React from 'react'

function Counter() {
  return (
<>
<section className="bg-gray-900 text-white py-12 px-6 md:px-16">
      {/* Stats Section */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center mb-12">
        <div className="bg-gray-800 p-6 rounded-lg shadow-md">
          <h2 className="text-teal-700 text-3xl font-bold">10M+</h2>
          <p className="mt-2 text-sm uppercase tracking-wide text-gray-400">Total Market Value</p>
        </div>
        <div className="bg-gray-800 p-6 rounded-lg shadow-md">
          <h2 className="text-teal-700 text-3xl font-bold">10+</h2>
          <p className="mt-2 text-sm uppercase tracking-wide text-gray-400">Years Experience</p>
        </div>
        <div className="bg-gray-800 p-6 rounded-lg shadow-md">
          <h2 className="text-teal-700 text-3xl font-bold">80+</h2>
          <p className="mt-2 text-sm uppercase tracking-wide text-gray-400">Trading Strategies</p>
        </div>
        <div className="bg-gray-800 p-6 rounded-lg shadow-md">
          <h2 className="text-teal-700 text-3xl font-bold">12K+</h2>
          <p className="mt-2 text-sm uppercase tracking-wide text-gray-400">Active Trades</p>
        </div>
      </div>

      {/* Headline Section */}
      <div className=" text-center max-w-full mx-auto">
        <p className="text-3xl md:text-5xl font-bold leading-tight mb-6">
          Experience Advanced AI Trading Technology
                  with <span className='text-teal-600'> Maximum Profit Optimization </span> for Your Investments
        </p>
        <p className="text-sm md:text-base text-gray-400">
          AIMeta 360 supports investors seeking intelligent automation to streamline complex market analysis and eliminate repetitive trading tasks in the future of AI trading.
        </p>
      </div>
    </section>
  


</>  )
}

export default Counter