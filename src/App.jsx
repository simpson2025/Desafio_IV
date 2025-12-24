import Navbar from "./components/Navbar";
import Home from "./components/Home";
import Footer from "./components/Footer";
import RegisterPage from "./auth/RegisterPage";
import LoginPage from "./auth/LoginPage";
import Cart from "./components/Cart";
import Pizza from "./components/Pizza";

function App() {
  return (
    <>
      <Navbar />
      {/* <Home /> */}
      {/* <RegisterPage/> */}
      {/* <LoginPage />  */}
      {/* <Cart/>  */}
      <Pizza />
      <Footer />
    </>
  );
}

export default App;
