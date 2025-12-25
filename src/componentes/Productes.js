import one from "../assets/images/one.jpg"
import two from "../assets/images/two.jpg"
import three from "../assets/images/three.jpg"


function Producte() {
  return (
    <div className="products">
      <div className="box">

        <img src={one} alt="fogg"></img>
        <h2 >Fogg</h2>
        <p>Fogg Wood Extreme, Eau De Parfum, Long-lasting Perfume, 100ml</p>

      </div>

      <div className="box">

        <img src={two} alt="fogg"></img>
        <h2>Denver</h2>
        <p>Fogg Wood Extreme, Eau De Parfum, Long-lasting Perfume, 100ml</p>

      </div>

      <div className="box">
        <img src={three} alt="fogg"></img>
        <h2>Villain</h2>
        <p>Fogg Wood Extreme, Eau De Parfum, Long-lasting Perfume, 100ml</p>

      </div>
    </div>
  )
}

export default Producte
