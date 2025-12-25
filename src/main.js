import Navbar from "./componentes/Navbar"
import Search from "./componentes/Search"
import Producte from "./componentes/Productes"
import About from "./componentes/About"
import Footer from "./componentes/Footer"


function App() {
    return (
        <div>
            <Navbar></Navbar>
            <Search></Search>
            <Producte></Producte>
            <About></About>
            <Footer></Footer>
        </div>
    )
}

export default App