import Card from "./Card";

function Brands(){
    return(
         <>
         <h2>Brands in spotlight</h2>
         <div className="brand">
          <Card className="spot" image="https://rukminim1.flixcart.com/fk-p-flap/1600/2140/image/3c3086a483698e2d.png?q=60"/>
          <Card className="spot" image="https://rukminim1.flixcart.com/fk-p-flap/1600/2140/image/a62adb6dc615df84.png?q=60"/>
          <Card className="spot" image="https://rukminim1.flixcart.com/fk-p-flap/1600/2140/image/f4959fa8405a8ba5.png?q=60"/>
         </div>

         <div className="brand">
          <Card className="spot" image="https://rukminim1.flixcart.com/fk-p-flap/1600/2140/image/a11a41ab96683a4a.png?q=60"/>
          <Card className="spot" image="https://rukminim1.flixcart.com/fk-p-flap/1600/2140/image/38921c8e5c1c68c5.png?q=60"/>
          <Card className="spot" image="https://rukminim1.flixcart.com/fk-p-flap/1600/2140/image/03c6792a6ca2dd3f.png?q=60"/>
         </div>
        
         </>
    )
}
export default Brands;