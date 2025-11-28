import React from 'react'
import { assets } from '../assets/assets'

const Header = () => {
    return (
        <div className='relative overflow-hidden bg-gradient-to-br from-primary via-cyan-400 to-accent rounded-[3rem] shadow-2xl mb-16'>
            <div className='absolute inset-0 opacity-10'>
                <div className='absolute top-10 left-10 w-72 h-72 bg-white rounded-full blur-3xl'></div>
                <div className='absolute bottom-10 right-10 w-96 h-96 bg-accent rounded-full blur-3xl'></div>
            </div>
            
            <div className='flex flex-col md:flex-row items-center px-8 md:px-16 py-16 md:py-20 relative z-10 gap-8'>
                {/* --------- Header Left --------- */}
                <div className='md:w-1/2 flex flex-col items-start gap-6'>
                    <div className='inline-flex items-center gap-2 bg-white/20 backdrop-blur-md px-5 py-2 rounded-full border border-white/40'>
                        <span className='text-2xl'>🏥</span>
                        <span className='text-white font-semibold'>Healthcare Made Simple</span>
                    </div>
                    <h1 className='text-5xl md:text-6xl lg:text-7xl text-white font-bold leading-tight'>
                        Your Health,
                        <br/>
                        <span className='text-accent-light'>Our Priority</span>
                    </h1>
                    <p className='text-white/95 text-lg leading-relaxed max-w-lg'>
                        Connect with top-rated healthcare professionals instantly. Schedule appointments, get expert consultations, and take control of your wellness journey.
                    </p>
                    <div className='flex flex-wrap gap-4 mt-4'>
                        <a href='#speciality' className='btn-secondary flex items-center gap-3'>
                            <span>Book Now</span>
                            <span className='text-xl'>→</span>
                        </a>
                        <button className='px-8 py-3 bg-white/10 backdrop-blur-md border-2 border-white/40 text-white rounded-full font-semibold hover:bg-white/20 transition-all'>
                            Watch Demo 🎥
                        </button>
                    </div>
                    <div className='flex items-center gap-6 mt-6'>
                        <div className='text-center'>
                            <p className='text-3xl font-bold text-white'>500+</p>
                            <p className='text-white/80 text-sm'>Doctors</p>
                        </div>
                        <div className='w-px h-12 bg-white/30'></div>
                        <div className='text-center'>
                            <p className='text-3xl font-bold text-white'>10k+</p>
                            <p className='text-white/80 text-sm'>Patients</p>
                        </div>
                        <div className='w-px h-12 bg-white/30'></div>
                        <div className='text-center'>
                            <p className='text-3xl font-bold text-white'>50+</p>
                            <p className='text-white/80 text-sm'>Specialties</p>
                        </div>
                    </div>
                </div>

                {/* --------- Header Right --------- */}
                <div className='md:w-1/2 flex justify-center'>
                    <div className='relative'>
                        <div className='absolute inset-0 bg-white/30 rounded-[2.5rem] blur-2xl scale-105'></div>
                        <img className='relative w-full max-w-lg h-auto rounded-[2.5rem] shadow-2xl ring-4 ring-white/30' src={assets.header_img} alt="" />
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Header