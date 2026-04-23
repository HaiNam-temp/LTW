import React, { useEffect, useState } from "react";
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

import Home from "./pages/Home.jsx";
import About from "./pages/About.jsx";
import Stats from "./pages/Stats.jsx";
import Login from "./pages/Login.jsx";
import Posts from "./pages/post/Posts.jsx";
import PostLists from "./pages/post/PostLists.jsx";
import NoMatch from "./pages/Nomatch.jsx";
import Post from "./pages/post/PostDetail.jsx";
import ProtectedRouter from "./component/ProtectedRouter.jsx";
import NewPost from "./pages/post/NewPost.jsx";
import Users from "./pages/post/Users.jsx";
export function AppLayout() {
  const [user, setUser] = useState(() => {
    const token = localStorage.getItem("token");
    return token ? { token } : null;
  });
  const navigate = useNavigate();
  const logout = () => {
    setUser(null);
    localStorage.removeItem("token");
    navigate("/");
  };
  return (
    <>
      <nav style={{ margin: 10 }}>
        <Link to="/" style={{ padding: 5 }}>
          Home
        </Link>
        <Link to="/posts" style={{ padding: 5 }}>
          Posts
        </Link>
         <Link to="/users" style={{ padding: 5 }}>
          Users
        </Link>
        {user && (
          <Link to="/newpost" style={{ padding: 5 }}>
            {" "}
            Newpost{" "}
          </Link>
        )}
        <Link to="/about" style={{ padding: 5 }}>
          About
        </Link>
        {user && (
          <Link to="/stats" style={{ padding: 5 }}>
            Stats
          </Link>
        )}
        {!user && (
          <Link to="/login" style={{ padding: 5 }}>
            {" "}
            Login{" "}
          </Link>
        )}
        {user && <button onClick={logout}> Logout </button>}
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/users" element={<Users />} />
        <Route
          path="/posts"
          element={
            <ProtectedRouter user={user}>
              <Posts />
            </ProtectedRouter>
          }
        >
          <Route index element={<PostLists />} />
          <Route path=":slug" element={<Post />} />
        </Route>

        <Route path="/about" element={<About />}></Route>

        <Route path="*" element={<NoMatch />} />
        
        <Route
          path="/newpost"
          element={
            <ProtectedRouter user={user}>
              <NewPost />{" "}
            </ProtectedRouter>
          }
        />

        <Route path="/login" element={<Login onLog={setUser} />} />
        
        <Route
          path="/stats"
          element={
            <ProtectedRouter user={user}>
              <Stats user={user} />
            </ProtectedRouter>
          }
        />
        
      </Routes>
    </>
  );
}
export default function App() {
  return (
    <Router>
      <AppLayout />
    </Router>
  );
}
