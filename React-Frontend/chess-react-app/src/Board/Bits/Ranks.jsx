import './ranks.css'
function Ranks({ ranks }) {
  return (
    <div className="ranks">
      {ranks.map(rank => (
        <span key={rank} className="rank">
          {rank}
        </span>
      ))}
    </div>
  )
}

export default Ranks
