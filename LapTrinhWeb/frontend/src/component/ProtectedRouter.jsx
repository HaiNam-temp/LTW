import {
  BrowserRouter as Router,
  Routes,
  Route,
  Link,
  Outlet,
  useParams,
  useNavigate,
  Navigate,
  Form,
} from "react-router-dom";

export default function ProtectedRouter({ user, children }) {
  if (!user) {
    return <Navigate to="/login" replace />;
  }
  return children;
}
