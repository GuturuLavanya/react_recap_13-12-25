
import './test.css'
import style from './test.module.css'
function Test(){
    return(
        <div style={{color:"blue"}}>
            <h2 className="heading">python developer</h2>
        <p>hello python developer in product baded company</p>
        <button className={style.colr}>click</button>
        </div>
    )
}
export default Test