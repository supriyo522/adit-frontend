import React, { useState, useContext } from 'react'
import AuthContext from '../context/AuthContext'
import { useNavigate } from 'react-router-dom'

export default function Login(){
  const { api, setToken } = useContext(AuthContext)
  const [form, setForm] = useState({ email:'', password:'' })
  const [msg,setMsg] = useState('')
  const nav = useNavigate()

  const submit = async e => {
    e.preventDefault()
    try{
      const res = await api.post('/auth/login', form)
      setToken(res.data.token)
      nav('/dashboard')
    }catch(err){ setMsg(err.response?.data?.message || 'Error') }
  }

  return (
    <div className="auth">
      <h2>Login</h2>
      <form onSubmit={submit}>
        <input placeholder="Email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} required />
        <input placeholder="Password" type="password" value={form.password} onChange={e=>setForm({...form,password:e.target.value})} required />
        <button type="submit">Login</button>
      </form>
      <div className="msg">{msg}</div>
    </div>
  )
}
