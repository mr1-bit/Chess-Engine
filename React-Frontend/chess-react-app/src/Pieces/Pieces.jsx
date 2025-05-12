import "./Pieces.css";

const Pieces = () => {
    const possition = new Array(8).fill('').map((x => new Array(8).fill('')));
    possition[0][0] = 'wr';
    possition[7][6] = 'br';

    
    console.log(possition);

    return <div className="pieces">
        {possition.map((r, rank) => 
        r.map((f, file) =>

            possition[rank][file] 

            ? possition[rank][file]

            : null
        ))}
    </div>

}

export default Pieces;
