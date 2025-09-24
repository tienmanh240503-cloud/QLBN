import React, { useState } from "react";
import "./Doctors.css";

const doctorsList = [
  {
    id: 1,
    name: "PGS.TS.BS Phạm Nguyễn Vinh",
    position: "Phó Giáo sư, Tiến sĩ, Bác sĩ",
    specialty: "Tim mạch",
    role: "Trưởng khoa",
    image: "https://via.placeholder.com/150x200.png?text=Doctor+Vinh",
    detail: "BS Phạm Nguyễn Vinh là chuyên gia đầu ngành Nội tim mạch tại Việt Nam, với hơn 30 năm kinh nghiệm chẩn đoán và điều trị các bệnh lý tim mạch phức tạp, từng tu nghiệp tại Pháp.",
  },
  {
    id: 2,
    name: "TS.BS Đỗ Minh Hùng",
    position: "Tiến sĩ, Bác sĩ",
    specialty: "Tim mạch",
    role: "Phó khoa",
    image: "https://via.placeholder.com/150x200.png?text=Doctor+Hùng",
    detail: "BS Đỗ Minh Hùng có gần 30 năm kinh nghiệm trong lĩnh vực tim mạch, chuyên về can thiệp tim mạch và điều trị bệnh lý mạch vành.",
  },
  {
    id: 3,
    name: "ThS.BS Chu Tấn Sĩ",
    position: "Thạc sĩ, Bác sĩ Chuyên khoa II",
    specialty: "Thần kinh",
    role: "Trưởng khoa",
    image: "https://via.placeholder.com/150x200.png?text=Doctor+Sĩ",
    detail: "BS Chu Tấn Sĩ có hơn 30 năm kinh nghiệm ngoại thần kinh, chuyên phẫu thuật các bệnh lý não và cột sống, từng học tập tại các trung tâm hàng đầu quốc tế.",
  },
  {
    id: 4,
    name: "TS.BS Cao Vũ Hùng",
    position: "Tiến sĩ, Bác sĩ",
    specialty: "Thần kinh",
    role: "Bác sĩ điều trị",
    image: "https://via.placeholder.com/150x200.png?text=Doctor+Hùng",
    detail: "BS Cao Vũ Hùng là Giám đốc Trung tâm Thần kinh, chuyên nội thần kinh với kinh nghiệm điều trị đột quỵ và động kinh.",
  },
  {
    id: 5,
    name: "TTƯT.PGS.TS Vũ Chí Dũng",
    position: "Phó Giáo sư, Tiến sĩ, Bác sĩ",
    specialty: "Nội tiết",
    role: "Trưởng khoa",
    image: "https://via.placeholder.com/150x200.png?text=Doctor+Dũng",
    detail: "BS Vũ Chí Dũng có hơn 25 năm kinh nghiệm nội tiết - chuyển hóa, chuyên điều trị tiểu đường và rối loạn tuyến giáp.",
  },
  {
    id: 6,
    name: "BS Thùy Nga",
    position: "Bác sĩ",
    specialty: "Nội tiết",
    role: "Bác sĩ điều trị",
    image: "https://via.placeholder.com/150x200.png?text=Doctor+Nga",
    detail: "BS Thùy Nga chuyên về nội tiết ở trẻ em, với kinh nghiệm tư vấn dinh dưỡng và điều trị suy dinh dưỡng.",
  },
  {
    id: 7,
    name: "PGS.TS Lê Thị Hồng Hanh",
    position: "Phó Giáo sư, Tiến sĩ",
    specialty: "Hô hấp",
    role: "Trưởng khoa",
    image: "https://via.placeholder.com/150x200.png?text=Doctor+Hanh",
    detail: "BS Lê Thị Hồng Hanh là Giám đốc Trung tâm Hô hấp, hơn 20 năm kinh nghiệm điều trị hen suyễn và COPD ở trẻ em.",
  },
  {
    id: 8,
    name: "BS Nguyễn Bá Mỹ Nhi",
    position: "Bác sĩ Chuyên khoa II",
    specialty: "Hô hấp",
    role: "Phó khoa",
    image: "https://via.placeholder.com/150x200.png?text=Doctor+Nhi",
    detail: "BS Nguyễn Bá Mỹ Nhi chuyên hô hấp nhi khoa, với kinh nghiệm xử lý các bệnh lý phổi nhiễm trùng.",
  },
  {
    id: 9,
    name: "ThS.BS Lê Thị Lan Anh",
    position: "Thạc sĩ, Bác sĩ",
    specialty: "Da liễu",
    role: "Trưởng khoa",
    image: "https://via.placeholder.com/150x200.png?text=Doctor+Lan+Anh",
    detail: "BS Lê Thị Lan Anh có 20 năm kinh nghiệm da liễu, chuyên điều trị vảy nến và thẩm mỹ da.",
  },
  {
    id: 10,
    name: "BS Nguyễn Thị Hạnh Trang",
    position: "Bác sĩ Chuyên khoa I",
    specialty: "Da liễu",
    role: "Bác sĩ điều trị",
    image: "https://via.placeholder.com/150x200.png?text=Doctor+Trang",
    detail: "BS Nguyễn Thị Hạnh Trang chuyên da liễu nhi, điều trị các bệnh da ở trẻ em như chàm và dị ứng.",
  },
  {
    id: 11,
    name: "TS.BS Cam Ngọc Phượng",
    position: "Tiến sĩ, Bác sĩ",
    specialty: "Mắt",
    role: "Trưởng khoa",
    image: "https://via.placeholder.com/150x200.png?text=Doctor+Phượng",
    detail: "BS Cam Ngọc Phượng hơn 30 năm kinh nghiệm nhãn khoa, chuyên phẫu thuật đục thủy tinh thể và Lasik.",
  },
  {
    id: 12,
    name: "BS Tăng Hà Nam Anh",
    position: "Bác sĩ",
    specialty: "Mắt",
    role: "Bác sĩ điều trị",
    image: "https://via.placeholder.com/150x200.png?text=Doctor+Anh",
    detail: "BS Tăng Hà Nam Anh chuyên khám mắt trẻ em và điều trị cận thị.",
  },
  {
    id: 13,
    name: "TS.BS Bùi Thị Phương Nga",
    position: "Tiến sĩ, Bác sĩ",
    specialty: "Sản",
    role: "Trưởng khoa",
    image: "https://via.placeholder.com/150x200.png?text=Doctor+Nga",
    detail: "BS Bùi Thị Phương Nga có 30 năm kinh nghiệm sản phụ khoa, chuyên hỗ trợ sinh sản IVF.",
  },
  {
    id: 14,
    name: "BS Nguyễn Thanh Tâm",
    position: "Bác sĩ",
    specialty: "Sản",
    role: "Phó khoa",
    image: "https://via.placeholder.com/150x200.png?text=Doctor+Tâm",
    detail: "BS Nguyễn Thanh Tâm chuyên sàn chậu nữ và phục hồi sau sinh.",
  },
  {
    id: 15,
    name: "PGS.TS.BS Trần Văn Hinh",
    position: "Phó Giáo sư, Tiến sĩ, Bác sĩ Chuyên khoa II",
    specialty: "Ngoại tổng quát",
    role: "Trưởng khoa",
    image: "https://via.placeholder.com/150x200.png?text=Doctor+Hinh",
    detail: "BS Trần Văn Hinh hơn 30 năm kinh nghiệm phẫu thuật tiết niệu và ghép thận.",
  },
  {
    id: 16,
    name: "GS.TS.BS Trần Quán Anh",
    position: "Giáo sư, Tiến sĩ, Bác sĩ",
    specialty: "Ngoại tổng quát",
    role: "Bác sĩ điều trị",
    image: "https://via.placeholder.com/150x200.png?text=Doctor+Anh",
    detail: "BS Trần Quán Anh là người sáng lập nam học Việt Nam, chuyên tiết niệu nam khoa.",
  },
  {
    id: 17,
    name: "ThS.BS Nguyễn Thị Ngọc Nga",
    position: "Thạc sĩ, Bác sĩ",
    specialty: "Răng hàm mặt",
    role: "Trưởng khoa",
    image: "https://via.placeholder.com/150x200.png?text=Doctor+Nga",
    detail: "BS Nguyễn Thị Ngọc Nga chuyên chỉnh nha và implant răng.",
  },
  {
    id: 18,
    name: "BS Phạm Hữu Hòa",
    position: "Bác sĩ Cao cấp",
    specialty: "Tai mũi họng",
    role: "Phó khoa",
    image: "https://via.placeholder.com/150x200.png?text=Doctor+Hòa",
    detail: "BS Phạm Hữu Hòa chuyên can thiệp tai mũi họng ở trẻ em.",
  },
  {
    id: 19,
    name: "TS.BS Trần Hải Bình",
    position: "Tiến sĩ, Bác sĩ",
    specialty: "Ung bướu",
    role: "Trưởng khoa",
    image: "https://via.placeholder.com/150x200.png?text=Doctor+Bình",
    detail: "BS Trần Hải Bình là Phó khoa Ung bướu, chuyên hóa trị và xạ trị ung thư.",
  },
  {
    id: 20,
    name: "BS Trần Vương Thảo Nghi",
    position: "Bác sĩ",
    specialty: "Ung bướu",
    role: "Bác sĩ điều trị",
    image: "https://via.placeholder.com/150x200.png?text=Doctor+Nghi",
    detail: "BS Trần Vương Thảo Nghi có gần 20 năm kinh nghiệm ung bướu, chuyên điều trị thành công nhiều ca khó.",
  },
];

