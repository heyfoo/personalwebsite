import { Link, useLocation } from "react-router-dom";

const navItems = [
  { path: "/", label: "Index" },
  { path: "/work", label: "Work" },
  { path: "/philosophy", label: "Philosophy" },
  { path: "/writing", label: "Writing" },
];

export function Navigation() {
  const location = useLocation();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-5 md:px-8">
      <div className="mx-auto max-w-4xl flex items-center justify-between">
        <Link 
          to="/" 
          className="font-display text-lg font-medium text-foreground hover:text-primary transition-colors"
        >
          ✦
        </Link>
        
        <ul className="flex items-center gap-1">
          {navItems.map((item) => (
            <li key={item.path}>
              <Link
                to={item.path}
                className={`
                  px-3 py-1.5 font-mono text-sm transition-colors rounded
                  ${location.pathname === item.path 
                    ? "text-primary" 
                    : "text-muted-foreground hover:text-foreground"
                  }
                `}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
