
import './Files.css';
function Files({ files }) {
    return <div className="file" >
        {files.map(file => <span key={file} className="file">{file}</span>)}
    </div>

}


export default Files;

