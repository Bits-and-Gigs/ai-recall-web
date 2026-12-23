/** The title and intro at the top of every page except the home page. */
export default function PageHead({ title, children }: { title: string; children?: React.ReactNode }) {
  return (
    <div className="page-head">
      <h1>{title}</h1>
      {children && <p className="lead">{children}</p>}
    </div>
  );
}
