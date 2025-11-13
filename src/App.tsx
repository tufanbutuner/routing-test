import { Link, Route, Routes } from "react-router-dom";
import { CaseLayout } from "./CaseLayout";
import { CheckSelectionPage } from "./CheckSelectionPage";
import { DiscardMaterialPage } from "./DiscardMaterialPage";
import { MaterialsPage } from "./MaterialsPage";

export default function App() {
  return (
    <div style={{ padding: 16 }}>
      <Routes>
        <Route
          path="/"
          element={
            <div>
              <h1>Case App</h1>
              <p>Quick test for dynamic routing.</p>

              <p>Try one of these cases:</p>
              <ul>
                <li>
                  <Link to="/ABC123/111/materials">Go to case ABC123 / 111 - Materials</Link>
                </li>
                <li>
                  <Link to="/XYZ999/222/materials">Go to case XYZ999 / 222 - Materials</Link>
                </li>
              </ul>
            </div>
          }
        />

        <Route path=":caseNumber/:caseId" element={<CaseLayout />}>
          <Route path="materials" element={<MaterialsPage />} />
          <Route path="discard-material" element={<DiscardMaterialPage />} />
          <Route path="check-your-selection" element={<CheckSelectionPage />} />
        </Route>
      </Routes>
    </div>
  );
}
