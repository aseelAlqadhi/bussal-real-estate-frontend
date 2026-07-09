// import { StrictMode } from 'react';
// import { createRoot } from 'react-dom/client';
// import './lib/i18n';
// import './index.css';
// import App from './App.tsx';
// import ReactDOM from "react-dom/client";
// import { BrowserRouter } from "react-router-dom";



// ReactDOM.createRoot(document.getElementById("root")!).render(
//   <BrowserRouter>
//     <App />
//   </BrowserRouter>
// );

// document.documentElement.dir = 'rtl';
// document.documentElement.lang = 'ar';

// createRoot(document.getElementById('root')!).render(
//   <StrictMode>
//     <App />
//   </StrictMode>,
// );


import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";

import "./index.css";
import "./lib/i18n";
import App from "./App";

document.documentElement.dir = "rtl";
document.documentElement.lang = "ar";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
);
