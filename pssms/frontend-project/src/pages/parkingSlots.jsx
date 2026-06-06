import { useState, useEffect } from "react";
import { addSlot, getSlots } from "../api/parkingSlots.js";

const parkingSlots = () => {
  const [ formData, setFormData ] = useState({ slotNumber: "", slotStatus: "available"});
  const [slots, setSlots] = useState([]);

  const fetchSlots = async () => {
    const res = await getSlots();
    setSlots(res.data);
  };

  useEffect(() => {
    fetchSlots();
  },[]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await addSlot(formData);
      setFormData({slotNumber: "", slotStatus: "available"});
      fetchSlots();
    } catch (err) {
      alert("Failed to add slot.")
    }
  };

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4 text-blue-400">Parking Slots</h2>
      <form onSubmit={handleSubmit} className="bg-white p-6 rounde shadow mb-6 flex gap-4">
        <input 
        type="text"
        placeholder="Slot Number"
        className="border p-2 rounded w-full"
        value={formData.slotNumber}
        onChange={(e) => setFormData({ ...formData, slotNumber: e.target.value })} 
        />
        <select 
        className="border p-2 rounded w-full"
        value={formData.slotStatus}
        onChange={(e) => setFormData({ ...formData, slotStatus: e.target.value})}>
          <option value="available">Available</option>
          <option value="occupied">Occupied</option>
        </select>
        <button type="submit" className="bg-blue-600 text-white px-6 rounded hover:bg-blue-700">Add</button>
      </form>

      <table className="w-full bg-white rounded shadow">
        <thead className="bg-blue-600 text-white">
          <tr>
            <th className="p-3 text-left">Slot Number</th>
            <th className="p-3 text-left">Status</th>
          </tr>
        </thead>
        <tbody>
          {slots.map((slot) => (
            <tr key={slot.slotNumber} className="border-b hover:bg-gray-50">
              <td className="p-3">{slot.slotNumber}</td>
              <td className="p-3">
                <span className={`px-2 py-1 rounded text-white text-sm ${slot.slotStatus === "available" ? "bg-green-500" : "bg-red-500"}`}>
                  {slot.slotStatus}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default parkingSlots;