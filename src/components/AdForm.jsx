import { useEffect, useState } from 'react'

const empty = {
  id: '', brand:'', model:'', year:'', price:'', mileage:'', fuel:'benzina', description:'', createdAt:''
}

export default function AdForm({ initialAd=null, onAdd, onUpdate, onCancelEdit, onToast }){
  const editing = Boolean(initialAd)
  const [form, setForm] = useState(editing ? initialAd : empty)
  const [errors, setErrors] = useState({})

  useEffect(() => {
    setForm(initialAd ? initialAd : empty)
    setErrors({})
  }, [initialAd])

  function onChange(e){
    const { name, value } = e.target
    setForm(f => ({ ...f, [name]: value }))
  }

  function validate(){
    const errs = {}
    if(!form.brand.trim()) errs.brand = 'Brand obligatoriu'
    if(!form.model.trim()) errs.model = 'Model obligatoriu'
    if(!form.description.trim()) errs.description = 'Descriere obligatorie'

    const year = Number(form.year)
    const current = new Date().getFullYear()
    if(Number.isNaN(year) || year < 1990 || year > current) errs.year = `An între 1990 și ${current}`

    const price = Number(form.price)
    if(Number.isNaN(price) || price < 0) errs.price = 'Preț invalid'

    const mileage = Number(form.mileage)
    if(Number.isNaN(mileage) || mileage < 0) errs.mileage = 'Kilometraj invalid'

    if(!['benzina','motorina','hibrid','electric'].includes(form.fuel)) errs.fuel = 'Combustibil invalid'

    setErrors(errs)
    return Object.keys(errs).length === 0
  }

  function onSubmit(e){
    e.preventDefault()
    if(!validate()){ onToast?.('Corectează câmpurile evidențiate','error'); return }

    const payload = {
      ...form,
      id: editing ? form.id : `${Date.now()}-${Math.random().toString(16).slice(2)}`,
      year: Number(form.year),
      price: Number(form.price),
      mileage: Number(form.mileage),
      createdAt: editing ? form.createdAt : Date.now()
    }

    if(editing){ onUpdate?.(payload) } else { onAdd?.(payload) }
    setForm(empty)
  }

  return (
    <form className="card form" onSubmit={onSubmit} noValidate>
      <h2>{editing ? 'Editează anunț' : 'Adaugă anunț'}</h2>

      <div className="grid-form">
        <div className={`field ${errors.brand?'error':''}`}>
          <label>Brand</label>
          <input name="brand" value={form.brand} onChange={onChange} placeholder="ex: Dacia" />
          {errors.brand && <small className="err">{errors.brand}</small>}
        </div>
        <div className={`field ${errors.model?'error':''}`}>
          <label>Model</label>
          <input name="model" value={form.model} onChange={onChange} placeholder="ex: Logan" />
          {errors.model && <small className="err">{errors.model}</small>}
        </div>
        <div className={`field ${errors.year?'error':''}`}>
          <label>An</label>
          <input name="year" value={form.year} onChange={onChange} inputMode="numeric" placeholder="ex: 2015" />
          {errors.year && <small className="err">{errors.year}</small>}
        </div>
        <div className={`field ${errors.price?'error':''}`}>
          <label>Preț</label>
          <input name="price" value={form.price} onChange={onChange} inputMode="numeric" placeholder="ex: 6500" />
          {errors.price && <small className="err">{errors.price}</small>}
        </div>
        <div className={`field ${errors.mileage?'error':''}`}>
          <label>Kilometraj (km)</label>
          <input name="mileage" value={form.mileage} onChange={onChange} inputMode="numeric" placeholder="ex: 150000" />
          {errors.mileage && <small className="err">{errors.mileage}</small>}
        </div>
        <div className={`field ${errors.fuel?'error':''}`}>
          <label>Combustibil</label>
          <select name="fuel" value={form.fuel} onChange={onChange}>
            <option value="benzina">Benzină</option>
            <option value="motorina">Motorină</option>
            <option value="hibrid">Hibrid</option>
            <option value="electric">Electric</option>
          </select>
          {errors.fuel && <small className="err">{errors.fuel}</small>}
        </div>
        <div className={`field full ${errors.description?'error':''}`}>
          <label>Descriere</label>
          <textarea name="description" value={form.description} onChange={onChange} placeholder="Dotări, stare, proprietar, etc." />
          {errors.description && <small className="err">{errors.description}</small>}
        </div>
      </div>

      <div className="row end gap">
        {editing && <button type="button" className="btn ghost" onClick={onCancelEdit}>Anulează</button>}
        <button className="btn primary">{editing ? 'Salvează' : 'Adaugă'}</button>
      </div>
    </form>
  )
}
