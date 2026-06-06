import { useState, useEffect } from "react";
import { carEntry, carExit, getRecords, deleteRecord } from "../api/parkingRecords";

const parkingRecords = () => {
  const [formData, setFormData] = useState({ plateNumber: "", slotNumber: "" });
  const [records, setRecords] = useState([]);

  const fetchRecords = async () => {
    const res = await getRecords();
    setRecords(res.data);
  };

  useEffect(() => {
    fetchRecords();
  },[]);

  const handleEntry = async (e) => {
    e.preventdefault();
    try{
      await carEntry(formData);
      setFormData({ plateNumber: "", slotNumber: "" })
      fetchRecords();
    } catch (err) {
      alert ("Failed to record entry.")
    }
  };

  const handleExit = async (id) => {
    try {
      const res = await carExit(id);
      alert(`Exir recorded! Duration:${res.data.duration}h, Amount: ${res.data.amountPaid} RWF`);
      fetchRecords();
    } catch (err) {
      alert("Failed to record Exit");
    }
  };

  const handleDelete = async (id) => {
    try {
    const res = await deleteRecord(id);
    fetchRecords();
  } catch (err) {
    alert("Failed to delete Record.")
  }
};

return (
  <div>
    <h2 className="text-2xl font-bold mb-4 text-blue-600">Parking Records</h2>
    <form onSubmit={handleEntry} className="bg-white p-6 rounded shadow mb-6 flex gap-4">
      <input 
      type="text"
      placeholder="Plate Number"
      className="border p-2 rounded w-full"
      value={formData.plateNumber}
      onChange={(e) => setFormData({ ...formData, plateNumber: e.target.value})} 
      />
      <input 
      type="text"
      placeholder="Slot Number"
      className="border p-2 rounded w-full"
      value={formData.slotNumber}
      onChange={(e) => setFormData({ ...formData, slotNumber: e.target.value })} 
      />
      <button type="submit" className="bg-blue-600 text-white px-6 rounded hover:bg-blue-700">Record Entry</button>
    </form>

    <table className="w-full bg-white rounded shadow">
      <thead className="bg-blue-600 text white">
        <tr>
          <th className="p-3 text left">ID</th>
          <th className="p-3 text left">Plate Number</th>
          <th className="p-3 text left">Slot</th>
          <th className="p-3 text left">Entry Time</th>
          <th className="p-3 text left">Exit Time</th>
          <th className="p-3 text left">Duration (hrs)</th>
          <th className="p-3 text left">Actions</th>
        </tr>
      </thead>
      <tbody>
        {records.map((record) => (
          <tr key= {record.id} className="border-b hover:bg-gray-50">
            <td className="p-3">{record.id}</td>
            <td className="p-3">{record.plateNumber}</td>
            <td className="p-3">{record.slotNumber}</td>
            <td className="p-3">{new Date(record.entryTime).toLocaleString()}</td>
            <td className="p-3">{record.exitTime ? new Date(record.exitTime).toLocaleString(): "Still parked."}</td>
            <td className="p-3">{record.duration ?? "-"}</td>
            <td className="p-3">
              {record.exitTime && (
                <button onClick={() => handleExit(record.id)} className="bg-green-500 text-white px-3 py-1 rounded hover:bg-green-600">
                  Exit
                </button>
              )}
              <button onClick={() => handleDelete(record.id)} className="bg-red-500 text-white px-3 py-1 hover:bg-red-600">
                Delete 
                </button>
                </td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);
};

export default parkingRecords;