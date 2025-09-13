import { useMemo, useState, useEffect } from 'react'
import Header from './components/Header'
import AdForm from './components/AdForm'
import Filters from './components/Filters'
import AdList from './components/AdList'
import Toasts from './components/Toasts'
import { useLocalStorage } from './hooks/useLocalStorage'
import { useToasts } from './hooks/useToasts'

export default function App(){
  // Stări persistente
  const [ads, setAds] = useLocalStorage('auto_ads_v1', [])
  const [theme, setTheme] = useLocalStorage('theme_v1', 'light')

  // Stări UI
  const [editingAd, setEditingAd] = useState(null)
  const [query, setQuery] = useState('')
  const [minPrice, setMinPrice] = useState('')
  const [maxPrice, setMaxPrice] = useState('')
  const [sortKey, setSortKey] = useState('date_desc')
  const { toasts, pushToast } = useToasts()

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
  }, [theme])

  // Derivate: filtrare + sortare
  const visibleAds = useMemo(() => {
    const q = query.trim().toLowerCase()
    const min = minPrice !== '' ? Number(minPrice) : -Infinity
    const max = maxPrice !== '' ? Number(maxPrice) : Infinity

    let list = ads.filter(a => {
      const matchesText = !q || a.brand.toLowerCase().includes(q) || a.model.toLowerCase().includes(q)
      const inPrice = a.price >= min && a.price <= max
      return matchesText && inPrice
    })

    list.sort((a,b) => {
      switch (sortKey) {
        case 'price_asc': return a.price - b.price
        case 'price_desc': return b.price - a.price
        case 'year_asc': return a.year - b.year
        case 'year_desc': return b.year - a.year
        case 'date_asc': return (a.createdAt||0) - (b.createdAt||0)
        case 'date_desc':
        default: return (b.createdAt||0) - (a.createdAt||0)
      }
    })

    return list
  }, [ads, query, minPrice, maxPrice, sortKey])

  // Handlere CRUD
  function handleAdd(newAd){
    setAds(prev => [{...newAd}, ...prev])
    pushToast('Anunț adăugat', 'success')
  }
  function handleUpdate(updated){
    setAds(prev => prev.map(a => a.id === updated.id ? {...updated} : a))
    setEditingAd(null)
    pushToast('Anunț actualizat', 'success')
  }
  function handleDelete(id){
    const ok = window.confirm('Ștergi acest anunț?')
    if(!ok) return
    setAds(prev => prev.filter(a => a.id !== id))
    if(editingAd && editingAd.id === id) setEditingAd(null)
    pushToast('Anunț șters', 'success')
  }

  function resetFilters(){
    setQuery(''); setMinPrice(''); setMaxPrice(''); setSortKey('date_desc')
  }

  return (
    <div className="container">
      <Header
        theme={theme}
        onToggleTheme={() => setTheme(theme === 'light' ? 'dark' : 'light')}
      />

      <AdForm
        initialAd={editingAd}
        onAdd={handleAdd}
        onUpdate={handleUpdate}
        onCancelEdit={()=>setEditingAd(null)}
        onToast={pushToast}
      />

      <Filters
        query={query} setQuery={setQuery}
        minPrice={minPrice} setMinPrice={setMinPrice}
        maxPrice={maxPrice} setMaxPrice={setMaxPrice}
        sortKey={sortKey} setSortKey={setSortKey}
        onReset={resetFilters}
      />

      <AdList
        ads={visibleAds}
        onEdit={setEditingAd}
        onDelete={handleDelete}
      />

      <Toasts toasts={toasts} />

      <footer className="footer">
        © {new Date().getFullYear()} — Platforma anunțuri auto
      </footer>
    </div>
  )
}
