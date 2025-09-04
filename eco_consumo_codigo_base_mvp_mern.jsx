# EcoConsumo — Monorepo (client + server)

Abaixo está um MVP completo (full-stack) com React (Vite + Tailwind + Recharts) no front-end e Node.js (Express + Mongoose + JWT) no back-end. Inclui autenticação simples, cadastro de produtos e compras, relatórios mensais, cálculo de pegada de carbono por categoria, dicas personalizadas e ranking gamificado.

---

## Estrutura de pastas

```
EcoConsumo/
├─ README.md
├─ .gitignore
├─ .env.example
├─ package.json (raiz – scripts úteis)
├─ client/
│  ├─ index.html
│  ├─ package.json
│  ├─ vite.config.ts
│  ├─ tsconfig.json
│  ├─ postcss.config.cjs
│  ├─ tailwind.config.cjs
│  └─ src/
│     ├─ main.tsx
│     ├─ App.tsx
│     ├─ index.css
│     ├─ lib/api.ts
│     ├─ lib/carbon.ts
│     ├─ context/AuthContext.tsx
│     ├─ components/NavBar.tsx
│     ├─ components/Card.tsx
│     ├─ components/ProtectedRoute.tsx
│     ├─ pages/Login.tsx
│     ├─ pages/Register.tsx
│     ├─ pages/Dashboard.tsx
│     ├─ pages/Products.tsx
│     ├─ pages/Purchases.tsx
│     ├─ pages/Reports.tsx
│     ├─ pages/Tips.tsx
│     └─ pages/Leaderboard.tsx
└─ server/
   ├─ package.json
   ├─ .env.example
   ├─ src/
   │  ├─ index.ts
   │  ├─ config.ts
   │  ├─ db.ts
   │  ├─ middleware/auth.ts
   │  ├─ models/User.ts
   │  ├─ models/Product.ts
   │  ├─ models/Purchase.ts
   │  ├─ services/carbon.ts
   │  ├─ routes/auth.ts
   │  ├─ routes/products.ts
   │  ├─ routes/purchases.ts
   │  ├─ routes/reports.ts
   │  └─ routes/leaderboard.ts
   └─ tsconfig.json
```

---

## Arquivos – raiz

### `README.md`
```md
# EcoConsumo (MERN MVP)

Aplicação web para consumo consciente, controle de gastos e pegada de carbono.

## Rodando localmente

### Requisitos
- Node 18+
- MongoDB Atlas (ou Mongo local)

### Variáveis de ambiente
Crie arquivos `.env` em `server/` e `.env` na raiz ou use os exemplos abaixo.

**server/.env**
```
PORT=4000
MONGO_URI=mongodb+srv://<user>:<pass>@<cluster>/<db>?retryWrites=true&w=majority
JWT_SECRET=supersecret_change_me
CORS_ORIGIN=http://localhost:5173
```

**raiz .env (opcional para scripts)**
```
CLIENT_PORT=5173
SERVER_PORT=4000
```

### Instalação
```
# na raiz do repositório
npm run setup

# iniciar back-end e front-end em paralelo
npm run dev
```

Back-end: http://localhost:4000
Front-end: http://localhost:5173

## Deploy
- Front-end: Vercel (projeto em `client/`)
- Back-end: Render/Fly/railway.app (projeto em `server/`)
- Banco: MongoDB Atlas

Ajuste `CORS_ORIGIN` no servidor para o domínio do front.
```

### `.gitignore`
```gitignore
# raiz
node_modules
.env
.DS_Store

# client
client/node_modules
client/dist

# server
server/node_modules
```

### `.env.example`
```env
CLIENT_PORT=5173
SERVER_PORT=4000
```

### `package.json` (raiz)
```json
{
  "name": "ecoconsumo-monorepo",
  "private": true,
  "workspaces": ["client", "server"],
  "scripts": {
    "setup": "npm -w client i && npm -w server i",
    "dev": "concurrently \"npm -w server run dev\" \"npm -w client run dev\"",
    "build": "npm -w server run build && npm -w client run build",
    "lint": "npm -w client run lint",
    "start": "npm -w server start"
  },
  "devDependencies": {
    "concurrently": "^8.2.2"
  }
}
```

---

## Client (React + Vite + Tailwind)

### `client/package.json`
```json
{
  "name": "ecoconsumo-client",
  "version": "0.0.1",
  "private": true,
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "tsc -b && vite build",
    "preview": "vite preview",
    "lint": "eslint src --ext .ts,.tsx"
  },
  "dependencies": {
    "react": "^18.3.1",
    "react-dom": "^18.3.1",
    "react-router-dom": "^6.26.2",
    "recharts": "^2.12.7",
    "axios": "^1.7.2"
  },
  "devDependencies": {
    "@types/react": "^18.2.66",
    "@types/react-dom": "^18.2.22",
    "@typescript-eslint/eslint-plugin": "^7.13.1",
    "@typescript-eslint/parser": "^7.13.1",
    "autoprefixer": "^10.4.18",
    "eslint": "^8.57.0",
    "postcss": "^8.4.38",
    "tailwindcss": "^3.4.4",
    "typescript": "^5.5.4",
    "vite": "^5.3.3"
  }
}
```

