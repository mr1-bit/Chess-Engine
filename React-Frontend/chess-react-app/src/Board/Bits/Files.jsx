import './Files.css'
import { GetCharachter } from './helper/helper'

function Files({ files }) {
  return (
    <div className="files">
      {files.map(file => (
        <span key={file} className="file">
          {GetCharachter(file)}
        </span>
      ))}
    </div>
  )
}

export default Files
