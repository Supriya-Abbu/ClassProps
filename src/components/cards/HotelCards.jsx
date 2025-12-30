import { Component } from "react";
import { hotelCards } from "../../Data";
export default class HotelCards extends Component{
    constructor(props)
    {
        super(props)
    }
    render()
    {
        return (
            <>
            <div style={{width:"230px",height:"450px",border:"2px solid gray",padding:"5px",boxShadow:"0px 0px 10px black, 0px 0px 30px black"}}>
                <h1 style={{fontSize:"20px"}}>{this.props.title}</h1>
                <img src={this.props.src} style={{width:"100%",height:"200px"}}></img>
                <p>{this.props.description}</p>
                <strong>{this.props.price}</strong>
                <p>Rating: <span>{this.props.rating}</span></p>
                <p>Amentities: {this.props.amentities.join(",")}</p>
            </div>
            </>
        )
    }
}