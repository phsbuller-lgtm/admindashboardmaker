import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Menu } from "lucide-react";
import { useState } from "react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { ThemeToggle } from "./theme-toggle";
import logoUrl from "@assets/company logo_1763751578819.jpg";

const navItems = [
  { label: "Home", path: "/" },
  { label: "About", path: "/about" },
  { label: "Team", path: "/team" },
  { label: "Products", path: "/products" },
  { label: "Halotherapy", path: "/halotherapy" },
  { label: "PMDC Partnership", path: "/pmdc-partnership" },
  { label: "Contact", path: "/contact" },
];

export function Navbar() {
  const [location] = useLocation();
  const [open, setOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-16">
          <Link href="/">
            <img src={logoUrl} alt="Dr Abdul PHS" className="h-10 w-auto cursor-pointer" />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-1">
            {navItems.map((item) => (
              <Button
                key={item.path}
                asChild
                variant="ghost"
                className={location === item.path ? "bg-accent" : ""}
                data-testid={`link-${item.label.toLowerCase()}`}
              >
                <Link href={item.path}>{item.label}</Link>
              </Button>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-2">
            <ThemeToggle />
            <Button asChild data-testid="button-admin">
              <Link href="/admin">Admin</Link>
            </Button>
          </div>

          {/* Mobile Navigation */}
          <div className="flex md:hidden items-center gap-2">
            <ThemeToggle />
            <Sheet open={open} onOpenChange={setOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" data-testid="button-menu">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent>
                <SheetHeader>
                  <SheetTitle>Menu</SheetTitle>
                </SheetHeader>
                <div className="flex flex-col gap-4 mt-6">
                  {navItems.map((item) => (
                    <Button
                      key={item.path}
                      asChild
                      variant={location === item.path ? "default" : "ghost"}
                      className="justify-start"
                      onClick={() => setOpen(false)}
                    >
                      <Link href={item.path}>{item.label}</Link>
                    </Button>
                  ))}
                  <Button asChild onClick={() => setOpen(false)}>
                    <Link href="/admin">Admin Dashboard</Link>
                  </Button>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </nav>
  );
}
