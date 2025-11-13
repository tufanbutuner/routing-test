import { useParams } from "react-router-dom";

type CaseRouteParams = {
  caseNumber: string;
  caseId: string;
};

export const CheckSelectionPage: React.FC = () => {
  const { caseNumber, caseId } = useParams<CaseRouteParams>();

  return (
    <div>
      <h3>Check Your Selection Page</h3>
      <p>
        Checking selection for case <strong>{caseNumber}</strong> (ID: <strong>{caseId}</strong>).
      </p>
    </div>
  );
};
