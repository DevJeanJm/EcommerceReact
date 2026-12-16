import './fotoPerfume.css'

// Foto do frasco. Sem imagem, mostra a inicial do perfume no lugar
function FotoPerfume({ nome, imagem, className = '' }) {
    return (
        <div className={`fotoPerfume ${className}`}>
            {imagem ? (
                <img src={imagem} alt={`Frasco do perfume ${nome}`} />
            ) : (
                <span aria-hidden='true'>{nome.charAt(0)}</span>
            )}
        </div>
    )
}

export default FotoPerfume