### `client/vite.config.ts`
```ts
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173
  }
})
```

### `client/tsconfig.json`
```json
{
  "compilerOptions": {
    "target": "ES2020",
    "lib": ["ES2020", "DOM", "DOM.Iterable"],
    "jsx": "react-jsx",
    "module": "ESNext",
    "moduleResolution": "Bundler",
    "strict": true,
    "skipLibCheck": true,
    "baseUrl": ".",
    "paths": {}
  },
  "include": ["src"]
}
```

### `client/postcss.config.cjs`
```js
module.exports = {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
}
```

### `client/tailwind.config.cjs`
```js
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './index.html',
    './src/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}
```

### `client/index.html`
```html
<!doctype html>
<html lang="pt-br">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>EcoConsumo</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
```

### `client/src/index.css`
```css
@tailwind base;
@tailwind components;
@tailwind utilities;

:root { color-scheme: light dark; }
body { @apply bg-slate-50 text-slate-900 dark:bg-slate-900 dark:text-slate-100; }
.container { @apply max-w-6xl mx-auto px-4; }
.card { @apply rounded-2xl shadow p-4 bg-white dark:bg-slate-800; }
.btn { @apply rounded-2xl px-4 py-2 font-medium shadow; }
.btn-primary { @apply bg-emerald-600 text-white hover:bg-emerald-700; }
.input { @apply border rounded-xl px-3 py-2 w-full dark:bg-slate-700; }
.label { @apply text-sm font-semibold text-slate-600 dark:text-slate-300; }
.nav-link { @apply px-3 py-2 rounded-xl hover:bg-slate-200 dark:hover:bg-slate-700; }
```

### `client/src/lib/api.ts`
```ts
import axios from 'axios'

export const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:4000'

export const api = axios.create({
  baseURL: API_BASE + '/api',
})

export function setAuthToken(token?: string) {
  if (token) {
    api.defaults.headers.common['Authorization'] = `Bearer ${token}`
    localStorage.setItem('token', token)
  } else {
    delete api.defaults.headers.common['Authorization']
    localStorage.removeItem('token')
  }
}

export function bootstrapAuth() {
  const token = localStorage.getItem('token')
  if (token) setAuthToken(token)
}
```

### `client/src/lib/carbon.ts`
```ts
// fatores (kg CO2e) base por unidade – estimativas simplificadas para MVP
export const CATEGORY_FACTORS: Record<string, number> = {
  alimentacao: 2.0,
  vestuario: 6.0,
  eletronicos: 20.0,
  transporte: 3.5,
  casa: 1.2,
  outros: 1.0,
}

export function estimateCarbon(category: string, qty: number, perUnitOverride?: number) {
  const base = perUnitOverride ?? CATEGORY_FACTORS[category] ?? CATEGORY_FACTORS['outros']
  return base * Math.max(1, qty)
}
```

### `client/src/context/AuthContext.tsx`
```tsx
import React, { createContext, useContext, useEffect, useState } from 'react'
import { api, setAuthToken, bootstrapAuth } from '../lib/api'

type User = { id: string; name: string; email: string }

type AuthCtx = {
  user?: User
  token?: string
  login: (email: string, password: string) => Promise<void>
  register: (name: string, email: string, password: string) => Promise<void>
  logout: () => void
}

const Ctx = createContext<AuthCtx>({} as any)

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User>()
  const [token, setToken] = useState<string>()

  useEffect(() => { bootstrapAuth(); me() }, [])

  async function me() {
    try {
      const { data } = await api.get('/auth/me')
      setUser(data.user)
      setToken(localStorage.getItem('token') || undefined)
    } catch {}
  }

  async function login(email: string, password: string) {
    const { data } = await api.post('/auth/login', { email, password })
    setAuthToken(data.token)
    setUser(data.user)
    setToken(data.token)
  }

  async function register(name: string, email: string, password: string) {
    const { data } = await api.post('/auth/register', { name, email, password })
    setAuthToken(data.token)
    setUser(data.user)
    setToken(data.token)
  }

  function logout() {
    setAuthToken(undefined)
    setUser(undefined)
    setToken(undefined)
  }

  return <Ctx.Provider value={{ user, token, login, register, logout }}>{children}</Ctx.Provider>
}

export const useAuth = () => useContext(Ctx)
```

