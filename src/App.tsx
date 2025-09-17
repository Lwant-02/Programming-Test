import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { RecipePage } from "./page/RecipePage";
import { MemberRegistrationPage } from "./page/MemberRegistrationPage";

export const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<RecipePage />} />
        <Route
          path="/member-registration"
          element={<MemberRegistrationPage />}
        />
      </Routes>
    </Router>
  );
};
