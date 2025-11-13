import { Link, useParams } from "react-router-dom";

type CaseRouteParams = {
  caseNumber: string;
  caseId: string;
};

export const DiscardMaterialPage: React.FC = () => {
  const { caseNumber, caseId } = useParams<CaseRouteParams>();

  const backUrl = `/${caseNumber}/${caseId}/materials`;

  return (
    <div>
      {/* Back link explicitly to /materials for this case */}
      <p>
        <Link to={backUrl}>← Back to materials</Link>
      </p>

      <h3>Discard Material Page</h3>
      <p>
        Discarding material for case <strong>{caseNumber}</strong> (ID: <strong>{caseId}</strong>).
      </p>
    </div>
  );
};
