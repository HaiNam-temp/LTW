import { Outlet } from "react-router-dom";
export default function About() {
  return (
    <div style={{ padding: 20 }}>
      <h2>About View</h2>
      <p>This is the about page.</p>
      <Outlet />
    </div>
  );
}
