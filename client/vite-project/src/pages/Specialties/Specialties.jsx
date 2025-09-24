import React, { useState } from "react";
import "./Specialties.css";

// Danh sách chuyên khoa 
const specialtiesList = [
  {
    id: 1,
    name: "KHOA NGOẠI NHI",
    icon: "https://tamanhhospital.vn/wp-content/uploads/2025/05/icon-khoa-ngoai-nhi-tam-anh.png",
    intro: "Được thành lập với sứ mệnh trở thành địa chỉ khám, điều trị và phẫu thuật chuyên sâu cho trẻ em. Với đội ngũ y bác sĩ giàu kinh nghiệm cùng hệ thống trang thiết bị hiện đại, khoa Ngoại Nhi áp dụng các phương pháp điều trị tiên tiến, an toàn và thân thiện với trẻ nhỏ, được nhiều gia đình an tâm tin tưởng.",
    facility: "Trang thiết bị hiện đại, phòng mổ chuyên biệt cho trẻ.",
    time: "Thứ 2 - Thứ 7 (7h00 - 17h00)",
  },
  {
    id: 2,
    name: "KHOA TIM MẠCH",
    icon: "https://tamanhhospital.vn/wp-content/uploads/2020/12/khoa-noitimmach.png",
    intro: "Chuyên cung cấp các dịch vụ chẩn đoán, điều trị và phòng ngừa các bệnh lý tim mạch. Khoa quy tụ đội ngũ chuyên gia đầu ngành, kết hợp với công nghệ chẩn đoán hình ảnh và can thiệp tim mạch tiên tiến, đảm bảo hiệu quả điều trị tối ưu cho bệnh nhân.",
    facility: "Máy siêu âm tim Doppler, máy đo điện tim, phòng can thiệp tim mạch hiện đại.",
    time: "Thứ 2 - Chủ Nhật (7h00 - 17h00)",
  },
  {
    id: 3,
    name: "KHOA THẦN KINH",
    icon: "https://tamanhhospital.vn/wp-content/uploads/2020/12/khoa-noithankinh.png",
    intro: "Tập trung vào chẩn đoán và điều trị các bệnh lý thần kinh như đột quỵ, động kinh, Parkinson. Khoa sở hữu đội ngũ bác sĩ giàu kinh nghiệm và hệ thống máy móc hiện đại, hỗ trợ điều trị cả nội khoa và ngoại khoa thần kinh.",
    facility: "Máy chụp MRI 3 Tesla, máy đo điện não đồ, phòng phẫu thuật thần kinh chuyên biệt.",
    time: "Thứ 2 - Thứ 7 (7h30 - 16h30)",
  },
  {
    id: 4,
    name: "KHOA NỘI TIẾT",
    icon: "https://tamanhhospital.vn/wp-content/uploads/2020/12/khoa-noitiet.png",
    intro: "Chuyên điều trị các rối loạn nội tiết và chuyển hóa như tiểu đường, bệnh tuyến giáp, rối loạn lipid máu. Khoa cung cấp dịch vụ tư vấn dinh dưỡng và điều trị cá nhân hóa với công nghệ tiên tiến.",
    facility: "Máy đo đường huyết liên tục, hệ thống xét nghiệm nội tiết hiện đại.",
    time: "Thứ 2 - Thứ 6 (8h00 - 16h30)",
  },
  {
    id: 5,
    name: "KHOA HÔ HẤP",
    icon: "https://tamanhhospital.vn/wp-content/uploads/2020/12/khoa-noihohap.png",
    intro: "Chuyên khám và điều trị các bệnh lý về phổi và đường hô hấp như hen suyễn, COPD, viêm phổi. Khoa sử dụng các công nghệ chẩn đoán tiên tiến và liệu pháp điều trị hiện đại, giúp bệnh nhân nhanh chóng hồi phục.",
    facility: "Máy đo chức năng hô hấp, nội soi phế quản, hệ thống oxy cao áp.",
    time: "Thứ 2 - Chủ Nhật (7h00 - 17h00)",
  },
  {
    id: 6,
    name: "KHOA DA LIỄU",
    icon: "https://tamanhhospital.vn/wp-content/uploads/2023/04/khoa-da-lieu.png",
    intro: "Cung cấp dịch vụ khám, điều trị và thẩm mỹ da liễu, từ các bệnh lý da thông thường đến các vấn đề phức tạp như vảy nến, chàm. Khoa áp dụng công nghệ laser và liệu pháp ánh sáng hiện đại.",
    facility: "Máy laser thẩm mỹ, hệ thống ánh sáng sinh học, phòng tiểu phẫu da liễu.",
    time: "Thứ 2 - Thứ 7 (8h00 - 17h00)",
  },
  {
    id: 7,
    name: "KHOA MẮT",
    icon: "https://tamanhhospital.vn/wp-content/uploads/2024/02/trung-tam-mat-cong-nghe-cao.png",
    intro: "Chuyên cung cấp dịch vụ khám, điều trị và phẫu thuật các bệnh lý về mắt như đục thủy tinh thể, cận thị, viễn thị. Khoa sở hữu công nghệ phẫu thuật tiên tiến và đội ngũ chuyên gia nhãn khoa hàng đầu.",
    facility: "Máy phẫu thuật Lasik, máy đo thị lực tự động, phòng mổ nhãn khoa vô trùng.",
    time: "Thứ 2 - Thứ 7 (7h30 - 16h30)",
  },
  {
    id: 8,
    name: "KHOA SẢN",
    icon: "https://tamanhhospital.vn/wp-content/uploads/2020/12/khoa-ivf.png",
    intro: "Cung cấp dịch vụ chăm sóc sức khỏe sinh sản, hỗ trợ sinh sản và điều trị vô sinh. Khoa áp dụng các kỹ thuật tiên tiến như thụ tinh trong ống nghiệm (IVF), mang lại hy vọng cho nhiều cặp vợ chồng.",
    facility: "Phòng lab IVF hiện đại, hệ thống siêu âm 4D, phòng sinh tiêu chuẩn quốc tế.",
    time: "Thứ 2 - Chủ Nhật (7h00 - 17h00)",
  },
  {
    id: 9,
    name: "KHOA NGOẠI TỔNG QUÁT",
    icon: "https://tamanhhospital.vn/wp-content/uploads/2023/04/icon-ngoaitonghop.png",
    intro: "Chuyên thực hiện các ca phẫu thuật tổng quát như cắt ruột thừa, thoát vị, và các bệnh lý ngoại khoa khác. Khoa sử dụng kỹ thuật phẫu thuật nội soi tiên tiến, đảm bảo an toàn và hồi phục nhanh.",
    facility: "Phòng mổ nội soi hiện đại, máy siêu âm Doppler, hệ thống gây mê tiên tiến.",
    time: "Thứ 2 - Thứ 7 (7h00 - 16h30)",
  },
  {
    id: 10,
    name: "KHOA RĂNG HÀM MẶT",
    icon: "https://tamanhhospital.vn/wp-content/uploads/2023/12/khoa-rang-ham-mat.png",
    intro: "Chuyên cung cấp dịch vụ khám, điều trị và thẩm mỹ răng hàm mặt, từ chỉnh nha đến cấy ghép implant. Khoa sở hữu đội ngũ bác sĩ nha khoa giàu kinh nghiệm và công nghệ nha khoa tiên tiến.",
    facility: "Máy chụp X-quang toàn hàm, ghế nha khoa hiện đại, hệ thống cấy ghép implant.",
    time: "Thứ 2 - Thứ 7 (8h00 - 17h00)",
  },
  {
    id: 11,
    name: "KHOA TAI MŨI HỌNG",
    icon: "https://tamanhhospital.vn/wp-content/uploads/2021/03/khoa-tai-mui-hong.png",
    intro: "Chuyên chẩn đoán và điều trị các bệnh lý tai mũi họng như viêm xoang, viêm amidan, ù tai. Khoa sử dụng kỹ thuật nội soi và phẫu thuật vi phẫu, đảm bảo hiệu quả điều trị cao.",
    facility: "Máy nội soi tai mũi họng, hệ thống phẫu thuật vi phẫu, phòng khám chuyên biệt.",
    time: "Thứ 2 - Thứ 6 (7h30 - 16h30)",
  },
  {
    id: 12,
    name: "KHOA DINH DƯỠNG",
    icon: "https://tamanhhospital.vn/wp-content/uploads/2021/07/icon-chuyen-khoa-dinh-duong.png",
    intro: "Cung cấp dịch vụ tư vấn dinh dưỡng cá nhân hóa, hỗ trợ điều trị các bệnh lý liên quan đến dinh dưỡng như béo phì, suy dinh dưỡng. Khoa giúp bệnh nhân xây dựng chế độ ăn uống khoa học.",
    facility: "Máy phân tích thành phần cơ thể, phần mềm tư vấn dinh dưỡng, phòng tư vấn riêng.",
    time: "Thứ 2 - Thứ 6 (8h00 - 16h30)",
  },
  {
    id: 13,
    name: "KHOA NHI",
    icon: "https://tamanhhospital.vn/wp-content/uploads/2021/03/khoa-nhi.png",
    intro: "Chăm sóc sức khỏe toàn diện cho trẻ em từ sơ sinh đến vị thành niên. Khoa cung cấp dịch vụ khám, điều trị và tiêm chủng với môi trường thân thiện, giúp trẻ và gia đình cảm thấy thoải mái.",
    facility: "Phòng khám nhi khoa hiện đại, khu vui chơi cho trẻ, máy siêu âm chuyên dụng.",
    time: "Thứ 2 - Chủ Nhật (7h00 - 17h00)",
  },
  {
    id: 14,
    name: "KHOA UNG BỨU",
    icon: "https://tamanhhospital.vn/wp-content/uploads/2020/12/icon-ung-buou-chuyen-khoa.png",
    intro: "Chuyên chẩn đoán, điều trị và chăm sóc bệnh nhân ung thư với các phương pháp hiện đại như hóa trị, xạ trị và điều trị đích. Khoa có đội ngũ chuyên gia ung bướu hàng đầu.",
    facility: "Máy xạ trị gia tốc tuyến tính, phòng hóa trị vô trùng, hệ thống chẩn đoán hình ảnh PET/CT.",
    time: "Thứ 2 - Thứ 7 (7h30 - 16h30)",
  },
  {
    id: 15,
    name: "KHOA DƯỢC",
    icon: "https://tamanhhospital.vn/wp-content/uploads/2020/12/khoa-duoc.png",
    intro: "Quản lý và cung ứng thuốc, đảm bảo chất lượng và an toàn trong sử dụng thuốc. Khoa cung cấp dịch vụ tư vấn sử dụng thuốc hợp lý và hỗ trợ các khoa lâm sàng.",
    facility: "Hệ thống quản lý dược phẩm tự động, kho bảo quản thuốc đạt chuẩn GPP.",
    time: "Thứ 2 - Thứ 7 (7h00 - 17h00)",
  },
  {
    id: 16,
    name: "KHOA PHỤC HỒI CHỨC NĂNG",
    icon: "https://tamanhhospital.vn/wp-content/uploads/2023/04/khoa-phuc-hoi-chuc-nang.png",
    intro: "Chuyên cung cấp các liệu pháp phục hồi chức năng cho bệnh nhân sau chấn thương, đột quỵ hoặc phẫu thuật. Khoa sử dụng các phương pháp vật lý trị liệu và công nghệ hỗ trợ hiện đại.",
    facility: "Máy vật lý trị liệu, hồ bơi trị liệu, phòng tập chức năng hiện đại.",
    time: "Thứ 2 - Thứ 7 (8h00 - 16h30)",
  },
  {
    id: 17,
    name: "KHOA CẤP CỨU TỔNG HỢP",
    icon: "https://tamanhhospital.vn/wp-content/uploads/2020/12/khoa-capcuu.png",
    intro: "Cung cấp dịch vụ cấp cứu 24/7 cho các trường hợp nguy kịch. Khoa được trang bị đội ngũ bác sĩ phản ứng nhanh và thiết bị cấp cứu hiện đại, đảm bảo xử lý kịp thời mọi tình huống.",
    facility: "Xe cứu thương hiện đại, máy sốc tim, phòng cấp cứu đa năng.",
    time: "24/7",
  },
  {
    id: 18,
    name: "KHOA KHÁM BỆNH",
    icon: "https://tamanhhospital.vn/wp-content/uploads/2020/12/khoa-kham.png",
    intro: "Cung cấp dịch vụ khám sức khỏe tổng quát và chuyên sâu, giúp phát hiện sớm các vấn đề sức khỏe. Khoa có đội ngũ bác sĩ đa chuyên khoa và quy trình khám nhanh gọn, tiện lợi.",
    facility: "Hệ thống xét nghiệm tự động, máy siêu âm, phòng khám đa năng.",
    time: "Thứ 2 - Chủ Nhật (7h00 - 17h00)",
  },
  {
    id: 19,
    name: "KHOA HỒI SỨC CẤP CỨU",
    icon: "https://tamanhhospital.vn/wp-content/uploads/2022/10/icon-khoa-hoi-suc-cap-cuu-icu.png",
    intro: "Chăm sóc đặc biệt cho bệnh nhân trong tình trạng nguy kịch, cần hỗ trợ sự sống. Khoa được trang bị các thiết bị hồi sức hiện đại và đội ngũ bác sĩ chuyên môn cao.",
    facility: "Máy thở hiện đại, hệ thống theo dõi bệnh nhân liên tục, phòng ICU vô trùng.",
    time: "24/7",
  },
  {
    id: 20,
    name: "KHOA SẢN PHỤ KHOA",
    icon: "https://tamanhhospital.vn/wp-content/uploads/2020/12/khoa-sanphukhoa.png",
    intro: "Chăm sóc sức khỏe phụ nữ toàn diện, từ khám thai, sinh nở đến điều trị các bệnh lý phụ khoa. Khoa cung cấp dịch vụ cá nhân hóa với môi trường thân thiện và an toàn.",
    facility: "Máy siêu âm 4D, phòng sinh tiêu chuẩn quốc tế, hệ thống nội soi phụ khoa.",
    time: "Thứ 2 - Chủ Nhật (7h00 - 17h00)",
  },
  {
    id: 21,
    name: "KHOA NGOẠI VÚ",
    icon: "https://tamanhhospital.vn/wp-content/uploads/2022/12/icon-khoa-ngoai-vu-2023.png",
    intro: "Chuyên chẩn đoán, điều trị và phẫu thuật các bệnh lý liên quan đến vú, bao gồm ung thư vú và các khối u lành tính. Khoa áp dụng kỹ thuật phẫu thuật hiện đại, đảm bảo thẩm mỹ và an toàn.",
    facility: "Máy chụp nhũ ảnh kỹ thuật số, phòng phẫu thuật vú chuyên biệt.",
    time: "Thứ 2 - Thứ 7 (7h30 - 16h30)",
  },
  {
    id: 22,
    name: "KHOA MIỄN DỊCH LÂM SÀNG",
    icon: "https://tamanhhospital.vn/wp-content/uploads/2025/02/logo-mien-dich-lam-sang.png",
    intro: "Chuyên nghiên cứu và điều trị các bệnh lý liên quan đến hệ miễn dịch, bao gồm dị ứng, tự miễn và suy giảm miễn dịch. Khoa cung cấp các xét nghiệm chuyên sâu và liệu pháp điều trị tiên tiến.",
    facility: "Máy xét nghiệm miễn dịch tự động, phòng thí nghiệm chuyên biệt.",
    time: "Thứ 2 - Thứ 6 (8h00 - 16h30)",
  },
  {
    id: 23,
    name: "KHOA TIẾT NIỆU",
    icon: "https://tamanhhospital.vn/wp-content/uploads/2020/12/icon-tiet-nieu-nam-hoc-than-hoc.png",
    intro: "Chuyên điều trị các bệnh lý tiết niệu và nam khoa như sỏi thận, viêm đường tiết niệu, rối loạn cương dương. Khoa sử dụng các kỹ thuật nội soi và phẫu thuật ít xâm lấn.",
    facility: "Máy nội soi tiết niệu, máy tán sỏi ngoài cơ thể, phòng phẫu thuật tiết niệu.",
    time: "Thứ 2 - Thứ 7 (7h30 - 16h30)",
  },
  {
    id: 24,
    name: "KHOA NỘI TỔNG HỢP",
    icon: "https://tamanhhospital.vn/wp-content/uploads/2020/12/khoa-noitonghop.png",
    intro: "Cung cấp dịch vụ khám và điều trị các bệnh lý nội khoa tổng quát như cao huyết áp, bệnh gan, bệnh thận. Khoa có đội ngũ bác sĩ đa chuyên khoa, hỗ trợ chẩn đoán và điều trị toàn diện.",
    facility: "Máy siêu âm Doppler, hệ thống xét nghiệm máu hiện đại, phòng khám nội khoa.",
    time: "Thứ 2 - Chủ Nhật (7h00 - 17h00)",
  },
];

