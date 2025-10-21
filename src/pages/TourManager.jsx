import React, { useEffect, useState } from "react";
import {
  getTuors,
  createTuor,
  updateTuor,
  deleteTuor,
} from "../api/tourService";
import TourForm from "../components/TourForm";
import TourList from "../components/TourList";

const TourManager = () => {
  const [tuors, setTuors] = useState([]);
  const [editingTuor, setEditingTuor] = useState(null);

  const fetchTuors = async () => {
    const data = await getTuors();
    setTuors(data);
  };

  useEffect(() => {
    fetchTuors();
  }, []);

  const handleAddOrUpdate = async (tuor) => {
    if (editingTuor) {
      await updateTuor(editingTuor.id, tuor);
      setEditingTuor(null);
    } else {
      await createTuor(tuor);
    }
    fetchTuors();
  };

  const handleDelete = async (id) => {
    await deleteTuor(id);
    fetchTuors();
  };

  const handleEdit = (tuor) => {
    setEditingTuor(tuor);
  };

  return (
    <div style={{ width: "90%", margin: "20px auto" }}>
      <h1>Quản lý Tour du lịch</h1>
      <TourForm onSubmit={handleAddOrUpdate} currentTuor={editingTuor} />
      <TourList tuors={tuors} onEdit={handleEdit} onDelete={handleDelete} />
    </div>
  );
};

export default TourManager;
