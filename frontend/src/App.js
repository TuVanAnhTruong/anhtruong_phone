import Header from "./layouts/Header";
import "./assets/sass/ui.scss";
import "./assets/sass/responsive.scss";
import "./assets/sass/bootstrap.scss";
import Footer from "./layouts/Footer";
import Main from "./layouts/Main";
import { CartProvider } from "./context/CartContext";

function App() {
  return (
    <div>
      <CartProvider>
        <Header />
        <Main />
        <Footer />
      </CartProvider>
    </div>
  );
}
export default App;
