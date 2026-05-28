import React, { useContext, useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import AuthContext from '../context/AuthContext'

function TaskForm({onCreate}){
  const [t, setT] = useState('')
  return (
    <form onSubmit={e=>{e.preventDefault(); if(t.trim()){onCreate(t); setT('')}}} className="taskform">
      <input placeholder="New task title" value={t} onChange={e=>setT(e.target.value)} />
      <button type="submit">Add</button>
    </form>
  )
}

export default function Dashboard(){
  const { api, setToken } = useContext(AuthContext)
  const [tasks, setTasks] = useState([])
  const [filter, setFilter] = useState('all')
  const navigate = useNavigate()
  const [editingId, setEditingId] = useState(null)
  const [editText, setEditText] = useState('')

  useEffect(()=>{ fetchTasks() },[])

  async function fetchTasks(){
    const res = await api.get('/tasks')
    setTasks(res.data)
  }

  async function createTask(title){
    const res = await api.post('/tasks', { title })
    setTasks(prev => [res.data, ...prev])
  }

  async function toggle(task){
    const res = await api.put(`/tasks/${task._id}`, { completed: !task.completed })
    setTasks(prev => prev.map(t=> t._id===res.data._id?res.data:t))
  }

  async function remove(id){
    await api.delete(`/tasks/${id}`)
    setTasks(prev => prev.filter(t=>t._id!==id))
  }

  async function startEdit(task){
    setEditingId(task._id)
    setEditText(task.title || '')
  }

  async function saveEdit(id){
    try{
      const res = await api.put(`/tasks/${id}`, { title: editText })
      setTasks(prev => prev.map(t=> t._id===res.data._id?res.data:t))
      setEditingId(null)
      setEditText('')
    }catch(err){
      console.error('Update failed', err)
    }
  }

  function cancelEdit(){
    setEditingId(null)
    setEditText('')
  }

  function filtered(){
    if(filter==='all') return tasks
    if(filter==='completed') return tasks.filter(t=>t.completed)
    return tasks.filter(t=>!t.completed)
  }

  return (
    <div className="container">
      <div className="top">
        <h2>Tasks</h2>
        <button onClick={()=>{ setToken(null); navigate('/') }}>Logout</button>
      </div>

      <TaskForm onCreate={createTask} />

      <div className="filters">
        <button onClick={()=>setFilter('all')} className={filter==='all'? 'active':''}>All</button>
        <button onClick={()=>setFilter('pending')} className={filter==='pending'? 'active':''}>Pending</button>
        <button onClick={()=>setFilter('completed')} className={filter==='completed'? 'active':''}>Completed</button>
      </div>

      <ul className="tasklist">
        {filtered().map(task=> (
          <li key={task._id} className={task.completed? 'done':''}>
            {editingId===task._id ? (
              <div style={{display:'flex',gap:8,alignItems:'center',width:'100%'}}>
                <input style={{flex:1}} value={editText} onChange={e=>setEditText(e.target.value)} />
                <button onClick={()=>saveEdit(task._id)}>Save</button>
                <button onClick={cancelEdit}>Cancel</button>
              </div>
            ) : (
              <>
                <span onClick={()=>toggle(task)}>{task.title}</span>
                <div className="actions">
                  <button onClick={()=>startEdit(task)}>Edit</button>
                  <button onClick={()=>remove(task._id)}>Delete</button>
                </div>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  )
}
