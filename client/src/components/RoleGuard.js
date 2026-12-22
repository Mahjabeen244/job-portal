"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

// shows the page only if the logged-in user has one of the allowed roles
export default function RoleGuard({ roles, children }) {
  const router = useRouter();
  const [allowed, setAllowed] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("user");

    if (!saved) {
      router.replace("/login");        // not logged in
      return;
    }

    const user = JSON.parse(saved);
    if (!roles.includes(user.role)) {
      router.replace("/");             // wrong role
      return;
    }

    // eslint-disable-next-line react-hooks/set-state-in-effect
    setAllowed(true);
  }, [router, roles]);

  if (!allowed) return null;
  return children;
}
