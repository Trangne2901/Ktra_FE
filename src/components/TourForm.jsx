import React, { useState, useEffect } from "react";

const TourForm = ({ onSubmit, currentTuor }) => {
  const [tuor, setTuor] = useState({ title: "", price: "", description: "" });

  useEffect(() => {
    if (currentTuor) {
      setTuor(currentTuor);
    }
  }, [currentTuor]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setTuor({ ...tuor, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(tuor);
    setTuor({ title: "", price: "", description: "" });
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: "20px" }}>
      <h3>{currentTuor ? "Cập nhật Tour" : "Thêm Tour mới"}</h3>
      <input
        type="text"
        name="title"
        placeholder="Tên tour"
        value={tuor.title}
        onChange={handleChange}
        required
      />
      <input
        type="number"
        name="price"
        placeholder="Giá tour"
        value={tuor.price}
        onChange={handleChange}
        required
      />
      <textarea
        name="description"
        placeholder="Mô tả tour"
        value={tuor.description}
        onChange={handleChange}
        required
      />
      <button type="submit">{currentTuor ? "Cập nhật" : "Thêm"}</button>
    </form>
  );
};

export default TourForm;
