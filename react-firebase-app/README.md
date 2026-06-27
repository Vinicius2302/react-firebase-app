# React + Firebase App — Atividade (React Router Dom + Firebase)

Aplicação React com 3 páginas, React Router Dom, Firebase Authentication e Firestore.

## Páginas

| Rota | Página | Descrição |
|---|---|---|
| `/cadastro` | Cadastro | 5 campos + botão → cria usuário no Firebase Auth e salva no Firestore |
| `/login` | Login | 2 campos + botão → valida no Firebase Auth, redireciona para Principal |
| `/principal` | Principal | Exibe nome, sobrenome, data de nascimento e UID do usuário logado |

## Estrutura do projeto

```
react-firebase-app/
├── public/
│   └── index.html
├── src/
│   ├── pages/
│   │   ├── Cadastro.js      # Página de cadastro
│   │   ├── Login.js         # Página de login
│   │   └── Principal.js     # Página principal (dados do usuário)
│   ├── routes/
│   │   └── AppRoutes.js     # Arquivo de rotas (React Router Dom)
│   ├── services/
│   │   └── firebase.js      # Configuração do Firebase
│   ├── App.js               # Componente raiz (importa AppRoutes)
│   ├── index.js             # Ponto de entrada
│   └── index.css            # Estilos globais
├── package.json
└── .gitignore
```

---

## ⚙️ Como configurar o Firebase

### 1. Criar o projeto no Firebase Console

1. Acesse [https://console.firebase.google.com](https://console.firebase.google.com)
2. Clique em **Adicionar projeto** e dê um nome
3. Desative o Google Analytics (opcional) e crie o projeto

### 2. Registrar o app Web

1. Na tela inicial do projeto, clique no ícone **`</>`** (Web)
2. Dê um apelido ao app (ex: `react-firebase-app`) e clique em **Registrar app**
3. Copie o objeto `firebaseConfig` que aparece

### 3. Colar as credenciais no projeto

Abra `src/services/firebase.js` e substitua os valores:

```js
const firebaseConfig = {
  apiKey:            "SUA_API_KEY",
  authDomain:        "SEU_PROJETO.firebaseapp.com",
  projectId:         "SEU_PROJETO",
  storageBucket:     "SEU_PROJETO.appspot.com",
  messagingSenderId: "SEU_SENDER_ID",
  appId:             "SEU_APP_ID"
};
```

### 4. Habilitar Authentication (e-mail/senha)

1. No menu lateral do Firebase Console, vá em **Authentication**
2. Clique em **Começar** → aba **Sign-in method**
3. Clique em **E-mail/senha** → ative → salve

### 5. Criar o banco Firestore

1. No menu lateral, vá em **Firestore Database**
2. Clique em **Criar banco de dados**
3. Escolha **Modo de produção** (ou teste) e selecione uma região
4. Nas **Regras**, substitua o conteúdo por:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /usuarios/{uid} {
      allow read, write: if request.auth != null && request.auth.uid == uid;
    }
  }
}
```

---

## 🚀 Como rodar localmente

```bash
# 1. Instalar dependências
npm install

# 2. Rodar em modo de desenvolvimento
npm start
```

Acesse: [http://localhost:3000](http://localhost:3000)

---

## ☁️ Deploy na Vercel (hospedagem gratuita)

A Vercel é a forma mais rápida de hospedar o projeto publicamente.

### Opção A — Via interface web (mais simples)

1. Suba o projeto para o GitHub (sem a pasta `node_modules`)
2. Acesse [https://vercel.com](https://vercel.com) e crie uma conta gratuita
3. Clique em **Add New → Project**
4. Importe o repositório do GitHub
5. Clique em **Deploy** (a Vercel detecta React automaticamente)
6. Seu app estará disponível em uma URL pública `https://seu-projeto.vercel.app`

### Opção B — Via linha de comando

```bash
# Instalar a CLI da Vercel globalmente
npm install -g vercel

# Fazer o deploy (na pasta do projeto)
vercel

# Para produção
vercel --prod
```

### Alternativa: Firebase Hosting

```bash
# Instalar Firebase CLI
npm install -g firebase-tools

# Login
firebase login

# Inicializar hosting no projeto
firebase init hosting
# → Selecione o projeto criado
# → Pasta de build: build
# → Single-page app: Yes

# Build e deploy
npm run build
firebase deploy
```

---

## Entrega em ZIP

Para entregar sem `node_modules`:

**PowerShell (Windows):**
```powershell
Remove-Item -Recurse -Force node_modules
```

Depois comprima a pasta em ZIP e entregue.
