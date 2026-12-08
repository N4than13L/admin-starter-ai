import { useNavigate } from "react-router";
import { routes } from "@/lib/routes";

/**
 * Demo sign out. There is no session to clear yet, so it only returns to the
 * sign-in page with a notice. Replace the body with your provider's sign-out
 * call when you connect an authentication API.
 */
export function useSignOut() {
  const navigate = useNavigate();

  return () => {
    navigate(routes.auth.login, { state: { signedOut: true } });
  };
}
