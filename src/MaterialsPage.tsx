import { Link, useParams } from "react-router-dom";

type CaseRouteParams = {
  caseNumber: string;
  caseId: string;
};

export const MaterialsPage: React.FC = () => {
  const { caseNumber, caseId } = useParams<CaseRouteParams>();
  const base = `/${caseNumber}/${caseId}`;

  return (
    <div>
      <h3>Materials Page</h3>
      <p>
        Viewing materials for case <strong>{caseNumber}</strong> (ID: <strong>{caseId}</strong>).
      </p>

      <p>
        <Link to={`${base}/discard-material`}>Go to discard-material</Link>
      </p>
    </div>
  );
};
