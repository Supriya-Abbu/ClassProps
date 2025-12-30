import { Component } from "react";
export default class DefaultProps extends Component{
    constructor(props)
    {
        super(props)
    }
    static defaultProps = {
        email: "supriyaabbu14@gmail.com",
        gender: "F"
    }
    render() {
        console.log(this.props);
        return <>
        <h1>{this.props.name}</h1>
        <h3>{this.props.mobileNo}</h3>
        <div>{this.props.gender}</div>
        <div>{this.props.email}</div>
        </>
    }
}