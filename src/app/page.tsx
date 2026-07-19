import { AuthProvider } from "@/components/AuthProvider";
import Dashboard from "@/components/Dashboard";

export default function Home() {
  return (
    <AuthProvider>
      <Dashboard />
    </AuthProvider>
  );
}
