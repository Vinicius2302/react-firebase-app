import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../services/firebase';

function Login() {
  const navigate = useNavigate();

  const [email,    setEmail]    = useState('');
  const [senha,    setSenha]    = useState('');
  const [loading,  setLoading]  = useState(false);
  const [feedback, setFeedback] = useState({ type: '', msg: '' });

  async function handleAcessar() {
    if (!email || !senha) {
      setFeedback({ type: 'error', msg: 'Informe o e-mail e a senha.' });
      return;
    }

    setLoading(true);
    setFeedback({ type: '', msg: '' });

    try {
      // Valida as credenciais no Firebase Authentication
      await signInWithEmailAndPassword(auth, email, senha);

      // Sucesso: redireciona para a página principal
      navigate('/principal');

    } catch (error) {
      const mensagens = {
        'auth/user-not-found':      'Usuário não está cadastrado.',
        'auth/wrong-password':      'Usuário ou senha incorretos.',
        'auth/invalid-email':       'E-mail inválido.',
        'auth/invalid-credential':  'Usuário não está cadastrado ou a senha está incorreta.',
        'auth/too-many-requests':   'Muitas tentativas. Tente novamente em alguns minutos.',
      };
      setFeedback({
        type: 'error',
        msg:  mensagens[error.code] || 'Usuário não está cadastrado.',
      });
    } finally {
      setLoading(false);
    }
  }

  function handleKeyDown(e) {
    if (e.key === 'Enter') handleAcessar();
  }

  return (
    <div className="page">
      <div className="card">

        {/* Cabeçalho */}
        <div className="card-header">
          <div className="card-icon">🔐</div>
          <h1 className="card-title">Entrar</h1>
          <p className="card-subtitle">Acesse com seu e-mail e senha</p>
        </div>

        {/* E-mail */}
        <div className="form-group">
          <label className="form-label" htmlFor="email">E-mail</label>
          <input
            id="email"
            type="email"
            className="form-input"
            placeholder="seu@email.com"
            value={email}
            onChange={(e) => { setEmail(e.target.value); setFeedback({ type: '', msg: '' }); }}
            onKeyDown={handleKeyDown}
          />
        </div>

        {/* Senha */}
        <div className="form-group">
          <label className="form-label" htmlFor="senha">Senha</label>
          <input
            id="senha"
            type="password"
            className="form-input"
            placeholder="••••••••"
            value={senha}
            onChange={(e) => { setSenha(e.target.value); setFeedback({ type: '', msg: '' }); }}
            onKeyDown={handleKeyDown}
          />
        </div>

        {/* Botão Acessar */}
        <button
          className="btn-primary"
          onClick={handleAcessar}
          disabled={loading}
        >
          {loading ? <><span className="spinner" />Verificando...</> : 'Acessar'}
        </button>

        {/* Feedback ao usuário */}
        {feedback.msg && (
          <div className={`feedback ${feedback.type}`}>
            {feedback.type === 'success' ? '✅' : '⚠️'} {feedback.msg}
          </div>
        )}

        {/* Link para cadastro */}
        <div className="card-footer">
          Não tem conta? <Link to="/cadastro">Cadastre-se</Link>
        </div>

      </div>
    </div>
  );
}

export default Login;
