import { useState, useEffect } from "react"
import { addCar, getcars } from "../api/cars.js"

const Cars = () => {
  const [formData, setFormData] = useState ({ plateNumber: "", driverName: "", phoneNumber: ""});
  const [cars, setCars]= useState([]);

  const fetchCars = async () => {
    const res = await getcars();
    setCars(res.data);
  };

  useEffect(() => {
    fetchCars();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await addCar(formData);
      setFormData({plateNumber: "", driverName: "", phoneNumber: ""});
      fetchCars();
    } catch (err) {
      alert("Failed to add car.");
    }
  };
  
  return (
    <div>
      <h2 className="text-2xl font-bold mb-4 text-blue-600">Cars</h2>
      <form onSubmit={handleSubmit} className="bg-white p-6 rounded shadow mb-6 flex gap-4">
        <input 
        type="text"
        placeholder="Plate Number"
        className="border p-2 rounded w-full"
        value={formData.plateNumber}
        onChange={(e) => setFormData({ ...formData, plateNumber: e.target.value})}
         />
         <input 
         type="text"
         placeholder="Driver Name"
         className="border p-2 rounded w-full"
         value={formData.driverName}
         onChange={(e) => setFormData({ ...formData, driverName: e.target.value})}
          />
          <input 
          type="text"
          placeholder="Phone Number"
          className="border p-2 rounded w-full"
          value={formData.phoneNumber}
          onChange={(e) => setFormData({ ...formData, phoneNumber: e.target.value})} 
          />
          <button type="submit" className="bg-blue-600 text-white px-6 rounded hover:bg-blue-700">Add</button>
      </form>

      <table className="w-full bg-white rounded shadow">
        <thead className="bg-blue-600 text-white">
          <tr>
            <th className="p-3 text-left">Plate Number</th>
            <th className="p-3 text-left">Driver Name</th>
            <th className="p-3 text-left">Phone Number</th>
          </tr>
        </thead>

        <tbody>
          {cars.map((car) => (
            <tr key={car.plateNumber} className="border-b hover:bg-gray-50">
              <td className="p-3">{car.plateNumber}</td>
              <td className="p-3">{car.driverName}</td>
              <td className="p-3">{car.phoneNumber}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Cars;