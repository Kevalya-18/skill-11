import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import LocalUserList from "./LocalUserList";
import UserList from "./UserList";
import FakePostList from "./FakePostList";

function Dashboard() {
  return (
    <Router>
      <div>
        <h1>News Portal Dashboard</h1>

        <nav>
          <Link to="/local">Local Users</Link> | 
          <Link to="/users">Users API</Link> | 
          <Link to="/posts">Fake API Posts</Link>
        </nav>

        <Routes>
          <Route path="/local" element={<LocalUserList />} />
          <Route path="/users" element={<UserList />} />
          <Route path="/posts" element={<FakePostList />} />
        </Routes>
      </div>
    </Router>
  );
}

export default Dashboard;