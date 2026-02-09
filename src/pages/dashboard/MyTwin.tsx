import { useAuth } from "@/contexts/AuthContext";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const DashboardHome = () => {
  const { user } = useAuth();

  return (
    <div className="max-w-2xl space-y-8">
      <div className="space-y-4">
        <h1 className="text-3xl font-bold">
          Welcome back.
        </h1>
        <p className="text-lg text-slate-500 leading-relaxed">
          Make your education and experience count on your CV.
        </p>
      </div>

      <div className="flex gap-4">
        <Link to="/train-your-twin-app/projects">
          <Button className="bg-logo-teal hover:bg-logo-teal/90 px-8 py-6 text-base font-semibold">
            Manage Projects
          </Button>
        </Link>
        <Link to="/train-your-twin-app/portfolio">
          <Button variant="outline" className="px-8 py-6 text-base font-semibold">
            View Portfolio
          </Button>
        </Link>
      </div>
    </div>
  );
};

export default DashboardHome;
