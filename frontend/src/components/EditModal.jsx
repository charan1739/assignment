import React, { useState } from 'react'

export default function EditModal({problem, onClose, onSave, BASE_URL, setAlert}){
  const [form, setForm] = useState({...problem})
  const [saving, setSaving] = useState(false)

  async function save(){
    setSaving(true)
    try{
      const res = await fetch(`${BASE_URL}/api/problems/${form.id}`, {
        method: 'PUT',
        headers: {'Content-Type':'application/json'},
        body: JSON.stringify(form)
      })
      if(!res.ok){
        const err = await res.text()
        throw new Error(err || 'Update failed')
      }
      const data = await res.json()
      onSave(data)
      setAlert({type:'success', message:'Problem updated successfully.'})
      onClose()
    }catch(e){
      console.error(e)
      setAlert({type:'error', message: 'Failed to update problem.'})
    }finally{ setSaving(false) }
  }

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white w-11/12 md:w-1/2 p-6 rounded-lg">
        <h3 className="text-lg font-semibold mb-3">Edit problem</h3>
        <label className="text-xs">ID</label>
        <input className="w-full border p-2 rounded mt-1 mb-2" value={form.id||''} onChange={(e)=> setForm({...form, id: e.target.value})} />
        <label className="text-xs">Text</label>
        <textarea className="w-full border p-2 rounded mt-1 mb-2" rows={4} value={form.text||''} onChange={(e)=> setForm({...form, text: e.target.value})} />
        <label className="text-xs">Topic</label>
        <input className="w-full border p-2 rounded mt-1 mb-2" value={form.topic||''} onChange={(e)=> setForm({...form, topic: e.target.value})} />
        <label className="text-xs">Difficulty</label>
        <input type="number" min="1" max="3" className="w-full border p-2 rounded mt-1 mb-2" value={form.difficulty||1} onChange={(e)=> setForm({...form, difficulty: Number(e.target.value)})} />
        <label className="text-xs">Estimated time (minutes)</label>
        <input type="number" min="1" className="w-full border p-2 rounded mt-1 mb-4" value={form.estimated_time_to_solve_minutes||1} onChange={(e)=> setForm({...form, estimated_time_to_solve_minutes: Number(e.target.value)})} />

        <div className="flex justify-end gap-2">
          <button onClick={onClose} className="px-4 py-2 rounded border">Cancel</button>
          <button onClick={save} disabled={saving} className="px-4 py-2 rounded bg-indigo-600 text-white">{saving? 'Saving...':'Save'}</button>
        </div>
      </div>
    </div>
  )
}
