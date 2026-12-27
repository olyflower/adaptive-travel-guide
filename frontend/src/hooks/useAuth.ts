import { createContext, useContext } from "react";

/**
 * User profile data returned from backend
 */
interface UserProfile {
	nickname?: string;
	preferences_text?: string;
	profile_complete: boolean;
}

/**
 * User data returned from backend
 */
export interface User {
	id: number;
	email: string;
	username: string;
	profile: UserProfile | null;
}

/**
 * Authentication context type containing state and actions
 */
interface AuthContextType {
	isAuthenticated: boolean;
	/** true until the first login check is finished */
	isLoading: boolean;
	user: User | null;
	login: (email: string, password?: string) => Promise<void>;
	logout: () => Promise<void>;
	checkAuthStatus: () => Promise<void>;
}

/**
 * React context for authentication state
 */
export const AuthContext = createContext<AuthContextType | undefined>(
	undefined,
);

/**
 * Hook to access authentication context
 */
export const useAuth = () => {
	const context = useContext(AuthContext);
	if (!context) {
		throw new Error("useAuth must be used inside AuthProvider");
	}
	return context;
};
