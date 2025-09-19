import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import Home from "./pages/Home/Home";
import News from "./pages/News/News";
import About from "./pages/About/About";
import Layout from "./layouts";
import Login from "./pages/Login/LoginRegister";
// import Register from "./Pages/Register/Register";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
          {/* Trang mặc định */}
          <Route index element={<Home />} />
          {/* Hoặc có thể dùng: <Route path="/" element={<Home />} /> */}
        </Route>
        <Route>
          <Route path="/login" element={<Login />} />
          {/* <Route path="/register" element={<Register />} /> */}
        </Route>
        <Route path="/news" element={<Layout />}>
          {/* Trang mặc định */}
          <Route index element={<News />} />
          {/* Hoặc có thể dùng: <Route path="/" element={<Home />} /> */}
        </Route>
        <Route path="/about" element={<Layout />}>
          {/* Trang mặc định */}
          <Route index element={<About />} />
          {/* Hoặc có thể dùng: <Route path="/" element={<Home />} /> */}
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
