export default function Stats({ user }) {
  if (!user) {
    return <Navigate to="/login" replace />;
  }
  return (
    <div>
      <h2> Stats view </h2>
      <p>Thống kê </p>
    </div>
  );
}