### `client/src/components/NavBar.tsx`
```tsx
import { Link, NavLink } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function NavBar() {
  const { user, logout } = useAuth()
  return (
    <nav className="bg-white/80 backdrop-blur border-b sticky top-0 z-10">
      <div className="container flex items-center justify-between py-3">
        <Link to="/" className="font-extrabold text-xl">EcoConsumo</Link>
        {user && (
          <div className="flex items-center gap-2">
            <NavLink to="/dashboard" className="nav-link">Dashboard</NavLink>
            <NavLink to="/produtos" className="nav-link">Produtos</NavLink>
            <NavLink to="/compras" className="nav-link">Compras</NavLink>
            <NavLink to="/relatorios" className="nav-link">Relatórios</NavLink>
            <NavLink to="/dicas" className="nav-link">Dicas</NavLink>
            <NavLink to="/ranking" className="nav-link">Ranking</NavLink>
            <button onClick={logout} className="btn">Sair</button>
          </div>
        )}
      </div>
    </nav>
  )
}
```

### `client/src/components/Card.tsx`
```tsx
import { ReactNode } from 'react'
export default function Card({ title, children }: { title?: string; children: ReactNode }) {
  return (
    <div className="card">
      {title && <h3 className="text-lg font-semibold mb-2">{title}</h3>}
      {children}
    </div>
  )
}
```

### `client/src/components/ProtectedRoute.tsx`
```tsx
import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function ProtectedRoute({ children }: { children: JSX.Element }) {
  const { user } = useAuth()
  if (!user) return <Navigate to="/login" replace />
  return children
}
```

### `client/src/main.tsx`
```tsx
import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import './index.css'
import { AuthProvider } from './context/AuthContext'
import NavBar from './components/NavBar'
import Login from './pages/Login'
import Register from './pages/Register'
import Dashboard from './pages/Dashboard'
import Products from './pages/Products'
import Purchases from './pages/Purchases'
import Reports from './pages/Reports'
import Tips from './pages/Tips'
import Leaderboard from './pages/Leaderboard'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <AuthProvider>
      <BrowserRouter>
        <NavBar />
        <div className="container py-6">
          <Routes>
            <Route path="/" element={<Navigate to="/dashboard" />} />
            <Route path="/login" element={<Login />} />
            <Route path="/registrar" element={<Register />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/produtos" element={<Products />} />
            <Route path="/compras" element={<Purchases />} />
            <Route path="/relatorios" element={<Reports />} />
            <Route path="/dicas" element={<Tips />} />
            <Route path="/ranking" element={<Leaderboard />} />
          </Routes>
        </div>
      </BrowserRouter>
    </AuthProvider>
  </React.StrictMode>
)
```

### `client/src/App.tsx`
```tsx
export default function App() { return null }
```

### `client/src/pages/Login.tsx`
```tsx
import { useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { Link, useNavigate } from 'react-router-dom'

export default function Login() {
  const { login } = useAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [err, setErr] = useState<string>()
  const nav = useNavigate()

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    setErr(undefined)
    try { await login(email, password); nav('/dashboard') } catch (e: any) { setErr(e?.response?.data?.message || 'Erro ao entrar') }
  }

  return (
    <div className="max-w-md mx-auto card">
      <h1 className="text-2xl font-bold mb-4">Entrar</h1>
      <form onSubmit={onSubmit} className="space-y-3">
        <div>
          <label className="label">E-mail</label>
          <input className="input" value={email} onChange={e=>setEmail(e.target.value)} />
        </div>
        <div>
          <label className="label">Senha</label>
          <input className="input" type="password" value={password} onChange={e=>setPassword(e.target.value)} />
        </div>
        {err && <p className="text-red-600 text-sm">{err}</p>}
        <button className="btn btn-primary w-full">Entrar</button>
      </form>
      <p className="text-sm mt-3">Novo aqui? <Link className="underline" to="/registrar">Criar conta</Link></p>
    </div>
  )
}
```

### `client/src/pages/Register.tsx`
```tsx
import { useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { useNavigate } from 'react-router-dom'

export default function Register() {
  const { register } = useAuth()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [err, setErr] = useState<string>()
  const nav = useNavigate()

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    setErr(undefined)
    try { await register(name, email, password); nav('/dashboard') } catch (e: any) { setErr(e?.response?.data?.message || 'Erro ao registrar') }
  }

  return (
    <div className="max-w-md mx-auto card">
      <h1 className="text-2xl font-bold mb-4">Criar conta</h1>
      <form onSubmit={onSubmit} className="space-y-3">
        <div>
          <label className="label">Nome</label>
          <input className="input" value={name} onChange={e=>setName(e.target.value)} />
        </div>
        <div>
          <label className="label">E-mail</label>
          <input className="input" value={email} onChange={e=>setEmail(e.target.value)} />
        </div>
        <div>
          <label className="label">Senha</label>
          <input className="input" type="password" value={password} onChange={e=>setPassword(e.target.value)} />
        </div>
        {err && <p className="text-red-600 text-sm">{err}</p>}
        <button className="btn btn-primary w-full">Registrar</button>
      </form>
    </div>
  )
}
```

