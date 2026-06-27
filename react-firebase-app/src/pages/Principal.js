import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';
import { auth, db } from '../services/firebase';

// Formata "1990-06-19" → "19/06/1990"
function formatarData(dataISO) {
  if (!dataISO) return '—';
  const [ano, mes, dia] = dataISO.split('-');
  return `${dia}/${mes}/${ano}`;
}

function Principal() {
  const navigate = useNavigate();

  const [usuario, setUsuario] = useState(null);   // dados do Firestore
  const [loading, setLoading] = useState(true);
  const [erro,    setErro]    = useState('');

  useEffect(() => {
    // onAuthStateChanged garante que esperamos o Firebase inicializar
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (!user) {
        // Não há sessão ativa: redireciona para login
        navigate('/login');
        return;
      }

      try {
        // Busca o documento do usuário no Firestore usando o UID
        const ref  = doc(db, 'usuarios', user.uid);
        const snap = await getDoc(ref);

        if (snap.exists()) {
          setUsuario(snap.data());
        } else {
          setErro('Dados do usuário não encontrados no banco de dados.');
        }
      } catch (e) {
        setErro('Erro ao carregar os dados. Tente novamente.');
      } finally {
        setLoading(false);
      }
    });

    // Limpa o listener quando o componente desmonta
    return () => unsubscribe();
  }, [navigate]);

  async function handleSair() {
    await signOut(auth);
    navigate('/login');
  }

  // ── Estados de carregamento e erro ──────────────────────────
  if (loading) {
    return (
      <div className="page">
        <div className="card" style={{ textAlign: 'center' }}>
          <span className="spinner" style={{ width: 28, height: 28, borderWidth: 3 }} />
          <p style={{ marginTop: 16, color: 'var(--text-secondary)' }}>Carregando...</p>
        </div>
      </div>
    );
  }

  if (erro) {
    return (
      <div className="page">
        <div className="card">
          <div className="feedback error">⚠️ {erro}</div>
          <button className="btn-secondary" onClick={handleSair}>Voltar para o Login</button>
        </div>
      </div>
    );
  }

  // ── Iniciais para o avatar ──────────────────────────────────
  const iniciais = `${usuario.nome?.[0] ?? ''}${usuario.sobrenome?.[0] ?? ''}`.toUpperCase();

  return (
    <div className="page">
      <div className="profile-card">

        {/* Avatar com iniciais */}
        <div className="profile-avatar">{iniciais}</div>

        {/* Nome completo */}
        <div className="profile-name">{usuario.nome} {usuario.sobrenome}</div>
        <div className="profile-email">{usuario.email}</div>

        <div className="profile-divider" />

        {/* Campos de dados */}
        <div className="profile-field">
          <span className="profile-field-label">Nome</span>
          <span className="profile-field-value">{usuario.nome}</span>
        </div>

        <div className="profile-field">
          <span className="profile-field-label">Sobrenome</span>
          <span className="profile-field-value">{usuario.sobrenome}</span>
        </div>

        <div className="profile-field">
          <span className="profile-field-label">Data de Nascimento</span>
          <span className="profile-field-value">{formatarData(usuario.dataNascimento)}</span>
        </div>

        <div className="profile-field">
          <span className="profile-field-label">E-mail</span>
          <span className="profile-field-value">{usuario.email}</span>
        </div>

        {/* UID do usuário */}
        <div className="uid-badge" title={usuario.uid}>
          UID: {usuario.uid}
        </div>

        {/* Botão de sair */}
        <button className="btn-secondary" onClick={handleSair} style={{ marginTop: 24 }}>
          Sair
        </button>

      </div>
    </div>
  );
}

export default Principal;
