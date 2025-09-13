export default function AdCard({ ad, onEdit, onDelete }){
const date = new Date(ad.createdAt || Date.now()).toLocaleString()
return (
<div className="card item">
<div className="item-head">
<h3>{ad.brand} {ad.model}</h3>
<span className="price">{formatPrice(ad.price)}</span>
</div>
<p className="muted">{ad.year} • {ad.mileage.toLocaleString()} km • {labelFuel(ad.fuel)}</p>
<p>{ad.description}</p>
<div className="row space">
<small className="muted">Adăugat: {date}</small>
<div className="row gap">
<button className="btn" onClick={onEdit}>Editează</button>
<button className="btn danger" onClick={onDelete}>Șterge</button>
</div>
</div>
</div>
)
}


function labelFuel(f){
return ({ benzina:'Benzină', motorina:'Motorină', hibrid:'Hibrid', electric:'Electric' }[f] || f)
}
function formatPrice(x){
const n = Number(x)
if(Number.isNaN(n)) return x
return new Intl.NumberFormat('ro-RO', { style:'currency', currency:'EUR', maximumFractionDigits:0 }).format(n)
}