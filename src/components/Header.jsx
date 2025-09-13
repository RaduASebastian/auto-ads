export default function Header({ theme, onToggleTheme }){
return (
<header className="app-header">
<h1>Platforma anunțuri auto</h1>
<button className="btn" onClick={onToggleTheme} aria-label="Comută tema">
{theme === 'light' ? '🌙 Dark' : '☀️ Light'}
</button>
</header>
)
}