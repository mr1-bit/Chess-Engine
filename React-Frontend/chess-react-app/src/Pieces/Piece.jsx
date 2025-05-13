const Piece = ({ piece, file, rank }) => {

    return <div className={`piece ${piece} p-${rank}${file}`}></div>
}

export default Piece;
