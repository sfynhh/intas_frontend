import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import Swal from "sweetalert2";
import { BrowserRouter } from "react-router-dom";

import App from "./App.jsx";
import "./assets/css/main.css";
import "./assets/plugins/select2/select2.min.css";
import "./assets/plugins/morris/morris.css";
import "./assets/plugins/jvectormap/jquery-jvectormap-2.0.2.css";
import "./assets/plugins/datatables/dataTables.bootstrap4.min.css";
import "./assets/plugins/datatables/buttons.bootstrap4.min.css";
import "./assets/plugins/datatables/responsive.bootstrap4.min.css";
import "./assets/css/bootstrap.min.css";
import "./assets/css/icons.css";
// import './index.css'
import "./assets/css/metismenu.min.css";
import "./assets/css/style.css";
import "./assets/extension/filepond/filepond.css";
import "./assets/extension/filepond-plugin-image-preview/filepond-plugin-image-preview.css";
//import app js


createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
);
