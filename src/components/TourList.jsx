import React from "react";

const TourList = ({ tuors, onEdit, onDelete }) => {
  return (
    <table border="1" cellPadding="8" cellSpacing="0" style={{ width: "100%" }}>
      <thead>
        <tr>
          <th>#</th>
          <th>Tên Tour</th>
          <th>Giá</th>
          <th>Mô tả</th>
          <th>Hành động</th>
        </tr>
      </thead>
      <tbody>
        {tuors.map((tuor) => (
          <tr key={tuor.id}>
            <td>{tuor.id}</td>
            <td>{tuor.title}</td>
            <td>{tuor.price}</td>
            <td style={{ textAlign: "justify" }}>{tuor.description}</td>
            <td>
              <button onClick={() => onEdit(tuor)}>Cập nhật</button>
              <button
                onClick={() => {
                  if (window.confirm("Bạn có chắc muốn xóa tour này?")) {
                    onDelete(tuor.id);
                  }
                }}
              >
                Xóa
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default TourList;
