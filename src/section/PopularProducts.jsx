import React, { useState } from 'react'
import { PopularProductCard } from '../components/index'
import { products } from "../constants";

function PopularProducts() {
  const [hoveredProduct, setHoveredProduct] = useState(false);

  const handleMouseEnter = (product) => {
    setHoveredProduct(product);
  };

  const handleMouseLeave = () => {
    setHoveredProduct(null);
  };

  return (
    <section id='products' className='max-container max-sm:mt-12 relative'>
      <div className='flex flex-col justify-start gap-5'>
        <h2 className='text-4xl font-palanquin font-bold'>
          Our <span className='text-coral-red'> Popular </span> Products
        </h2>
        <p className='lg:max-w-lg mt-2 font-montserrat text-slate-gray'>
          Experience top-notch quality and style with our sought-after
          selections. Discover a world of comfort, design, and value
        </p>
      </div>

      <div className='mt-16 grid lg:grid-cols-4 md:grid-cols-3 sm:grid-cols-2 grid-cols-1 sm:gap-6 gap-14 place-items-center'>
        {products.map((product) => (
          <div
            key={product.name}
            onMouseEnter={() => handleMouseEnter(product)}
            onMouseLeave={handleMouseLeave}
          >
            <PopularProductCard {...product} />
          </div>
        ))}
      </div>
      {hoveredProduct && (
        <div className={`pointer-events-none rounded-lg bg-gradient-to-br from-coral-red to-slate-500 hidden lg:block absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 p-2 overflow-hidden`}>
          <div className='animate-pulse top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white w-[500px] h-[800px] absolute'></div>
          <div className="card bg-base-100 w-96 shadow-xl">
            <div className="card-body">
              <h2 className="card-title">{hoveredProduct.name}</h2>
              <div className='flex gap-3'>
                <h2 className="card-title text-sm">Available Sizes: </h2>
                <div className='flex gap-2'>
                  <div className='text-xs flex w-5 h-5 border border-slate-500 rounded-full items-center justify-center'>S</div>
                  <div className='text-xs flex w-5 h-5 border border-slate-500 rounded-full justify-center items-center'>M</div>
                  <div className='text-xs flex w-5 h-5 border border-slate-500 rounded-full justify-center items-center'>L</div>
                  <div className='text-xs flex w-5 h-5 border border-slate-500 rounded-full justify-center items-center'>XL</div>
                </div>
              </div>
              <p className='font-semibold font-montserrat text-coral-red text-2xl leading-normal'>
                {hoveredProduct.price}
              </p>
            </div>
            <figure>
              <img className='mb-5'
                src={hoveredProduct.imgURL}
                alt={hoveredProduct.name} />
            </figure>
          </div>
        </div>
      )}
    </section>
  );
}

export default PopularProducts