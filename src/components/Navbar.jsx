import styleNavbar from "./Navbar.module.css";

const Navbar = () => {
  // Logica de javascript
  const total = 2500;
  const token = false;
  return (
    <>
      <nav className={styleNavbar.Navbar}>
        <h2>pizzeria Mamma Mia♥</h2>

        <div>
          <button>Home</button>
          {token ? (
            <>
            <button>Login</button>
             <button>Registrer</button>
            </>
            ) 
          
          :(
            <>
          <button>Profile</button>
           <button>Logout</button>
            </>
        )
          
        }

        </div>
        <span> ${total.toLocaleString("es-CL")} </span>
      </nav>
    </>
  );
};

export default Navbar;
 