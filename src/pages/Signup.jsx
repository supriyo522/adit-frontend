import React, { useState, useContext } from 'react'
import AuthContext from '../context/AuthContext'

export default function Signup(){
  const { api, setToken } = useContext(AuthContext)
  const [form, setForm] = useState({ name:'', email:'', password:'' })
  const [msg,setMsg] = useState('')

  const submit = async e => {
    e.preventDefault()
    try{
      const res = await api.post('/auth/signup', form)
      setToken(res.data.token)
      setMsg('Signup successful! Please login.')
    }catch(err){
      setMsg(err.response?.data?.message || 'Error')
    }
  }

  return (
    <div className="auth">
      <h2>Signup</h2>
      <form onSubmit={submit}>
        <input placeholder="Name" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} required />
        <input placeholder="Email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} required />
        <input placeholder="Password" type="password" value={form.password} onChange={e=>setForm({...form,password:e.target.value})} required />
        <button type="submit">Signup</button>
      </form>
      <div className="msg">{msg}</div>
    </div>
  )
}
