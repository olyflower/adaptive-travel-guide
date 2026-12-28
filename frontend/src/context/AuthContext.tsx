import { useEffect, useState, ReactNode } from "react";
import { AuthContext, User } from "../hooks/useAuth";
import {
	loginRequest,
	logoutRequest,
	checkAuthStatusRequest,
	googleLoginRequest,
} from "../services/AuthService";
import { clearRecommendationCache } from "../services/RecommendationService";

/**
 * Provides authentication state and actions to children components
 */
export const AuthProvider = ({ children }: { children: ReactNode }) => {
	const [isAuthenticated, setIsAuthenticated] = useState(false);
	const [user, setUser] = useState<User | null>(null);
	const [isLoading, setIsLoading] = useState(true);

	/**
	 * Checks current user authentication status from backend
	 */
	const checkAuthStatus = async () => {
		try {
			const data = await checkAuthStatusRequest();
			setIsAuthenticated(data.isAuthenticated);
			setUser(data.user);
		} catch {
			setIsAuthenticated(false);
			setUser(null);
		}
	};

	useEffect(() => {
		checkAuthStatus().finally(() => setIsLoading(false));
	}, []);

	/**
	 * Logs in user either via email/password or Google OAuth
	 */
	const handleLogin = async (emailOrToken: string, password?: string) => {
		if (password) {
			await loginRequest(emailOrToken, password);
		} else {
			await googleLoginRequest(emailOrToken);
		}
		// Recommendations saved in the browser may belong to another user
		clearRecommendationCache();
		await checkAuthStatus();
	};

	/**
	 * Logs out current user and resets state
	 */
	const handleLogout = async () => {
		clearRecommendationCache();
		await logoutRequest();
		setIsAuthenticated(false);
		setUser(null);
	};

	return (
		<AuthContext.Provider
			value={{
				isAuthenticated,
				isLoading,
				user,
				login: handleLogin,
				logout: handleLogout,
				checkAuthStatus,
			}}
		>
			{children}
		</AuthContext.Provider>
	);
};
