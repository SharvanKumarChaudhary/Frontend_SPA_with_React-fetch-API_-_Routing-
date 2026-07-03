import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav style={{ padding: "15px", background: "#f0f0f0" }}>
      <Link to="/">Home</Link> |{" "}
      <Link to="/add">Add Subscriber</Link>
    </nav>
  );
}

export default Navbar;