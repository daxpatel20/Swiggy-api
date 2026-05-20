// AuthGuard.jsx  (was: ProtectedRoute.jsx)
import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";

export default function AuthGuard({ children }) {
  // _persist.rehydrated becomes true once redux-persist finishes loading from localStorage
  const rehydrated = useSelector((state) => state?._persist?.rehydrated);
  const { partner } = useSelector((state) => state.userAuth);

  // Wait silently until rehydration is complete — prevents false redirect on refresh
  if (!rehydrated) return null;

  if (!partner) return <Navigate to="/" replace />;
  return children;
}
