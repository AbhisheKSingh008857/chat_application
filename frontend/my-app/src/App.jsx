import Signup from './components/Signup';
import './App.css';
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import HomePage from './components/HomePage';
import Login from './components/Login';
import { useEffect, useRef } from 'react'; // ✅ useRef added
import { useSelector, useDispatch } from "react-redux";
import { io } from "socket.io-client";
// import { setSocket } from './redux/socketSlice'; ❌ REMOVE this
import { setOnlineUsers } from './redux/userSlice';
import { BASE_URL } from "./utils/constants";

const router = createBrowserRouter([
  { path: "/", element: <HomePage /> },
  { path: "/signup", element: <Signup /> },
  { path: "/login", element: <Login /> },
]);

function App() {
  const { authUser } = useSelector(store => store.user);
  const dispatch = useDispatch();
  const socket = useRef(null); // ✅ REPLACE Redux socket with ref

  useEffect(() => {
    if (authUser) {
      socket.current = io(`${BASE_URL}`, {
        query: {
          userId: authUser._id
        }
      });

      socket.current.emit("addUser", authUser._id);

      socket.current.on("getOnlineUsers", (onlineUsers) => {
        dispatch(setOnlineUsers(onlineUsers));
      });

      return () => {
        socket.current.close();
      };
    } else {
      if (socket.current) {
        socket.current.close();
        socket.current = null;
      }
    }
  }, [authUser]);

  return (
    <div className="p-4 h-screen flex items-center justify-center">
      <RouterProvider router={router} />
    </div>
  );
}

export default App;



