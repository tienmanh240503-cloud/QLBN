import express from 'express';
import dotenv from 'dotenv';
import { SERVER_CONFIG } from './src/configs/server.config.js';
// Import routes
import nguoiDungRouter from './src/routers/nguoiDung.router.js';
// import benhNhanRouter from './src/routers/benhNhan.router.js';
// import bacSiRouter from './src/routers/bacSi.router.js';
// import chuyenGiaDinhDuongRouter from './src/routers/chuyenGiaDinhDuong.router.js';
// import nhanVienQuayRouter from './src/routers/nhanVienQuay.router.js';
// import nhanVienPhanCongRouter from './src/routers/nhanVienPhanCong.router.js';
// import quanTriVienRouter from './src/routers/quanTriVien.router.js';
import cors from 'cors';
dotenv.config();
const app = express();

app.use(express.json());
app.use(cors());

// Routes
app.use('/nguoi-dung', nguoiDungRouter);
// app.use('/benh-nhan', benhNhanRouter);
// app.use('/bac-si', bacSiRouter);
// app.use('/chuyen-gia-dinh-duong', chuyenGiaDinhDuongRouter);
// app.use('/nhan-vien-quay', nhanVienQuayRouter);
// app.use('/nhan-vien-phan-cong', nhanVienPhanCongRouter);
// app.use('/quan-tri-vien', quanTriVienRouter);

async function main() {
    try {

        app.listen(SERVER_CONFIG.PORT, () => {
            console.log(`Server start thành công ${SERVER_CONFIG.PORT}`)
        })
    } catch (error) {
        console.log("error connect to database with error: " + error.message)
    }
}
main()