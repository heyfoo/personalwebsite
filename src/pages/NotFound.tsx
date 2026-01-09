import { Link, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { Layout } from "@/components/layout/Layout";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <Layout showFooter={false}>
      <div className="flex flex-col items-center justify-center min-h-[60vh] px-6">
        <p className="font-mono text-xs text-primary tracking-wider uppercase mb-4">
          404
        </p>
        <h1 className="font-display text-2xl md:text-3xl text-foreground mb-4 text-center">
          Page not found
        </h1>
        <p className="text-muted-foreground text-center mb-8">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <Link
          to="/"
          className="font-mono text-sm text-foreground hover:text-primary transition-colors"
        >
          ← Return home
        </Link>
      </div>
    </Layout>
  );
};

export default NotFound;