### `client/src/pages/Dashboard.tsx`
```tsx
import { useEffect, useState } from 'react'
import Card from '../components/Card'
import { api } from '../lib/api'
import { PieChart, Pie, Tooltip, ResponsiveContainer, Cell } from 'recharts'

type Summary = {
  monthTotal: number
  categoryTotals: { category: string; total: number }[]
  monthCarbon: number
}

export default function Dashboard() {
  const [summary, setSummary] = useState<Summary>()

  useEffect(() => { (async () => {
    const { data } = await api.get('/reports/monthly-summary')
    setSummary(data)
  })() }, [])

  const data = summary?.categoryTotals?.map(c => ({ name: c.category, value: c.total })) || []

  return (
    <div className="grid md:grid-cols-3 gap-4">
      <Card title="Gasto do mês (R$)"><p className="text-3xl font-bold">{summary?.monthTotal?.toFixed(2) ?? '—'}</p></Card>
      <Card title="Pegada do mês (kg CO2e)"><p className="text-3xl font-bold">{summary?.monthCarbon?.toFixed(2) ?? '—'}</p></Card>
      <Card title="Categorias do mês">
        <div className="h-56">
          <ResponsiveContainer>
            <PieChart>
              <Pie data={data} dataKey="value" nameKey="name" label />
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </Card>
    </div>
  )
}
```

### `client/src/pages/Products.tsx`
```tsx
import { useEffect, useState } from 'react'
import Card from '../components/Card'
import { api } from '../lib/api'

export default function Products() {
  const [items, setItems] = useState<any[]>([])
  const [form, setForm] = useState({ name: '', category: 'alimentacao', carbonPerUnit: '' })

  async function load() { const { data } = await api.get('/products'); setItems(data) }
  useEffect(() => { load() }, [])

  async function add(e: React.FormEvent) {
    e.preventDefault()
    await api.post('/products', { name: form.name, category: form.category, carbonPerUnit: Number(form.carbonPerUnit) || undefined })
    setForm({ name: '', category: 'alimentacao', carbonPerUnit: '' })
    load()
  }

  async function remove(id: string) { await api.delete(`/products/${id}`); load() }

  return (
    <div className="grid md:grid-cols-2 gap-4">
      <Card title="Novo produto">
        <form onSubmit={add} className="space-y-2">
          <div>
            <label className="label">Nome</label>
            <input className="input" value={form.name} onChange={e=>setForm(f=>({...f, name:e.target.value}))} />
          </div>
          <div>
            <label className="label">Categoria</label>
            <select className="input" value={form.category} onChange={e=>setForm(f=>({...f, category:e.target.value}))}>
              <option value="alimentacao">Alimentação</option>
              <option value="vestuario">Vestuário</option>
              <option value="eletronicos">Eletrônicos</option>
              <option value="transporte">Transporte</option>
              <option value="casa">Casa</option>
              <option value="outros">Outros</option>
            </select>
          </div>
          <div>
            <label className="label">Pegada por unidade (kg CO2e) – opcional</label>
            <input className="input" value={form.carbonPerUnit} onChange={e=>setForm(f=>({...f, carbonPerUnit:e.target.value}))} />
          </div>
          <button className="btn btn-primary">Salvar</button>
        </form>
      </Card>

      <Card title="Produtos cadastrados">
        <ul className="divide-y">
          {items.map(p => (
            <li key={p._id} className="py-2 flex items-center justify-between">
              <div>
                <p className="font-medium">{p.name}</p>
                <p className="text-sm text-slate-500">{p.category} • {p.carbonPerUnit ? `${p.carbonPerUnit} kg CO2e/un` : 'fator padrão'}</p>
              </div>
              <button onClick={()=>remove(p._id)} className="btn">Remover</button>
            </li>
          ))}
        </ul>
      </Card>
    </div>
  )
}
```

