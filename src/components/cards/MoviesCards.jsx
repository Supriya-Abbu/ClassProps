import {Component} from "react";
import { movieCards } from "../../Data";
export default class MoviesCards extends Component{
    constructor(props)
    {
        super(props)
    }
    render()
    {
        return (<>
            <div style={{width:"230px",height:"450px",border:"2px solid gray",padding:"5px",boxShadow:"0px 0px 10px black, 0px 0px 30px black"}}>
            <h1 style={{fontSize:"20px"}}>{this.props.title}</h1>
            <p>{this.props.description}</p>
            <img src={this.props.src} style={{width:"100%",height:"200px"}}></img>
            <p>Rating: <span>{this.props.rating}</span></p>
            <p>ReleaseYear: <span>{this.props.releaseYear}</span></p>
            <p>Genre: <span>{this.props.genre}</span></p>
            <p>Duration: <span>{this.props.duration}</span></p>
            </div>
        </>
        )
    }
}