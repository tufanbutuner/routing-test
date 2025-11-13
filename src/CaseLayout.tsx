import { Link, Outlet, useParams } from "react-router-dom";

type CaseRouteParams = {
  caseNumber: string;
  caseId: string;
};

export const CaseLayout: React.FC = () => {
  const { caseNumber, caseId } = useParams<CaseRouteParams>();

  if (!caseNumber || !caseId) {
    return <div>Invalid case URL</div>;
  }

  const base = `/${caseNumber}/${caseId}`;

  return (
    <div>
      <header style={{ marginBottom: 16 }}>
        <h2>Case {caseNumber}</h2>
        <div>ID: {caseId}</div>

        {/* Simple nav between pages for this case */}
        <nav style={{ marginTop: 8 }}>
          <Link to={`${base}/materials`}>Materials</Link> | <Link to={`${base}/discard-material`}>Discard Material</Link> | <Link to={`${base}/check-your-selection`}>Check Selection</Link> | <Link to="/">Home</Link>
        </nav>
      </header>

      {/* Child page */}
      <Outlet />
    </div>
  );
};