### `client/src/pages/Purchases.tsx`
```tsx
import { useEffect, useState } from 'react'
import Card from '../components/Card'
import { api } from '../lib/api'

export default function Purchases() {
  const [products, setProducts] = useState<any[]>([])
  const [items, setItems] = useState<any[]>([])
  const [form, setForm] = useState({ productId: '', qty: 1, price: 0, date: new Date().toISOString().slice(0,10) })

  async function load() {
    const [a,b] = await Promise.all([
      api.get('/products'),
      api.get('/purchases'),
    ])
    setProducts(a.data)
    setItems(b.data)
  }
  useEffect(() => { load() }, [])

  async function add(e: React.FormEvent) {
    e.preventDefault()
    await api.post('/purchases', form)
    setForm(f=>({...f, qty:1, price:0}))
    load()
  }

  async function remove(id: string) { await api.delete(`/purchases/${id}`); load() }

  return (
    <div className="grid md:grid-cols-2 gap-4">
      <Card title="Cadastrar compra">
        <form onSubmit={add} className="space-y-2">
          <div>
            <label className="label">Produto</label>
            <select className="input" value={form.productId} onChange={e=>setForm(f=>({...f, productId:e.target.value}))}>
              <option value="">Selecione…</option>
              {products.map(p => <option key={p._id} value={p._id}>{p.name}</option>)}
            </select>
          </div>
          <div className="grid grid-cols-3 gap-2">
            <div>
              <label className="label">Qtd.</label>
              <input className="input" type="number" min={1} value={form.qty} onChange={e=>setForm(f=>({...f, qty:Number(e.target.value)}))} />
            </div>
            <div>
              <label className="label">Preço (R$)</label>
              <input className="input" type="number" step={0.01} value={form.price} onChange={e=>setForm(f=>({...f, price:Number(e.target.value)}))} />
            </div>
            <div>
              <label className="label">Data</label>
              <input className="input" type="date" value={form.date} onChange={e=>setForm(f=>({...f, date:e.target.value}))} />
            </div>
          </div>
          <button className="btn btn-primary">Salvar</button>
        </form>
      </Card>

      <Card title="Minhas compras">
        <ul className="divide-y">
          {items.map(p => (
            <li key={p._id} className="py-2 flex items-center justify-between">
              <div>
                <p className="font-medium">{p.product?.name} × {p.qty} — R$ {p.price.toFixed(2)}</p>
                <p className="text-sm text-slate-500">{new Date(p.date).toLocaleDateString()} • {p.product?.category}</p>
              </div>
              <button onClick={()=>remove(p._id)} className="btn">Remover</button>
            </li>
          ))}
        </ul>
      </Card>
    </div>
  )
}
```

### `client/src/pages/Reports.tsx`
```tsx
import { useEffect, useState } from 'react'
import Card from '../components/Card'
import { api } from '../lib/api'
import { LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer } from 'recharts'

type Monthly = { month: string; total: number; carbon: number }

export default function Reports() {
  const [rows, setRows] = useState<Monthly[]>([])

  useEffect(() => { (async ()=>{
    const { data } = await api.get('/reports/monthly-trend')
    setRows(data)
  })() }, [])

  return (
    <div className="grid gap-4">
      <Card title="Gastos por mês (últimos 6)">
        <div className="h-72">
          <ResponsiveContainer>
            <LineChart data={rows}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="total" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </Card>
      <Card title="Pegada por mês (kg CO2e)">
        <div className="h-72">
          <ResponsiveContainer>
            <LineChart data={rows}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="carbon" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </Card>
    </div>
  )
}
```

### `client/src/pages/Tips.tsx`
```tsx
import { useEffect, useState } from 'react'
import Card from '../components/Card'
import { api } from '../lib/api'

export default function Tips() {
  const [tips, setTips] = useState<string[]>([])

  useEffect(() => { (async ()=>{
    const { data } = await api.get('/reports/tips')
    setTips(data.tips)
  })() }, [])

  return (
    <Card title="Dicas personalizadas">
      <ul className="list-disc pl-6 space-y-2">
        {tips.map((t, i) => <li key={i}>{t}</li>)}
      </ul>
    </Card>
  )
}
```

### `client/src/pages/Leaderboard.tsx`
```tsx
import { useEffect, useState } from 'react'
import Card from '../components/Card'
import { api } from '../lib/api'

export default function Leaderboard() {
  const [rows, setRows] = useState<any[]>([])
  useEffect(() => { (async ()=>{ const { data } = await api.get('/leaderboard'); setRows(data) })() }, [])

  return (
    <Card title="Ranking (menor pegada no mês)">
      <table className="w-full text-left">
        <thead>
          <tr className="text-sm text-slate-500">
            <th className="py-2">#</th>
            <th>Usuário</th>
            <th>Pegada (kg CO2e)</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r, idx) => (
            <tr key={r.userId} className="border-t">
              <td className="py-2">{idx+1}</td>
              <td>{r.name}</td>
              <td>{r.carbon.toFixed(2)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </Card>
  )
}
```

---

## Server (Node + Express + Mongoose)

### `server/package.json`
```json
{
  "name": "ecoconsumo-server",
  "version": "0.0.1",
  "type": "module",
  "scripts": {
    "dev": "tsx watch src/index.ts",
    "build": "tsc -p tsconfig.json",
    "start": "node dist/index.js"
  },
  "dependencies": {
    "bcryptjs": "^2.4.3",
    "cors": "^2.8.5",
    "dotenv": "^16.4.5",
    "express": "^4.19.2",
    "jsonwebtoken": "^9.0.2",
    "mongoose": "^8.4.3"
  },
  "devDependencies": {
    "tsx": "^4.16.2",
    "typescript": "^5.5.4"
  }
}
```

