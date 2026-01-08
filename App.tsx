import { Routes, Route } from "react-router-dom";
import UserForm from "./pages/UserForm";
import UserView from "./pages/UserView";

function App() {
  return (
    <Routes>
      <Route path="/" element={<UserForm />} />
      <Route path="/view" element={<UserView />} />
    </Routes>
  );
}

export default App;
