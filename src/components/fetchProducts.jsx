

let data=""
await fetch("https://fakestoreapi.com/products")
.then((data)=>data.json()).then((jsondata)=>{data=jsondata})
// data=[data[0]]
console.log(data)

import './customStyles.css'
import Customcard from './customcard'
function DisplayProducts(){
    return(
        <div className="cardContainer">
            {data.map(each=>
            <div key={each.id}> 
            <Customcard product={each}/>
            </div>

            )}
        </div>
    )
}
export default DisplayProducts