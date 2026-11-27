function Card(props){
    console.log(props)
    return(
       
        <>
        <div className="boxes">
            <h1>{props.name}</h1>
            <img src={props.image}></img>
        </div>
        </>
    )
}
export default Card;