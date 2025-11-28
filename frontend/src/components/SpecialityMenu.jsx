import React from 'react'
import { specialityData } from '../assets/assets'
import { Link } from 'react-router-dom'

const SpecialityMenu = () => {
    return (
        <div id='speciality' className='flex flex-col items-center gap-6 py-20 px-6'>
            <div className='text-center space-y-3 max-w-2xl'>
                <h1 className='text-4xl md:text-5xl font-bold bg-gradient-to-r from-primary via-cyan-500 to-accent bg-clip-text text-transparent'>🎯 Find Your Specialty</h1>
                <p className='text-text-secondary text-lg'>Explore our diverse range of medical specialties and connect with expert professionals</p>
            </div>
            <div className='flex sm:justify-center gap-6 pt-8 w-full overflow-x-auto pb-4 px-2 scrollbar-hide'>
                {specialityData.map((item, index) => (
                    <Link to={`/doctors/${item.speciality}`} onClick={() => scrollTo(0, 0)} className='group flex flex-col items-center gap-3 cursor-pointer flex-shrink-0 transition-all duration-300' key={index}>
                        <div className='relative'>
                            <div className='absolute inset-0 bg-gradient-to-br from-primary to-accent rounded-3xl blur-lg opacity-0 group-hover:opacity-60 transition-all duration-300 scale-90 group-hover:scale-100'></div>
                            <div className='relative bg-white p-6 rounded-3xl shadow-md group-hover:shadow-2xl border-2 border-border-light group-hover:border-primary transition-all duration-300 group-hover:-translate-y-2'>
                                <img className='w-16 sm:w-20 transition-transform duration-300 group-hover:scale-110' src={item.image} alt="" />
                            </div>
                        </div>
                        <p className='text-sm font-semibold text-text-primary group-hover:text-primary transition-colors text-center'>{item.speciality}</p>
                    </Link>
                ))}
            </div>
        </div>
    )
}

export default SpecialityMenu