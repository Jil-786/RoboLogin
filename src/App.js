import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import AuthContainer from "../../loginform/src/components/AuthContainer";

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<AuthContainer />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
