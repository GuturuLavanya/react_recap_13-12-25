// import React from "react"
// import Customspinner from "./customSpinner"
// import Customcard from "./customcard"
// class Counter extends React.Component{
//     state={
//         count:0,
//         data:""
//     }
//     Increment=()=>{
//         this.setState({count:this.state.count+1})
//     }
//     Decrement=()=>{
//         this.setState({count:this.state.count-1})
//     }
//     fetchproducts=()=>{
//         fetch('https://fakestoreapi.com/products')
//   .then(res=>res.json())
//   .then(json=>{
//     this.setState({data:json})
//   });
//     }
//     render(){
//         return(
//             <div style={{display:"flex",justifyContent:"center",alignItems:"center",flexDirection:"column",gap:"10px",height:"100vh"}}>
//             <h2>{this.state.count}</h2>
//             <button onClick={this.Increment}>Inc</button>
//             <button onClick={this.Decrement}>Dec</button>
//             <button onClick={this.fetchproducts}>fetchdata</button>
//             {this.state.data.length>0?
//             <div style={{display:"flex",justifyContent:"center",alignItems:"center",marginTop:"300px"}}>
//             {this.state.data.map(each=>
//                 <Customcard product={each}/>
//             )}           
//             </div>:<Customspinner/>}
//             </div>
//         )
//     }
// }
// export default Counter
import React from "react"
import axios from 'axios'
import Customspinner from "./customSpinner"
import Customcard from "./customcard"

 class Counter extends React.Component{
    
    constructor(){
        super()
        this.state={
            count:0,
            data:""

        }
    }
    increment=()=>{
        this.setState({count:this.state.count+1})
    }
    decrement=()=>{
        this.setState({count:this.state.count-1})
    }
    fetchproducts=async()=>{
      let response=await axios.get("https://fakestoreapi.com/products")
      this.setState({data:response.data})
    }
    componentDidMount(){
       this.fetchproducts()
    }
    render(){
        return(
            <div>
                <h2>{this.state.count}</h2>
            <button onClick={this.increment}>INC</button>
            <button onClick={this.decrement}>DEC</button>
            {this.state.data.length>0?<div style={{display:"flex",justifyContent:"center",alignItems:"center",flexWrap:"wrap"}}>
            {this.state.data.map(each=>
                <Customcard product={each}/>
            )}
            </div>:<h2>data is fetching</h2>}
            </div>
        )
    }
 }
 export default Counter