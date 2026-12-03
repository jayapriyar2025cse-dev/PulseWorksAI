import Card from "./Card";

function Banner() {
    return (
        <div className="ban">
          <h2 className="h">Value 365</h2>
            <div className="banner-cards">
               
                <Card className="banner" image="./kenstaar.jpg" />
                <Card className="banner" image="https://rukminim1.flixcart.com/fk-p-flap/1580/2380/image/63457f82c7b5c2fa.jpg?q=60" />
                <Card className="banner" image="https://rukminim1.flixcart.com/fk-p-flap/1580/2380/image/418318169057c3be.jpg?q=60" />

            </div>

        </div>
    );
}

export default Banner;