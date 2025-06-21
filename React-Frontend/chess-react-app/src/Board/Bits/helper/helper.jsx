
export const GetCharachter = file => String.fromCharCode(file + 96)

export const createPosition = () => {
    
    const position = new Array(8).fill('').map((x => new Array(8).fill('')));

    for(let i = 0; i < 8; i++) {
        position[i][1] = 'wp';
        position[i][6] = 'bp';
    }
    position[0][0] = 'wr';
    position[1][0] = 'wn';
    position[2][0] = 'wb';
    position[3][0] = 'wq';
    position[4][0] = 'wk';
    position[5][0] = 'wb';
    position[6][0] = 'wn';

    position[7][0] = 'wr';
    position[0][7] = 'br';
    position[1][7] = 'bn';
    position[2][7] = 'bb';
    position[3][7] = 'bq';
    position[4][7] = 'bk';
    position[5][7] = 'bb';
    position[6][7] = 'bn';
    position[7][7] = 'br';

    return position;
}

export const copyPosition = (position) => {
    const newPosition = new Array(8).fill('').map((x => new Array(8).fill('')));
    for(let i = 0; i < 8; i++) {
        for(let j = 0; j < 8; j++) {
            newPosition[i][j] = position[i][j];
        }
    }
    return newPosition;
}


export default function GetCharachter2(file) {
    return String.fromCharCode(file + 96)
}

export const getNewMoveNotation = ({piece,rank,file, x, y, position,promotesTo}) =>{
    
    
    let note = '';
    
    
    rank = Number(rank);
    file = Number(file);
 

    if (piece[1] === "k" && Math.abs(file - y) === 2) {
        if (file < y) 
            return "O-O";
        else 
            return "O-O-O";
  }

   if (piece[1] !== "p") {
    note += piece[1].toUpperCase();
    if (position[y][x]) {
      note += "x";
    }
  } else if (rank !== x && file !== y) {
    note += GetCharachter(file + 1) + 'x';
  }

  note+= GetCharachter(y + 1) + (x + 1);

  if(promotesTo){
    note += `=${promotesTo.toUpperCase()}`;
  }

  return note;
}

