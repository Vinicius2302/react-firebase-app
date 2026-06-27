import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { doc, setDoc } from 'firebase/firestore';
import { auth, db } from '../services/firebase';

function Cadastro() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    nome:           '',
    sobrenome:      '',
    email:          '',
    senha:          '',
    dataNascimento: '',
  });

  const [loading,  setLoading]  = useState(false);
  const [feedback, setFeedback] = useState({ type: '', msg: '' });

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
    setFeedback({ type: '', msg: '' });
  }

  async function handleCadastrar() {
    const { nome, sobrenome, email, senha, dataNascimento } = form;

    // Validação básica dos campos
    if (!nome || !sobrenome || !email || !senha || !dataNascimento) {
      setFeedback({ type: 'error', msg: 'Preencha todos os campos antes de continuar.' });
      return;
    }
    if (senha.length < 6) {
      setFeedback({ type: 'error', msg: 'A senha deve ter pelo menos 6 caracteres.' });
      return;
    }

    setLoading(true);
    setFeedback({ type: '', msg: '' });

    try {
      // 1. Cria o usuário no Firebase Authentication (e-mail / senha)
      const credencial = await createUserWithEmailAndPassword(auth, email, senha);
      const uid = credencial.user.uid;

      // 2. Grava os dados adicionais no Firestore, incluindo o UID
      await setDoc(doc(db, 'usuarios', uid), {
        uid,
        nome,
        sobrenome,
        email,
        dataNascimento,
        criadoEm: new Date().toISOString(),
      });

      setFeedback({ type: 'success', msg: 'Cadastro realizado com sucesso! Redirecionando...' });

      // 3. Navega para a página principal após breve pausa
      setTimeout(() => navigate('/principal'), 1500);

    } catch (error) {
      const mensagens = {
        'auth/email-already-in-use': 'Este e-mail já está cadastrado.',
        'auth/invalid-email':        'E-mail inválido.',
        'auth/weak-password':        'Senha muito fraca. Use pelo menos 6 caracteres.',
      };
      setFeedback({
        type: 'error',
        msg:  mensagens[error.code] || `Erro: ${error.message}`,
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="page">
      <div className="card">

        {/* Cabeçalho */}
        <div className="card-header">
          <div className="card-icon">👤</div>
          <h1 className="card-title">Criar conta</h1>
          <p className="card-subtitle">Preencha seus dados para se cadastrar</p>
        </div>

        {/* Linha: Nome + Sobrenome */}
        <div className="form-row">
          <div className="form-group">
            <label className="form-label" htmlFor="nome">Nome</label>
            <input
              id="nome"
              name="nome"
              type="text"
              className="form-input"
              placeholder="João"
              value={form.nome}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="sobrenome">Sobrenome</label>
            <input
              id="sobrenome"
              name="sobrenome"
              type="text"
              className="form-input"
              placeholder="Silva"
              value={form.sobrenome}
              onChange={handleChange}
            />
          </div>
        </div>

        {/* E-mail */}
        <div className="form-group">
          <label className="form-label" htmlFor="email">E-mail</label>
          <input
            id="email"
            name="email"
            type="email"
            className="form-input"
            placeholder="joao@email.com"
            value={form.email}
            onChange={handleChange}
          />
        </div>

        {/* Senha */}
        <div className="form-group">
          <label className="form-label" htmlFor="senha">Senha</label>
          <input
            id="senha"
            name="senha"
            type="password"
            className="form-input"
            placeholder="Mínimo 6 caracteres"
            value={form.senha}
            onChange={handleChange}
          />
        </div>

        {/* Data de Nascimento */}
        <div className="form-group">
          <label className="form-label" htmlFor="dataNascimento">Data de Nascimento</label>
          <input
            id="dataNascimento"
            name="dataNascimento"
            type="date"
            className="form-input"
            value={form.dataNascimento}
            onChange={handleChange}
          />
        </div>

        {/* Botão de Cadastro */}
        <button
          className="btn-primary"
          onClick={handleCadastrar}
          disabled={loading}
        >
          {loading ? <><span className="spinner" />Cadastrando...</> : 'Cadastrar'}
        </button>

        {/* Feedback ao usuário */}
        {feedback.msg && (
          <div className={`feedback ${feedback.type}`}>
            {feedback.type === 'success' ? '✅' : '⚠️'} {feedback.msg}
          </div>
        )}

        {/* Link para login */}
        <div className="card-footer">
          Já tem uma conta? <Link to="/login">Entrar</Link>
        </div>

      </div>
    </div>
  );
}

export default Cadastro;
