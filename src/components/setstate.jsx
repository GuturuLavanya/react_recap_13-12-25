import React from "react"
import Customspinner from "./customSpinner"
import Customcard from "./customcard"



class Counter extends React.Component{
    state={
        count:0,
        data:""
    }
    Increment=()=>{
        this.setState({count:this.state.count+1})
    }
    Decrement=()=>{
        this.setState({count:this.state.count-1})
    }
    fetchproducts=()=>{
        fetch('https://fakestoreapi.com/products')
  .then(res=>res.json())
  .then(json=>{
    this.setState({data:json})
  });
    }
    render(){
        return(
            <div style={{display:"flex",justifyContent:"center",alignItems:"center",flexDirection:"column",gap:"10px",height:"100vh"}}>
            <h2>{this.state.count}</h2>
            <button onClick={this.Increment}>Inc</button>
            <button onClick={this.Decrement}>Dec</button>
            <button onClick={this.fetchproducts}>fetchdata</button>
            {this.state.data.length>0?
            <div style={{display:"flex",justifyContent:"center",alignItems:"center",marginTop:"300px"}}>
            {this.state.data.map(each=>
                <Customcard product={each}/>
            )}
            
            </div>:<Customspinner/>}
            </div>
        )
    }
}
export default Counter