import React from 'react'
import { useNavigate } from 'react-router-dom';
import Questions from './../../composants/Questions';

const Accueil = () => {
  const token = localStorage.getItem("token");
  const navigate = useNavigate();

  const VerificationToken = () => {
    if (token) return navigate('/ajouter_question');
    navigate('/connexion');
  }

  return (
    <div className="w-full">

      {/* Hero */}
      <div
        className="w-full px-10 py-10 mb-8 rounded-2xl flex items-center justify-between"
        style={{ background: 'linear-gradient(90deg, #6366f1, #8b5cf6, #ec4899, #f59e0b, #10b981)' }}>
        <div>
          <h1 className="text-white text-3xl font-bold mb-2">Bienvenue sur Mini Stack Overflow</h1>
          <p className="text-white/70 text-sm">Posez vos questions, aidez la communauté.</p>
        </div>
        <button
          onClick={VerificationToken}
          className="bg-white text-purple-600 font-bold text-sm px-6 py-2.5 rounded-xl hover:opacity-90 transition-all cursor-pointer whitespace-nowrap">
          + Ajouter une question
        </button>
      </div>

      {/* Liste des questions */}
      <Questions />

    </div>
  )
}

export default Accueil