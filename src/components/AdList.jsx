import AdCard from './AdCard'


export default function AdList({ ads, onEdit, onDelete }){
return (
<div className="grid">
{ads.map(ad => (
<AdCard key={ad.id} ad={ad} onEdit={()=>onEdit(ad)} onDelete={()=>onDelete(ad.id)} />
))}
{ads.length===0 && <p className="muted">Niciun anunț de afișat.</p>}
</div>
)
}