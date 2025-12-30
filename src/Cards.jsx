import {Component} from "react";
import {hotelCards,movieCards,foodCards,productCards} from "./Data";
import HotelCards from "./components/cards/HotelCards";
import MoviesCards from "./components/cards/MoviesCards";
import FoodCards from "./components/cards/FoodCards";
import ProductCards from "./components/cards/ProductCards";
export default class Cards extends Component{
    constructor(props)
    {
        super(props);
    }
    render(){
        return <>
            <div style={{display:"flex",flexWrap:"wrap",gap:"25px",border:"2px dashed black",padding:"10px"}}>
                {hotelCards.map(hotelcard=>{
                    return <HotelCards title={hotelcard.title} src={hotelcard.imgSrc} price={hotelcard.price} description={hotelcard.description} location={hotelcard.location} rating={hotelcard.rating} amentities={hotelcard.amenities}></HotelCards>
                })}
            </div>
            <div style={{display:"flex",flexWrap:"wrap",gap:"25px",border:"2px dashed black",padding:"10px"}}>
                {movieCards.map(moviecard=>{
                    return <MoviesCards title={moviecard.title} src={moviecard.imgSrc} description={moviecard.description} genre={moviecard.genre} rating={moviecard.rating} releaseYear={moviecard.releaseYear} duration={moviecard.duration}></MoviesCards>
                })}
            </div>
            <div style={{display:"flex",flexWrap:"wrap",gap:"25px",border:"2px dashed black",padding:"10px"}}>
                {foodCards.map(foodCard=>{
                    return <FoodCards src={foodCard.imgSrc} title={foodCard.title} description={foodCard.description} category={foodCard.category} price={foodCard.price} rating={foodCard.rating} isVeg={foodCard.isVeg}></FoodCards>
                })}
            </div>
            <div style={{display:"flex",flexWrap:"wrap",gap:"25px",border:"2px dashed black",padding:"10px"}}>
                {productCards.map(productCard=>{
                    return <ProductCards src={productCard.imgSrc} title={productCard.title} description={productCard.description} brand={productCard.brand} price={productCard.price} rating={productCard.rating} inStock={productCard.inStock}></ProductCards>
                })}
            </div>
        </>
    }
}