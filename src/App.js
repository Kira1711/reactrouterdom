// Import global CSS file
import './App.css';

// Import required components and hooks from react-router-dom
import {
  BrowserRouter, // Wraps the entire app and enables routing
  Routes,        // Container for all routes
  Route,         // Defines individual routes
  Link,          // Used for basic navigation
  NavLink,       // Used for navigation with active styling
  useParams,     // Hook to access URL parameters
  Outlet         // Placeholder for nested routes
} from 'react-router-dom';

/* -------------------- Pages -------------------- */

// Home page component
function Home() {
  return <h1>Home Page</h1>;
}

// About page component (not used currently, but kept for future use)
function About() {
  return <h1>About Page</h1>;
}

// Displays customer name using URL parameter
function Info() {
  // Extract "firstname" from the URL (e.g. /customer/Emil)
  const { firstname } = useParams();
  return <h1>Hello, {firstname}!</h1>;
}

/* -------------------- Products Section -------------------- */

// Parent Products component
// Uses <Outlet /> to render nested product routes
function Products() {
  return (
    <div>
      <h1>Products Page</h1>

      {/* Product navigation */}
      <nav style={{ marginBottom: '20px' }}>
        <Link to="/products/car">Cars</Link> |{" "}
        <Link to="/products/bike">Bikes</Link>
      </nav>

      {/* Nested route content (Car or Bike) will appear here */}
      <Outlet />
    </div>
  );
}

// Cars product list
function CarProducts() {
  return (
    <div>
      <h2>Cars</h2>
      <ul>
        <li>Audi</li>
        <li>BMW</li>
        <li>Volvo</li>
      </ul>
    </div>
  );
}

// Bikes product list
function BikeProducts() {
  return (
    <div>
      <h2>Bikes</h2>
      <ul>
        <li>Yamaha</li>
        <li>Suzuki</li>
        <li>Honda</li>
      </ul>
    </div>
  );
}

/* -------------------- Customers Section -------------------- */

// Customers parent component
// Displays customer names and renders selected customer info
const Customers = () => {
  return (
    <div>
      <h1>Customers</h1>

      {/* Customer navigation */}
      <nav style={{ marginBottom: '20px' }}>
        <NavLink style={navLinkStyles} to="Emil">Emil</NavLink> |{" "}
        <NavLink style={navLinkStyles} to="Tobias">Tobias</NavLink> |{" "}
        <NavLink style={navLinkStyles} to="Linus">Linus</NavLink>
      </nav>

      {/* Selected customer info will appear here */}
      <Outlet />
    </div>
  );
};

/* -------------------- NavLink Active Style -------------------- */

// Styling function for active NavLink
const navLinkStyles = ({ isActive }) => ({
  color: isActive ? '#007bff' : '#333',
  textDecoration: isActive ? 'none' : 'underline',
  fontWeight: isActive ? 'bold' : 'normal',
  padding: '5px 10px'
});

/* -------------------- App Component -------------------- */

function App() {
  return (
    // BrowserRouter enables routing in the app
    <BrowserRouter>

      {/* Main navigation menu */}
      <nav>
        <Link to="/">Home</Link> |{" "}
        <Link to="/products">Products</Link> |{" "}
        <Link to="/customer">Customer</Link>
      </nav>

      {/* Route definitions */}
      <Routes>

        {/* Home route */}
        <Route path="/" element={<Home />} />

        {/* Products route with nested routes */}
        <Route path="/products" element={<Products />}>
          <Route path="car" element={<CarProducts />} />
          <Route path="bike" element={<BikeProducts />} />
        </Route>

        {/* Customer route with dynamic parameter */}
        <Route path="/customer" element={<Customers />}>
          <Route path=":firstname" element={<Info />} />
        </Route>

      </Routes>
    </BrowserRouter>
  );
}

// Export App component
export default App;
