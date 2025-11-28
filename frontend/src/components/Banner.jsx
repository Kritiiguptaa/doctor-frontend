import React from 'react'
import { assets } from '../assets/assets'
import { useNavigate } from 'react-router-dom'

const Banner = () => {

    const navigate = useNavigate()

    return (
        <div className='relative overflow-hidden bg-gradient-to-r from-accent via-pink-400 to-primary rounded-[3rem] shadow-2xl mx-6'>
            {/* Decorative blobs */}
            <div className='absolute top-10 right-10 w-64 h-64 bg-white/20 rounded-full blur-3xl'></div>
            <div className='absolute bottom-10 left-10 w-48 h-48 bg-white/10 rounded-full blur-2xl'></div>
            
            <div className='flex flex-col md:flex-row items-center px-8 md:px-16 py-16 md:py-20 relative z-10 gap-8'>
                {/* ------- Left Side ------- */}
                <div className='flex-1 text-center md:text-left space-y-6'>
                    <div className='inline-flex items-center gap-2 bg-white/20 backdrop-blur-md px-5 py-2 rounded-full border border-white/40'>
                        <span className='text-2xl'>🚀</span>
                        <span className='text-white font-semibold'>Get Started Today</span>
                    </div>
                    <h2 className='text-4xl sm:text-5xl md:text-6xl font-bold text-white leading-tight'>
                        Book Your Appointment
                        <br/>
                        <span className='text-white/90'>With 100+ Experts</span>
                    </h2>
                    <p className='text-white/95 text-lg max-w-lg'>
                        Join thousands of satisfied patients who trust our platform for quality healthcare. Start your wellness journey today! ✨
                    </p>
                    <div className='flex flex-col sm:flex-row gap-4 pt-4'>
                        <button onClick={() => { navigate('/login'); scrollTo(0, 0) }} className='bg-white text-primary px-10 py-4 rounded-full font-bold text-lg hover:scale-105 hover:shadow-2xl transition-all flex items-center justify-center gap-3 group'>
                            <span>Create Account</span>
                            <span className='text-xl group-hover:translate-x-1 transition-transform'>→</span>
                        </button>
                        <button className='bg-white/10 backdrop-blur-md border-2 border-white/40 text-white px-10 py-4 rounded-full font-bold text-lg hover:bg-white/20 transition-all'>
                            Learn More 📖
                        </button>
                    </div>
                    <div className='flex items-center gap-4 pt-6 justify-center md:justify-start'>
                        <div className='flex -space-x-3'>
                            <div className='w-12 h-12 rounded-full bg-white/30 border-2 border-white flex items-center justify-center text-xl'>👨</div>
                            <div className='w-12 h-12 rounded-full bg-white/30 border-2 border-white flex items-center justify-center text-xl'>👩</div>
                            <div className='w-12 h-12 rounded-full bg-white/30 border-2 border-white flex items-center justify-center text-xl'>👨</div>
                            <div className='w-12 h-12 rounded-full bg-white/30 border-2 border-white flex items-center justify-center font-bold text-white'>10k+</div>
                        </div>
                        <p className='text-white/90 font-semibold'>Happy Patients</p>
                    </div>
                </div>

                {/* ------- Right Side ------- */}
                <div className='hidden md:block md:w-1/2 lg:w-[400px] relative'>
                    <div className='absolute inset-0 bg-white/20 rounded-[2.5rem] blur-2xl scale-95'></div>
                    <img className='relative w-full h-auto drop-shadow-2xl' src={assets.appointment_img} alt="" />
                </div>
            </div>
        </div>
    )
}

export default Banner