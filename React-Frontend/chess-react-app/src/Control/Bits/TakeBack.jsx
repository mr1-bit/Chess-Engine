import { useAppContext } from '../../context/context'
import { takeBack } from '../../reducer/actions/move'
import './TakeBack.css'
const TakeBack = () => {
  const { dispatch } = useAppContext()

  return (
    <div>
      <button className="Undo" onClick={() => dispatch(takeBack())}>
        Undo
      </button>
    </div>
  )
}

export default TakeBack
