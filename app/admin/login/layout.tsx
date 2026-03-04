// This layout overrides the admin layout for the login page
// so it gets a clean full-screen layout without the sidebar.
export default function AdminLoginLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
