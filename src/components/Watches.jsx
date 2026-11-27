import Card from "./Card";


function Watches(){
    return(
        <>
         <h1>Watches</h1>
        <div className="cont">
        <Card name ="Casio" image="https://instamart-media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,h_600/NI_CATALOG/IMAGES/CIW/2026/5/4/9c969dc4-51b9-435f-9ee9-e71ddfeefa24_472182.jpg"/>
        <Card name="timex" image="https://m.media-amazon.com/images/I/51LH4VcClBL._SL1000_.jpg"/>
        <Card name="quartz" image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRWy0X6rBIsyAFqqSKZj6NsODmFvAhW450V9MacmrOFzJMOcD345SMKySwQ&s=10"/>
        </div>
        </>
    )
}
export default Watches;