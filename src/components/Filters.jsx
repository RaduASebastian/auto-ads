export default function Filters({ query, setQuery, minPrice, setMinPrice, maxPrice, setMaxPrice, sortKey, setSortKey, onReset }){
return (
<div className="card filters">
<div className="row wrap gap">
<input placeholder="Caută brand/model..." value={query} onChange={e=>setQuery(e.target.value)} />
<input placeholder="Preț min" value={minPrice} onChange={e=>setMinPrice(e.target.value.replace(/[^\d.]/g,''))} />
<input placeholder="Preț max" value={maxPrice} onChange={e=>setMaxPrice(e.target.value.replace(/[^\d.]/g,''))} />
<select value={sortKey} onChange={e=>setSortKey(e.target.value)}>
<option value="date_desc">Sort: Data (nou → vechi)</option>
<option value="date_asc">Data (vechi → nou)</option>
<option value="price_asc">Preț (mic → mare)</option>
<option value="price_desc">Preț (mare → mic)</option>
<option value="year_desc">An (nou → vechi)</option>
<option value="year_asc">An (vechi → nou)</option>
</select>
<button className="btn ghost" onClick={onReset}>Reset</button>
</div>
</div>
)
}