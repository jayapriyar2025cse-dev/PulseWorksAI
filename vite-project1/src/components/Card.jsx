function Card(props){
    console.log(props)
    return(
        <>
        <div className={props.className}>
        <div className="boxes">
        <img src={props.image}></img>
        </div>

        {props.name && <p className="title">{props.name}</p>}

        {props.price && 
            <p className="p">
                ₹{props.price} <del>₹{props.oldPrice}</del>
            </p>
        }

        {props.offer && 
            <p className="offer">
                ₹{props.offer} with Bank offer
            </p>
        }

        {props.deal && <p className="deal">{props.deal}</p>}

        {props.deal && <p className="deal"><a>+ more</a></p>}
        </div>
        </>
    )
}
export default Card;