### `server/.env.example`
```env
PORT=4000
MONGO_URI=mongodb://localhost:27017/ecoconsumo
JWT_SECRET=devsecret
CORS_ORIGIN=http://localhost:5173
```

### `server/tsconfig.json`
```json
{
  "compilerOptions": {
    "target": "ES2020",
    "module": "ESNext",
    "moduleResolution": "Bundler",
    "outDir": "dist",
    "esModuleInterop": true,
    "forceConsistentCasingInFileNames": true,
    "strict": true,
    "skipLibCheck": true
  },
  "include": ["src"]
}
```

### `server/src/config.ts`
```ts
import 'dotenv/config'

export const PORT = Number(process.env.PORT || 4000)
export const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/ecoconsumo'
export const JWT_SECRET = process.env.JWT_SECRET || 'devsecret'
export const CORS_ORIGIN = process.env.CORS_ORIGIN || '*'
```

### `server/src/db.ts`
```ts
import mongoose from 'mongoose'
import { MONGO_URI } from './config.js'

export async function connectDB() {
  await mongoose.connect(MONGO_URI)
  console.log('Mongo conectado')
}
```

### `server/src/models/User.ts`
```ts
import mongoose, { Schema } from 'mongoose'

const UserSchema = new Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  passwordHash: { type: String, required: true },
}, { timestamps: true })

export const User = mongoose.model('User', UserSchema)
```

### `server/src/models/Product.ts`
```ts
import mongoose, { Schema } from 'mongoose'

const ProductSchema = new Schema({
  userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  name: { type: String, required: true },
  category: { type: String, required: true },
  carbonPerUnit: { type: Number }, // opcional: substitui fator padrão da categoria
}, { timestamps: true })

export const Product = mongoose.model('Product', ProductSchema)
```

### `server/src/models/Purchase.ts`
```ts
import mongoose, { Schema } from 'mongoose'

const PurchaseSchema = new Schema({
  userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  productId: { type: Schema.Types.ObjectId, ref: 'Product', required: true },
  qty: { type: Number, default: 1 },
  price: { type: Number, default: 0 },
  date: { type: Date, default: Date.now },
}, { timestamps: true })

export const Purchase = mongoose.model('Purchase', PurchaseSchema)
```

### `server/src/services/carbon.ts`
```ts
export const CATEGORY_FACTORS: Record<string, number> = {
  alimentacao: 2.0,
  vestuario: 6.0,
  eletronicos: 20.0,
  transporte: 3.5,
  casa: 1.2,
  outros: 1.0,
}

export function estimateCarbon(category: string, qty: number, perUnitOverride?: number) {
  const base = perUnitOverride ?? CATEGORY_FACTORS[category] ?? CATEGORY_FACTORS['outros']
  return base * Math.max(1, qty)
}
```

### `server/src/middleware/auth.ts`
```ts
import { Request, Response, NextFunction } from 'express'
import jwt from 'jsonwebtoken'
import { JWT_SECRET } from '../config.js'

export type AuthUser = { id: string; name: string; email: string }

export function auth(req: Request & { user?: AuthUser }, res: Response, next: NextFunction) {
  const h = req.headers.authorization
  if (!h?.startsWith('Bearer ')) return res.status(401).json({ message: 'Sem token' })
  try {
    const payload = jwt.verify(h.substring(7), JWT_SECRET) as AuthUser
    req.user = payload
    next()
  } catch {
    return res.status(401).json({ message: 'Token inválido' })
  }
}
```

### `server/src/routes/auth.ts`
```ts
import { Router } from 'express'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import { User } from '../models/User.js'
import { JWT_SECRET } from '../config.js'
import { auth } from '../middleware/auth.js'

const r = Router()

r.post('/register', async (req, res) => {
  const { name, email, password } = req.body
  if (!name || !email || !password) return res.status(400).json({ message: 'Dados faltando' })
  const existing = await User.findOne({ email })
  if (existing) return res.status(400).json({ message: 'E-mail já cadastrado' })
  const passwordHash = await bcrypt.hash(password, 10)
  const user = await User.create({ name, email, passwordHash })
  const token = jwt.sign({ id: user._id.toString(), name: user.name, email: user.email }, JWT_SECRET)
  res.json({ user: { id: user._id, name: user.name, email: user.email }, token })
})

r.post('/login', async (req, res) => {
  const { email, password } = req.body
  const user = await User.findOne({ email })
  if (!user) return res.status(400).json({ message: 'Credenciais inválidas' })
  const ok = await bcrypt.compare(password, user.passwordHash)
  if (!ok) return res.status(400).json({ message: 'Credenciais inválidas' })
  const token = jwt.sign({ id: user._id.toString(), name: user.name, email: user.email }, JWT_SECRET)
  res.json({ user: { id: user._id, name: user.name, email: user.email }, token })
})

r.get('/me', auth, async (req: any, res) => {
  res.json({ user: req.user })
})

export default r
```

