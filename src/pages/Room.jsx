import { useState, useEffect } from 'react';
import api from '../utils/api';
import Layout from '../components/Layout';

const Rooms = () => {
  const [rooms, setRooms] = useState([]);
  const [formData, setFormData] = useState({
    roomCode: '',
    building: '',
    lat: '',
    lng: '',
    radius: 100
  });

  const fetchRooms = async () => {
    const { data } = await api.get('/admin/rooms');
    setRooms(data);
  };

  useEffect(() => {
    fetchRooms();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post('/admin/rooms', formData);
      alert('Room Added Successfully');
      setFormData({ roomCode: '', building: '', lat: '', lng: '', radius: 100 });
      fetchRooms();
    } catch (error) {
      alert('Error creating room');
    }
  };

  return (
    <Layout>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Room Configuration</h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Form */}
        <div className="bg-white p-6 rounded shadow">
          <h2 className="text-lg font-semibold mb-4">Add New Room</h2>
          <form onSubmit={handleSubmit}>
            <div className="grid grid-cols-2 gap-4">
              <div className="mb-4">
                <label className="block text-sm text-gray-600">Room Code (e.g. 301)</label>
                <input required type="text" className="w-full border p-2 rounded" 
                  value={formData.roomCode}
                  onChange={(e) => setFormData({...formData, roomCode: e.target.value})}
                />
              </div>
              <div className="mb-4">
                <label className="block text-sm text-gray-600">Building</label>
                <input required type="text" className="w-full border p-2 rounded"
                  value={formData.building}
                  onChange={(e) => setFormData({...formData, building: e.target.value})}
                />
              </div>
            </div>
            <div className="grid grid-cols-3 gap-4">
              <div className="mb-4">
                <label className="block text-sm text-gray-600">Latitude</label>
                <input required type="number" step="any" className="w-full border p-2 rounded"
                  value={formData.lat}
                  onChange={(e) => setFormData({...formData, lat: e.target.value})}
                />
              </div>
              <div className="mb-4">
                <label className="block text-sm text-gray-600">Longitude</label>
                <input required type="number" step="any" className="w-full border p-2 rounded"
                  value={formData.lng}
                  onChange={(e) => setFormData({...formData, lng: e.target.value})}
                />
              </div>
              <div className="mb-4">
                <label className="block text-sm text-gray-600">Radius (m)</label>
                <input required type="number" className="w-full border p-2 rounded"
                  value={formData.radius}
                  onChange={(e) => setFormData({...formData, radius: e.target.value})}
                />
              </div>
            </div>
            <button className="bg-blue-600 text-white px-4 py-2 rounded w-full">Save Room</button>
          </form>
        </div>

        {/* List */}
        <div className="bg-white p-6 rounded shadow">
          <h2 className="text-lg font-semibold mb-4">Existing Rooms</h2>
          <div className="overflow-auto max-h-96">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b">
                  <th className="p-2">Code</th>
                  <th className="p-2">Building</th>
                  <th className="p-2">Coords</th>
                </tr>
              </thead>
              <tbody>
                {rooms.map((room) => (
                  <tr key={room._id} className="border-b hover:bg-gray-50">
                    <td className="p-2 font-bold">{room.roomCode}</td>
                    <td className="p-2">{room.building}</td>
                    <td className="p-2 text-sm text-gray-500">
                      {room.location.coordinates[1].toFixed(4)}, {room.location.coordinates[0].toFixed(4)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Rooms;