const Doctors = () => {
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);

  const doctorsPerPage = 8; // ✅ 8 bác sĩ / trang

  const indexOfLastDoctor = currentPage * doctorsPerPage;
  const indexOfFirstDoctor = indexOfLastDoctor - doctorsPerPage;
  const currentDoctors = doctorsList.slice(
    indexOfFirstDoctor,
    indexOfLastDoctor
  );

  const totalPages = Math.ceil(doctorsList.length / doctorsPerPage);

  return (
    <div className="container doctors-container">
      {/* Danh sách bác sĩ */}
      <h2 className="fw-bold mt-4 mb-4 position-relative d-inline-block">
        Danh sách bác sĩ
        <span className="underline"></span>
      </h2>

      <div className="row g-4">
        {currentDoctors.map((doc) => (
          <div key={doc.id} className="col-md-6">
            <div
              className="doctor-card d-flex align-items-center p-3 shadow-sm"
              style={{ cursor: "pointer" }}
              onClick={() => setSelectedDoctor(doc)}
            >
              <img
                src={doc.image}
                alt={doc.name}
                className="doctor-img me-3"
                style={{ width: "100px", height: "120px", objectFit: "cover" }}
              />
              <div>
                <h5 className="text-primary fw-bold">{doc.name}</h5>
                <p className="mb-1">🎓 {doc.position}</p>
                <p className="mb-1">🩺 {doc.specialty}</p>
                <p className="mb-0">👨‍⚕️ {doc.role}</p>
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
      {selectedDoctor && (
        <div
          className="modal fade show"
          style={{ display: "block", background: "rgba(0,0,0,0.5)" }}
        >
          <div className="modal-dialog modal-lg modal-dialog-centered">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title fw-bold">{selectedDoctor.name}</h5>
                <button
                  type="button"
                  className="btn-close"
                  onClick={() => setSelectedDoctor(null)}
                ></button>
              </div>
              <div className="modal-body d-flex">
                <img
                  src={selectedDoctor.image}
                  alt={selectedDoctor.name}
                  className="me-3"
                  style={{
                    width: "150px",
                    height: "180px",
                    objectFit: "cover",
                  }}
                />
                <div>
                  <p>
                    <strong>Chức danh:</strong> {selectedDoctor.position}
                  </p>
                  <p>
                    <strong>Chuyên khoa:</strong> {selectedDoctor.specialty}
                  </p>
                  <p>
                    <strong>Chức vụ:</strong> {selectedDoctor.role}
                  </p>
                  <p>
                    <strong>Giới thiệu:</strong> {selectedDoctor.detail}
                  </p>
                </div>
              </div>
              <div className="modal-footer">
                <button
                  className="btn btn-secondary"
                  onClick={() => setSelectedDoctor(null)}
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

export default Doctors;
