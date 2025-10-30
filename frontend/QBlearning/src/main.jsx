import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import "./index.css";
// import { Provider } from "react-redux";
// import store from "./store/store";
import { PaginationProvider } from "./context/PaginationContext";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      {/* <Provider store={store}> */}
      <PaginationProvider>
        <App />
      </PaginationProvider>
      {/* </Provider> */}
    </BrowserRouter>
  </React.StrictMode>
);
