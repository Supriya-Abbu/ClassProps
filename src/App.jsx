import {Component} from "react";
import Cards from "./Cards";
import DefaultProps from "./DefaultProps";
export default class App extends Component{
  render()
  {
    return <>
      <Cards/>
      <DefaultProps name="Supriya" mobileNo={8919538286}/>
    </>
  }
}