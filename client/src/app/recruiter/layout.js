import RoleGuard from "../../components/RoleGuard";

export default function RecruiterLayout({ children }) {
  return <RoleGuard roles={["recruiter"]}>{children}</RoleGuard>;
}
