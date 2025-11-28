import React, { useContext, useEffect, useState } from 'react'
import { AppContext } from '../context/AppContext'
import { useNavigate, useParams } from 'react-router-dom'

const Doctors = () => {

  const { speciality } = useParams()

  const [filterDoc, setFilterDoc] = useState([])
  const [showFilter, setShowFilter] = useState(false)
  const navigate = useNavigate();

  const { doctors } = useContext(AppContext)

  const applyFilter = () => {
    if (speciality) {
      setFilterDoc(doctors.filter(doc => doc.speciality === speciality))
    } else {
      setFilterDoc(doctors)
    }
  }

  useEffect(() => {
    applyFilter()
  }, [doctors, speciality])

  return (
    <div className='animate-fade-in'>
      <div className='mb-10 text-center md:text-left'>
        <h1 className='text-4xl md:text-5xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent mb-3'>Discover Your Doctor</h1>
        <p className='text-text-secondary text-lg'>Connect with specialized healthcare professionals tailored to your needs ✨</p>
      </div>
      <div className='flex flex-col sm:flex-row items-start gap-8'>
        <button onClick={() => setShowFilter(!showFilter)} className={`py-3 px-6 border-2 rounded-full text-sm font-semibold transition-all sm:hidden shadow-md ${showFilter ? 'bg-gradient-to-r from-primary to-primary-dark text-white border-primary' : 'border-primary text-primary hover:bg-primary-light'}`}>🔍 Filter Specialties</button>
        <div className={`flex-col gap-3 text-sm sm:min-w-[240px] ${showFilter ? 'flex' : 'hidden sm:flex'}`}>
          <div className='bg-white p-4 rounded-3xl shadow-lg border-2 border-primary-light'>
            <p className='font-bold text-text-primary mb-4 text-lg flex items-center gap-2'>
              <span className='text-2xl'>🏥</span>
              Specialties
            </p>
            <p onClick={() => speciality === 'General physician' ? navigate('/doctors') : navigate('/doctors/General physician')} className={`w-[94vw] sm:w-auto px-5 py-3 border-2 border-border-light rounded-2xl transition-all cursor-pointer font-semibold ${speciality === 'General physician' ? 'bg-gradient-to-r from-primary to-primary-dark text-white border-primary shadow-md scale-105' : 'bg-white text-text-secondary hover:border-primary hover:bg-primary-light hover:scale-105'}`}>👨‍⚕️ General Physician</p>
            <p onClick={() => speciality === 'Psychiatrist' ? navigate('/doctors') : navigate('/doctors/Psychiatrist')} className={`w-[94vw] sm:w-auto px-5 py-3 border-2 border-border-light rounded-2xl transition-all cursor-pointer font-semibold mt-3 ${speciality === 'Psychiatrist' ? 'bg-gradient-to-r from-primary to-primary-dark text-white border-primary shadow-md scale-105' : 'bg-white text-text-secondary hover:border-primary hover:bg-primary-light hover:scale-105'}`}>🧠 Psychiatrist</p>
            <p onClick={() => speciality === 'Clinical Psychologist' ? navigate('/doctors') : navigate('/doctors/Clinical Psychologist')} className={`w-[94vw] sm:w-auto px-5 py-3 border-2 border-border-light rounded-2xl transition-all cursor-pointer font-semibold mt-3 ${speciality === 'Clinical Psychologist' ? 'bg-gradient-to-r from-primary to-primary-dark text-white border-primary shadow-md scale-105' : 'bg-white text-text-secondary hover:border-primary hover:bg-primary-light hover:scale-105'}`}>💭 Clinical Psychologist</p>
            <p onClick={() => speciality === 'Child Psychiatrist' ? navigate('/doctors') : navigate('/doctors/Child Psychiatrist')} className={`w-[94vw] sm:w-auto px-5 py-3 border-2 border-border-light rounded-2xl transition-all cursor-pointer font-semibold mt-3 ${speciality === 'Child Psychiatrist' ? 'bg-gradient-to-r from-primary to-primary-dark text-white border-primary shadow-md scale-105' : 'bg-white text-text-secondary hover:border-primary hover:bg-primary-light hover:scale-105'}`}>👶 Child Psychiatrist</p>
          </div>
        </div>
        <div className='w-full'>
          {filterDoc.length === 0 ? (
            <div className='text-center py-20 bg-white rounded-3xl shadow-lg border-2 border-primary-light'>
              <p className='text-6xl mb-4'>🏥</p>
              <p className='text-text-secondary text-lg'>No doctors available. Please check your backend connection.</p>
            </div>
          ) : (
            <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6'>
              {filterDoc.map((item, index) => (
                <div onClick={() => { navigate(`/appointment/${item._id}`); scrollTo(0, 0) }} className='bg-white border-2 border-border-light rounded-3xl overflow-hidden cursor-pointer hover:shadow-2xl hover:-translate-y-2 hover:border-primary transition-all duration-300 group' key={index}>
                  <img className='w-full bg-gradient-to-br from-primary-light to-accent-light group-hover:scale-105 transition-transform duration-300' src={item.image} alt="" />
                  <div className='p-5'>
                    <div className={`flex items-center gap-2 text-sm mb-3 font-semibold ${item.available ? 'text-green-500' : 'text-gray-400'}`}>
                      <span className={`w-3 h-3 rounded-full ${item.available ? 'bg-green-500 animate-pulse' : 'bg-gray-400'}`}></span>
                      <p>{item.available ? '✅ Available Now' : '⏸️ Not Available'}</p>
                    </div>
                    <p className='text-text-primary text-xl font-bold mb-1'>{item.name}</p>
                    <p className='text-text-secondary text-sm font-medium'>{item.speciality}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default Doctors