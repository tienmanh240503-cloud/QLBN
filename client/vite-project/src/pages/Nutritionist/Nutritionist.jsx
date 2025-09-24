import React, { useState } from "react";
import "./Nutritionist.css"; // có thể tái sử dụng css của Doctors

const nutritionistsList = [
  {
    id: 1,
    name: "TS.DS Nguyễn Văn A",
    position: "Tiến sĩ, Dược sĩ",
    specialty: "Dinh dưỡng lâm sàng",
    role: "Trưởng khoa",
    image: "https://via.placeholder.com/150x200.png?text=Nutritionist+A",
    detail:
      "Chuyên gia dinh dưỡng lâm sàng, hơn 20 năm kinh nghiệm xây dựng chế độ ăn cho bệnh nhân tim mạch, tiểu đường.",
  },
  {
    id: 2,
    name: "ThS.DS Trần Thị B",
    position: "Thạc sĩ, Dược sĩ",
    specialty: "Dinh dưỡng cộng đồng",
    role: "Phó khoa",
    image: "https://via.placeholder.com/150x200.png?text=Nutritionist+B",
    detail:
      "Chuyên nghiên cứu chế độ ăn cân bằng cho trẻ em và người cao tuổi.",
  },
  {
    id: 3,
    name: "CN Dinh dưỡng Lê Văn C",
    position: "Cử nhân Dinh dưỡng",
    specialty: "Dinh dưỡng vận động",
    role: "Chuyên gia",
    image: "https://via.placeholder.com/150x200.png?text=Nutritionist+C",
    detail:
      "Tư vấn dinh dưỡng cho vận động viên chuyên nghiệp và người tập luyện thể hình.",
  },
  {
    id: 4,
    name: "BSCKI Phạm Thị D",
    position: "Bác sĩ chuyên khoa I",
    specialty: "Dinh dưỡng nhi khoa",
    role: "Bác sĩ điều trị",
    image: "https://via.placeholder.com/150x200.png?text=Nutritionist+D",
    detail:
      "Chuyên điều trị suy dinh dưỡng, béo phì ở trẻ em và tư vấn chế độ ăn khoa học.",
  },
  // 👉 Bạn có thể thêm tiếp danh sách tùy ý
];

const Nutritionist = () => {
  const [selectedNutritionist, setSelectedNutritionist] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);

  const nutritionistsPerPage = 8;
  const indexOfLast = currentPage * nutritionistsPerPage;
  const indexOfFirst = indexOfLast - nutritionistsPerPage;
  const currentNutritionists = nutritionistsList.slice(indexOfFirst, indexOfLast);

  const totalPages = Math.ceil(nutritionistsList.length / nutritionistsPerPage);

  return (
    <div className="container doctors-container">
      <h2 className="fw-bold mt-4 mb-4 position-relative d-inline-block">
        Chuyên gia dinh dưỡng
        <span className="underline"></span>
      </h2>

      <div className="row g-4">
        {currentNutritionists.map((nutri) => (
          <div key={nutri.id} className="col-md-6">
            <div
              className="doctor-card d-flex align-items-center p-3 shadow-sm"
              style={{ cursor: "pointer" }}
              onClick={() => setSelectedNutritionist(nutri)}
            >
              <img
                src={nutri.image}
                alt={nutri.name}
                className="doctor-img me-3"
                style={{ width: "100px", height: "120px", objectFit: "cover" }}
              />
              <div>
                <h5 className="text-primary fw-bold">{nutri.name}</h5>
                <p className="mb-1">🎓 {nutri.position}</p>
                <p className="mb-1">🥗 {nutri.specialty}</p>
                <p className="mb-0">👩‍⚕️ {nutri.role}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Pagination */}
      <div className="pagination mt-4 d-flex justify-content-center">
        <button
          className="btn btn-sm btn-outline-primary mx-1"
          disabled={currentPage === 1}
          onClick={() => setCurrentPage(currentPage - 1)}
        >
          &lt;
        </button>
        {[...Array(totalPages)].map((_, i) => (
          <button
            key={i}
            className={`btn btn-sm mx-1 ${
              currentPage === i + 1 ? "btn-primary" : "btn-outline-primary"
            }`}
            onClick={() => setCurrentPage(i + 1)}
          >
            {i + 1}
          </button>
        ))}
        <button
          className="btn btn-sm btn-outline-primary mx-1"
          disabled={currentPage === totalPages}
          onClick={() => setCurrentPage(currentPage + 1)}
        >
          &gt;
        </button>
      </div>

      {/* Modal chi tiết */}
      {selectedNutritionist && (
        <div
          className="modal fade show"
          style={{ display: "block", background: "rgba(0,0,0,0.5)" }}
        >
          <div className="modal-dialog modal-lg modal-dialog-centered">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title fw-bold">{selectedNutritionist.name}</h5>
                <button
                  type="button"
                  className="btn-close"
                  onClick={() => setSelectedNutritionist(null)}
                ></button>
              </div>
              <div className="modal-body d-flex">
                <img
                  src={selectedNutritionist.image}
                  alt={selectedNutritionist.name}
                  className="me-3"
                  style={{ width: "150px", height: "180px", objectFit: "cover" }}
                />
                <div>
                  <p>
                    <strong>Chức danh:</strong> {selectedNutritionist.position}
                  </p>
                  <p>
                    <strong>Chuyên ngành:</strong> {selectedNutritionist.specialty}
                  </p>
                  <p>
                    <strong>Chức vụ:</strong> {selectedNutritionist.role}
                  </p>
                  <p>
                    <strong>Giới thiệu:</strong> {selectedNutritionist.detail}
                  </p>
                </div>
              </div>
              <div className="modal-footer">
                <button
                  className="btn btn-secondary"
                  onClick={() => setSelectedNutritionist(null)}
                >
                  Đóng
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Nutritionist;
