import React from 'react'
import { assets } from '../assets/assets'

const Footer = () => {
  return (
    <div className='mt-40'>
      <div className='bg-gradient-to-br from-primary-light via-white to-accent-light rounded-t-[4rem] pt-20 pb-10 px-6 md:px-16'>
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12'>
          <div className='lg:col-span-2'>
            <img className='mb-6 w-48 drop-shadow-lg' src={assets.screenshot} alt="" />
            <p className='text-text-secondary leading-relaxed max-w-md mb-8 text-base'>
              ZenPulse — your trusted partner for accessible mental healthcare. Connect with certified professionals, explore wellness programs, and experience secure teleconsultations — all in one platform. 🌟
            </p>
            <div className='flex gap-4'>
              <div className='w-12 h-12 rounded-2xl bg-gradient-to-br from-primary to-primary-dark flex items-center justify-center cursor-pointer hover:scale-110 transition-all shadow-lg text-white text-xl'>f</div>
              <div className='w-12 h-12 rounded-2xl bg-gradient-to-br from-cyan-400 to-cyan-600 flex items-center justify-center cursor-pointer hover:scale-110 transition-all shadow-lg text-white text-xl'>t</div>
              <div className='w-12 h-12 rounded-2xl bg-gradient-to-br from-accent to-pink-600 flex items-center justify-center cursor-pointer hover:scale-110 transition-all shadow-lg text-white text-xl'>in</div>
            </div>
          </div>

          <div>
            <p className='text-xl font-bold text-text-primary mb-6 flex items-center gap-2'>
              <span className='text-2xl'>🏢</span>
              Company
            </p>
            <ul className='flex flex-col gap-4 text-text-secondary font-medium'>
              <li className='hover:text-primary cursor-pointer transition-all hover:translate-x-2'>→ Home</li>
              <li className='hover:text-primary cursor-pointer transition-all hover:translate-x-2'>→ About us</li>
              <li className='hover:text-primary cursor-pointer transition-all hover:translate-x-2'>→ Services</li>
              <li className='hover:text-primary cursor-pointer transition-all hover:translate-x-2'>→ Privacy policy</li>
            </ul>
          </div>

          <div>
            <p className='text-xl font-bold text-text-primary mb-6 flex items-center gap-2'>
              <span className='text-2xl'>📞</span>
              Contact Us
            </p>
            <ul className='flex flex-col gap-4 text-text-secondary font-medium'>
              <li className='hover:text-primary cursor-pointer transition-all'>📱 +91 7888604202</li>
              <li className='hover:text-primary cursor-pointer transition-all'>✉️ zenpulse@gmail.com</li>
            </ul>
          </div>
        </div>

        <div className='border-t-2 border-primary-light pt-8'>
          <p className='text-sm text-center text-text-secondary font-medium'>© 2025 ZenPulse. Made with ❤️ for your health and wellness.</p>
        </div>
      </div>
    </div>
  )
}

export default Footer