### `server/src/routes/products.ts`
```ts
import { Router } from 'express'
import { Product } from '../models/Product.js'
import { auth } from '../middleware/auth.js'

const r = Router()

r.get('/', auth, async (req: any, res) => {
  const items = await Product.find({ userId: req.user.id }).sort({ createdAt: -1 })
  res.json(items)
})

r.post('/', auth, async (req: any, res) => {
  const { name, category, carbonPerUnit } = req.body
  const item = await Product.create({ userId: req.user.id, name, category, carbonPerUnit })
  res.json(item)
})

r.delete('/:id', auth, async (req: any, res) => {
  await Product.deleteOne({ _id: req.params.id, userId: req.user.id })
  res.json({ ok: true })
})

export default r
```

### `server/src/routes/purchases.ts`
```ts
import { Router } from 'express'
import { Purchase } from '../models/Purchase.js'
import { Product } from '../models/Product.js'
import { auth } from '../middleware/auth.js'

const r = Router()

r.get('/', auth, async (req: any, res) => {
  const items = await Purchase.find({ userId: req.user.id }).sort({ date: -1 }).populate('productId')
  res.json(items.map(p => ({
    _id: p._id,
    qty: p.qty,
    price: p.price,
    date: p.date,
    product: p.productId && {
      _id: (p.productId as any)._id,
      name: (p.productId as any).name,
      category: (p.productId as any).category,
      carbonPerUnit: (p.productId as any).carbonPerUnit,
    }
  })))
})

r.post('/', auth, async (req: any, res) => {
  const { productId, qty, price, date } = req.body
  const p = await Purchase.create({ userId: req.user.id, productId, qty, price, date })
  res.json(p)
})

r.delete('/:id', auth, async (req: any, res) => {
  await Purchase.deleteOne({ _id: req.params.id, userId: req.user.id })
  res.json({ ok: true })
})

export default r
```

### `server/src/routes/reports.ts`
```ts
import { Router } from 'express'
import { Purchase } from '../models/Purchase.js'
import { Product } from '../models/Product.js'
import { auth } from '../middleware/auth.js'
import { estimateCarbon } from '../services/carbon.js'

function ym(d: Date) { return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}` }

const r = Router()

r.get('/monthly-summary', auth, async (req: any, res) => {
  const start = new Date()
  start.setDate(1); start.setHours(0,0,0,0)
  const end = new Date(start); end.setMonth(end.getMonth()+1)

  const rows = await Purchase.find({ userId: req.user.id, date: { $gte: start, $lt: end } }).populate('productId')

  let monthTotal = 0; let monthCarbon = 0
  const categoryMap: Record<string, number> = {}

  for (const p of rows) {
    const prod = p.productId as any
    monthTotal += p.price
    const carbon = estimateCarbon(prod?.category || 'outros', p.qty, prod?.carbonPerUnit)
    monthCarbon += carbon
    categoryMap[prod?.category || 'outros'] = (categoryMap[prod?.category || 'outros'] || 0) + p.price
  }

  const categoryTotals = Object.entries(categoryMap).map(([category, total]) => ({ category, total }))
  res.json({ monthTotal, monthCarbon, categoryTotals })
})

r.get('/monthly-trend', auth, async (req: any, res) => {
  const now = new Date()
  const months: string[] = []
  for (let i=5;i>=0;i--) {
    const d = new Date(now.getFullYear(), now.getMonth()-i, 1)
    months.push(ym(d))
  }

  const rows = await Purchase.find({ userId: req.user.id }).populate('productId')
  const map: Record<string, { total: number; carbon: number }> = {}
  for (const m of months) map[m] = { total: 0, carbon: 0 }

  for (const p of rows) {
    const key = ym(new Date(p.date))
    if (!(key in map)) continue
    const prod = p.productId as any
    map[key].total += p.price
    map[key].carbon += estimateCarbon(prod?.category || 'outros', p.qty, prod?.carbonPerUnit)
  }

  const out = months.map(m => ({ month: m, total: map[m].total, carbon: map[m].carbon }))
  res.json(out)
})

