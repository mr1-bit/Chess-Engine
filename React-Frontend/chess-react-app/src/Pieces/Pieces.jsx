import "./Pieces.css";
import Piece from "./Piece";

const Pieces = () => {
    const possition = new Array(8).fill('').map((x => new Array(8).fill('')));
    possition[0][0] = 'wr';
    possition[1][0] = 'wn';
    possition[2][0] = 'wb';
    possition[3][0] = 'wq';
    possition[4][0] = 'wk';
    possition[5][0] = 'wb';
    possition[6][0] = 'wn';
    possition[7][0] = 'wr';
    possition[0][1] = 'wp';
    possition[1][1] = 'wp';
    possition[2][1] = 'wp';
    possition[3][1] = 'wp';
    possition[4][1] = 'wp';
    possition[5][1] = 'wp';
    possition[6][1] = 'wp';
    possition[7][1] = 'wp';
    possition[0][6] = 'bp';
    possition[1][6] = 'bp';
    possition[2][6] = 'bp';
    possition[3][6] = 'bp';
    possition[4][6] = 'bp';
    possition[5][6] = 'bp';
    possition[6][6] = 'bp';
    possition[7][6] = 'bp';
    possition[0][7] = 'br';
    possition[1][7] = 'bn';
    possition[2][7] = 'bb';
    possition[3][7] = 'bq';
    possition[4][7] = 'bk';
    possition[5][7] = 'bb';
    possition[6][7] = 'bn';
    possition[7][7] = 'br';
    

    
    console.log(possition);

    return <div className="pieces">
        {possition.map((r, rank) => 
        r.map((f, file) =>

            possition[rank][file]

            ? <Piece
                key={{rank}+"-"+{file}}
                rank={rank}
                file={file}
                piece={possition[rank][file]}
            />

            : null
        ))}
    </div>

}

export default Pieces;
