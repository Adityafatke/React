import { Link,Outlet } from "react-router-dom"
import Friend from '../Friend.json'

export const Contact = () => {
  return (
    <div>
        <ul>
            {
              Friend.map(F=><li  className="">{F.id}</li>)
            }
        </ul>
    </div>
  )
}
