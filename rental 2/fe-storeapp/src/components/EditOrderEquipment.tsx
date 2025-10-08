import React, { useState, useEffect } from 'react';
import { Trash2, Plus } from 'lucide-react';
import { getAllAlatCamping } from '../api/penyewaan';

interface EquipmentItem {
  alatCampingId: number;
  name: string;
  quantity: number;
  price: number;
  total: number;
}

interface EditOrderEquipmentProps {
  equipmentDetails: EquipmentItem[];
  onChange: (updatedEquipment: EquipmentItem[]) => void;
}

const EditOrderEquipment: React.FC<EditOrderEquipmentProps> = ({ equipmentDetails, onChange }) => {
  const [items, setItems] = useState<EquipmentItem[]>([]);
  const [availableEquipment, setAvailableEquipment] = useState<EquipmentItem[]>([]);
  const [selectedAlatId, setSelectedAlatId] = useState<number | null>(null);
  const [newQuantity, setNewQuantity] = useState<number>(1);

  useEffect(() => {
    setItems(equipmentDetails);
  }, [equipmentDetails]);

  useEffect(() => {
    const fetchAvailableEquipment = async () => {
      try {
        const alatList = await getAllAlatCamping() as any[];
        const mapped = alatList.map((alat: any) => ({
          alatCampingId: alat.alatCampingId,
          name: alat.nama,
          quantity: 0,
          price: alat.hargaSewaPerHari,
          total: 0,
        }));
        setAvailableEquipment(mapped);
        if (mapped.length > 0) {
          setSelectedAlatId(mapped[0].alatCampingId);
        }
      } catch (error) {
        console.error('Failed to fetch available equipment', error);
      }
    };
    fetchAvailableEquipment();
  }, []);

  const handleQuantityChange = (index: number, newQuantity: number) => {
    const updatedItems = [...items];
    updatedItems[index].quantity = newQuantity;
    updatedItems[index].total = updatedItems[index].price * newQuantity;
    setItems(updatedItems);
    onChange(updatedItems);
  };

  const handleDelete = (index: number) => {
    const updatedItems = items.filter((_, i) => i !== index);
    setItems(updatedItems);
    onChange(updatedItems);
  };

  const handleAddItem = () => {
    if (selectedAlatId === null) return;
    if (items.some((item) => item.alatCampingId === selectedAlatId)) {
      alert('Item already added');
      return;
    }
    const alatToAdd = availableEquipment.find((a) => a.alatCampingId === selectedAlatId);
    if (!alatToAdd) return;
    const newItem: EquipmentItem = {
      ...alatToAdd,
      quantity: newQuantity,
      total: alatToAdd.price * newQuantity,
    };
    const updatedItems = [...items, newItem];
    setItems(updatedItems);
    onChange(updatedItems);
    setNewQuantity(1);
  };

  return (
    <div>
      <div className="flex items-center gap-2 mb-4">
        <select
          className="border border-gray-300 rounded-md px-2 py-1"
          value={selectedAlatId ?? undefined}
          onChange={(e) => setSelectedAlatId(Number(e.target.value))}
        >
          {availableEquipment.map((alat) => (
            <option key={alat.alatCampingId} value={alat.alatCampingId}>
              {alat.name} - {alat.price.toLocaleString()}
            </option>
          ))}
        </select>
        <input
          type="number"
          min={1}
          className="w-16 px-2 py-1 border border-gray-300 rounded-md text-right"
          value={newQuantity}
          onChange={(e) => setNewQuantity(Number(e.target.value))}
        />
        <button
          className="flex items-center gap-1 bg-blue-600 text-white px-3 py-1 rounded-md hover:bg-blue-700"
          onClick={handleAddItem}
        >
          <Plus size={16} />
          Add Item
        </button>
      </div>
      <div className="space-y-4">
        {items.map((item, index) => (
          <div key={item.alatCampingId} className="flex items-center space-x-4 p-3 border rounded-md">
            <div className="flex-1">
              <p className="font-semibold">{item.name}</p>
              <p className="text-sm text-gray-500">Price per day: {item.price.toLocaleString('id-ID')}</p>
            </div>
            <div className="w-24">
              <label htmlFor={`quantity-${item.alatCampingId}`} className="block text-sm font-medium text-gray-700">
                Quantity
              </label>
              <input
                type="number"
                id={`quantity-${item.alatCampingId}`}
                min={1}
                value={item.quantity}
                onChange={(e) => handleQuantityChange(index, parseInt(e.target.value) || 1)}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
              />
            </div>
            <div className="w-32 text-right flex items-center justify-end space-x-2">
              <p className="font-semibold">Total: {items[index].total.toLocaleString('id-ID')}</p>
              <button
                onClick={() => handleDelete(index)}
                className="text-red-600 hover:text-red-800"
                title="Delete Item"
                aria-label={`Delete ${item.name}`}
              >
                <Trash2 className="w-5 h-5" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default EditOrderEquipment;
