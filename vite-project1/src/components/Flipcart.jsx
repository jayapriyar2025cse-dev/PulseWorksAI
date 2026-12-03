import Card from "./Card";

function Flipcart()
{
    return(
        <>
        <section>
        <h2>Suggested For You</h2>
        <div className="cont">
         <Card image="https://rukminim1.flixcart.com/image/140/180/xif0q/watch/r/7/0/1-tsot109-limestone-men-resized-original-imahgfzyzpcgyqfu.jpeg?q=60"
           name="LIMESTONE Analog..."
           price="411"
           oldPrice="2,099"
           offer="374"
           deal="More"
         />
        <Card className="card2" image="https://rukminim1.flixcart.com/fk-p-thumbnail/336/160/images/cgt/FPS/CNInGdMPs-TH-Yn_bzs1gCgA/manifest.jpg?q=90"
         name="LOIS CARON Pr..."
           price="372"
           oldPrice="1,999"
           offer="353"
           deal=""
        />
         <Card image="https://rukminim1.flixcart.com/image/140/180/xif0q/watch/j/u/x/1-rlx033-limestone-men-original-imahs2p8st9zzzwu.jpeg?q=60"
           name="LOIS CARON EL..."
           price="241"
           oldPrice="1,999"
           offer="328"
           deal="Hot Deal"
         />
          <Card image="https://rukminim1.flixcart.com/image/140/180/xif0q/watch/p/c/1/1-lcs-8397-lois-caron-men-resized-original-imahmbwhtuxnkgqw.jpeg?q=60"
           name="LIMESTONE Le..."
           price="428"
           oldPrice="2,099"
           offer="389"
           deal=""
          />
           <Card image="https://rukminim1.flixcart.com/image/140/180/xif0q/watch/e/8/k/1-lcs-8395-lois-caron-men-women-original-imahjrkedp9nejjh.jpeg?q=60"
            name="LOIS CARON EL..."
           price="310"
           oldPrice="1,999"
           offer="294"
           deal="Hot Deal"
           />
            <Card image="https://rukminim1.flixcart.com/image/140/180/xif0q/watch/m/4/g/-original-imahfszwrcyzrgxb.jpeg?q=60"
            name="LIMESTONE DAY&..."
           price="317"
           oldPrice="4,099"
           offer="301"
           deal="Hot Deal"
            />
        </div>
         </section>
        </>
    )
}
export default Flipcart;