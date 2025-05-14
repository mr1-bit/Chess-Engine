const Piece = ({ piece, file, rank }) => {

    const onDragStart = (event) => {
        event.dataTransfer.setData('text/plain', `${piece}, ${file}, ${rank}`);
        event.dataTransfer.effectAllowed = "move";
        setTimeout(() => {
               event.target.style.display = "none";
        }, 0);
     
    }
    

    return <div 
    className={`piece ${piece} p-${file}${rank}`}
    draggable={true}
    onDragStart={onDragStart}
    ></div>
}

export default Piece;
