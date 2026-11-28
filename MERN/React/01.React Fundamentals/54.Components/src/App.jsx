import ProductList from "./components/ProductList";
import ProductCard from "./components/ProductList";
function Navbar(){
  return (
    <nav>
      <h2>My Store</h2>
    </nav>
    
  );
}

function App(){
  return (
    <div>
      <Navbar/>
      
      <ProductCard/>
    </div>
  );
}

export default App;