const Specialties = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedSpecialty, setSelectedSpecialty] = useState(null);
  const perPage = 12; // mỗi trang 12 khoa
  const totalPages = Math.ceil(specialtiesList.length / perPage);

  // Lấy data hiển thị cho trang hiện tại
  const indexOfLast = currentPage * perPage;
  const indexOfFirst = indexOfLast - perPage;
  const currentSpecialties = specialtiesList.slice(indexOfFirst, indexOfLast);

  return (
    <div className="specialties-container py-5">
      <div className="container text-center">
        <h2 className="fw-bold mb-4 position-relative d-inline-block">
          Danh sách chuyên khoa
          <span className="underline"></span>
        </h2>

        {/* Grid chuyên khoa */}
        <div className="row g-4 justify-content-center">
          {currentSpecialties.map((s) => (
            <div key={s.id} className="col-6 col-md-3">
              <div
                className="specialty-card text-center p-4 shadow-sm"
                style={{ cursor: "pointer" }}
                onClick={() => setSelectedSpecialty(s)}
              >
                <img src={s.icon} alt={s.name} className="specialty-icon mb-3" />
                <h6 className="fw-bold">{s.name}</h6>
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
      </div>

      {/* Modal hiển thị chi tiết */}
      {selectedSpecialty && (
        <div
          className="modal fade show"
          style={{ display: "block", background: "rgba(0,0,0,0.5)" }}
        >
          <div className="modal-dialog modal-lg modal-dialog-centered">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title fw-bold">{selectedSpecialty.name}</h5>
                <button
                  type="button"
                  className="btn-close"
                  onClick={() => setSelectedSpecialty(null)}
                ></button>
              </div>
              <div className="modal-body text-start">
                <h6 className="fw-bold">Giới thiệu</h6>
                <p>{selectedSpecialty.intro}</p>

                <h6 className="fw-bold mt-3">Cơ sở vật chất</h6>
                <p>{selectedSpecialty.facility}</p>

                <h6 className="fw-bold mt-3">Thời gian hoạt động</h6>
                <p>{selectedSpecialty.time}</p>
              </div>
              <div className="modal-footer">
                <button
                  className="btn btn-secondary"
                  onClick={() => setSelectedSpecialty(null)}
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

export default Specialties;
