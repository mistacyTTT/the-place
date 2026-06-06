import { Link } from "react-router-dom";

const Navbar = () => {
    return (
        <nav className="bg-blue-600 text-white px-6 py-4 flex gap-6">
            <Link to="/cars">Cars</Link>
            <Link to="/parking-slots">Parking Slots</Link>
            <Link to="/parking-records">Parking Records</Link>
            <Link to="/payments">Payments</Link>
            <Link to="/reports">Reports</Link>
            <Link to="/">Logout</Link>
        </nav>
    );
};

export default Navbar;