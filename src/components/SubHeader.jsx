export function SubHeader({ publication, category }) {
  if (!publication || !category) return null;

  return (
    <div className="subheader">
      <h2 className="subheader-title">
        {category} work at {publication}
      </h2>
    </div>
  );
}
