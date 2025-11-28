import React, { useContext } from 'react'
import { useNavigate } from 'react-router-dom'
import { AppContext } from '../context/AppContext'
const TopDoctors = () => {

    const navigate = useNavigate()

    const { doctors } = useContext(AppContext)

    return (
        <div className='flex flex-col items-center gap-8 py-20 px-6'>
            <div className='text-center space-y-3 max-w-2xl'>
                <h1 className='text-4xl md:text-5xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent'>⭐ Featured Doctors</h1>
                <p className='text-text-secondary text-lg'>Meet our top-rated healthcare professionals trusted by thousands</p>
            </div>
            <div className='w-full grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 pt-8 max-w-7xl'>
                {doctors.slice(0, 10).map((item, index) => (
                    <div onClick={() => { navigate(`/appointment/${item._id}`); scrollTo(0, 0) }} className='bg-white border-2 border-border-light rounded-3xl overflow-hidden cursor-pointer hover:shadow-2xl hover:-translate-y-2 hover:border-primary transition-all duration-300 group' key={index}>
                        <img className='w-full bg-gradient-to-br from-primary-light to-accent-light group-hover:scale-105 transition-transform duration-300' src={item.image} alt="" />
                        <div className='p-5'>
                            <div className={`flex items-center gap-2 text-sm mb-3 font-semibold ${item.available ? 'text-green-500' : 'text-gray-400'}`}>
                                <span className={`w-3 h-3 rounded-full ${item.available ? 'bg-green-500 animate-pulse' : 'bg-gray-400'}`}></span>
                                <p>{item.available ? '✅ Available' : '⏸️ Busy'}</p>
                            </div>
                            <p className='text-text-primary text-lg font-bold mb-1 truncate'>{item.name}</p>
                            <p className='text-text-secondary text-sm font-medium'>{item.speciality}</p>
                        </div>
                    </div>
                ))}
            </div>
            <button onClick={() => { navigate('/doctors'); scrollTo(0, 0) }} className='btn-primary flex items-center gap-3 mt-6 group'>
                <span>View All Doctors</span>
                <span className='text-xl group-hover:translate-x-2 transition-transform'>→</span>
            </button>
        </div>

    )
}

export default TopDoctors