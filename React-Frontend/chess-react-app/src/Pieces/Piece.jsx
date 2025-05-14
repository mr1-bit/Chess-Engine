const Piece = ({ piece, file, rank }) => {

    return <div className={`piece ${piece} p-${file}${rank}`}></div>
}

export default Piece;