r.get('/tips', auth, async (req: any, res) => {
  const rows = await Purchase.find({ userId: req.user.id }).populate('productId')
  const catSpend: Record<string, number> = {}
  const catCarbon: Record<string, number> = {}

  for (const p of rows) {
    const prod = p.productId as any
    const c = prod?.category || 'outros'
    catSpend[c] = (catSpend[c] || 0) + p.price
    catCarbon[c] = (catCarbon[c] || 0) + estimateCarbon(c, p.qty, prod?.carbonPerUnit)
  }

  const tips: string[] = []
  const biggestCarbon = Object.entries(catCarbon).sort((a,b)=>b[1]-a[1])[0]
  if (biggestCarbon) {
    const [cat] = biggestCarbon
    const map: Record<string, string> = {
      alimentacao: 'Prefira alimentos locais e sazonais, reduza carne vermelha.',
      vestuario: 'Opte por roupas duráveis, brechós e materiais reciclados.',
      eletronicos: 'Prolongue a vida útil, descarte corretamente e evite upgrades desnecessários.',
      transporte: 'Agrupe deslocamentos, use transporte público ou bicicleta.',
      casa: 'Economize energia com lâmpadas LED e eletrodomésticos eficientes.',
      outros: 'Revise compras por impulso e priorize qualidade.'
    }
    tips.push(`Sua maior pegada está em "${cat}". ${map[cat] || ''}`)
  }

  const monthly = await Purchase.aggregate([
    { $match: { userId: (req.user.id as any) } },
    { $group: { _id: { y: { $year: '$date' }, m: { $month: '$date' } }, total: { $sum: '$price' } } },
    { $sort: { '_id.y': -1, '_id.m': -1 } },
    { $limit: 1 },
  ])
  if (monthly[0]?.total && monthly[0].total > 1000) tips.push('Considere um teto de gastos mensal e metas semanais para reduzir despesas.')

  if (tips.length === 0) tips.push('Ótimo equilíbrio! Que tal compartilhar suas práticas sustentáveis com amigos?')

  res.json({ tips })
})

export default r
```

### `server/src/routes/leaderboard.ts`
```ts
import { Router } from 'express'
import { Purchase } from '../models/Purchase.js'
import { Product } from '../models/Product.js'
import { User } from '../models/User.js'
import { auth } from '../middleware/auth.js'
import { estimateCarbon } from '../services/carbon.js'

const r = Router()

r.get('/', auth, async (_req: any, res) => {
  // ranking do mês atual por menor pegada
  const start = new Date(); start.setDate(1); start.setHours(0,0,0,0)
  const end = new Date(start); end.setMonth(end.getMonth()+1)

  const rows = await Purchase.find({ date: { $gte: start, $lt: end } }).populate('productId')
  const users = await User.find({}, { name: 1 })
  const nameMap = new Map(users.map(u => [u._id.toString(), u.name]))

  const carbonByUser: Record<string, number> = {}
  for (const p of rows) {
    const prod = p.productId as any
    const c = estimateCarbon(prod?.category || 'outros', p.qty, prod?.carbonPerUnit)
    const uid = (p.userId as any).toString()
    carbonByUser[uid] = (carbonByUser[uid] || 0) + c
  }

  const out = Object.entries(carbonByUser)
    .map(([userId, carbon]) => ({ userId, carbon, name: nameMap.get(userId) || 'Usuário' }))
    .sort((a,b)=>a.carbon-b.carbon)
    .slice(0, 20)

  res.json(out)
})

export default r
```

### `server/src/index.ts`
```ts
import express from 'express'
import cors from 'cors'
import { PORT, CORS_ORIGIN } from './config.js'
import { connectDB } from './db.js'
import authRoutes from './routes/auth.js'
import productRoutes from './routes/products.js'
import purchaseRoutes from './routes/purchases.js'
import reportRoutes from './routes/reports.js'
import leaderboardRoutes from './routes/leaderboard.js'

const app = express()
app.use(cors({ origin: CORS_ORIGIN, credentials: true }))
app.use(express.json())

app.get('/', (_req, res) => res.send('EcoConsumo API ok'))
app.use('/api/auth', authRoutes)
app.use('/api/products', productRoutes)
app.use('/api/purchases', purchaseRoutes)
app.use('/api/reports', reportRoutes)
app.use('/api/leaderboard', leaderboardRoutes)

connectDB().then(() => {
  app.listen(PORT, () => console.log(`API na porta ${PORT}`))
})
```

---

## Observações
- **Cálculo de pegada**: usa fatores por categoria e permite override em cada produto.
- **Gamificação**: ranking com menor pegada no mês atual.
- **Relatórios**: sumário do mês e tendência dos últimos 6 meses.
- **Segurança**: JWT simples. Para produção, rotacione `JWT_SECRET`, valide entradas e adicione rate-limit.
- **Deploy**: ajuste `CORS_ORIGIN` e `VITE_API_BASE` (no front: `VITE_API_BASE=https://sua-api.onrender.com`).
- **Extensões futuras**: metas de consumo, badges, importação CSV/nota fiscal, fatores de emissão mais precisos (ex.: usar base pública), multi-idioma.
