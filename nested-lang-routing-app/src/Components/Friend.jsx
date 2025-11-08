import { useParams } from "react-router-dom"
import frend from '../Friend.json'
function Friend() {
  return (
    <div>
        <ul>
            
        {
         frend.map(f=> <li></li> )
        }
        </ul>
    </div>
  )
}

export default Friend