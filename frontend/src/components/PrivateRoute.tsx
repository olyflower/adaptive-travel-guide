import { Navigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import { ReactNode } from "react";
import Loader from "./Loader";

/**
 * Protects routes that require user authentication.
 */

type PrivateRouteProps = {
	children: ReactNode;
};

function PrivateRoute({ children }: PrivateRouteProps) {
	const { user, isLoading } = useAuth();

	// Wait for the login check, otherwise a page refresh would open the login page
	if (isLoading) {
		return <Loader />;
	}

	if (!user) {
		return <Navigate to="/login" replace />;
	}

	return children;
}

export default PrivateRoute;