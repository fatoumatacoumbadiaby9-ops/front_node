import React from 'react'
import { NavLink, useNavigate } from 'react-router-dom'

const Navbar = () => {
  const navigate = useNavigate()
  const token = localStorage.getItem("token")

  const Deconnexion = () => {
    localStorage.removeItem("token")
    alert('Déconnexion réussie')
    navigate('/')
  }

  return (
    <div className='w-full h-16 flex items-center justify-between px-10 py-2 shadow-md'
      style={{ background: 'linear-gradient(90deg, #6366f1, #8b5cf6, #ec4899, #f59e0b, #10b981)' }}>
      
      {/* Logo */}
      <NavLink to="/" className="flex items-center gap-2 text-white font-bold text-[17px] no-underline">
        <span className="w-7 h-7 bg-white/20 rounded-lg flex items-center justify-center text-white font-extrabold text-sm">M</span>
        Mini Stack Overflow
      </NavLink>

      {/* Liens droite */}
      <div className="flex items-center gap-2">
        <NavLink to="/profil" className='text-white/85 text-sm font-medium px-3 py-1.5 rounded-lg hover:bg-white/15 transition-all no-underline'>
          Profil
        </NavLink>

        <div className="w-px h-5 bg-white/20 mx-1" />

        {token ? (
          <button
            onClick={Deconnexion}
            className="text-white text-sm font-semibold px-5 py-1.5 rounded-lg bg-white/10 border border-white/30 hover:bg-white/20 transition-all cursor-pointer">
            Se déconnecter
          </button>
        ) : (
          <div className="flex items-center gap-2">
            <NavLink
              to="/connexion"
              className="text-white text-sm font-semibold px-5 py-1.5 rounded-lg bg-white/15 border border-white/35 hover:bg-white/25 transition-all no-underline">
              Connexion
            </NavLink>
            <NavLink
              to="/inscription"
              className="text-purple-600 text-sm font-semibold px-5 py-1.5 rounded-lg bg-white hover:opacity-90 transition-all no-underline">
              Inscription
            </NavLink>
          </div>
        )}
      </div>
    </div>
  )
}

export default Navbar