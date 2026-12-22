import RoleGuard from "../../components/RoleGuard";

export default function CandidateLayout({ children }) {
  return <RoleGuard roles={["candidate"]}>{children}</RoleGuard>;
}
