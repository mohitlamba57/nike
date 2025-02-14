import { useState } from 'react'
import './App.css'
import {Header, Footer, CustomerReviwes, Hero, PopularProducts, Services, SpecialOffer, Subscribe, SuperQuality} from './section/index'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className='max-w-screen-2x mx-auto relative'>
    <Header></Header>
    <section className='xl:padding-l wide:padding-r padding-b'>
        <Hero />
      </section>
      <section className='padding'>
        <PopularProducts />
      </section>
      <section className='padding'>
        <SuperQuality />
      </section>
      <section className='padding-x py-10'>
        <Services />
      </section>
      <section className='padding'>
        <SpecialOffer />
      </section>
      <section className='bg-pale-blue padding'>
        <CustomerReviwes />
      </section>
      <section className='padding-x sm:py-32 py-16 w-full'>
        <Subscribe />
      </section>
      <section className=' bg-black padding-x padding-t pb-8'>
        <Footer />
      </section>
    </div>
  )
}

export default App
