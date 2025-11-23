import { Link } from "wouter";
import logoUrl from "@assets/company logo_1763751578819.jpg";

export function Footer() {
  return (
    <footer className="border-t bg-muted/30">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          <div className="md:col-span-1">
            <img src={logoUrl} alt="Dr Abdul PHS" className="h-12 w-auto mb-4" />
            <p className="text-sm text-muted-foreground">
              Khewra's Pure Gift to the World
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Company</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/about" className="text-muted-foreground hover:text-foreground">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/team" className="text-muted-foreground hover:text-foreground">
                  Our Team
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-muted-foreground hover:text-foreground">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Products</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/products" className="text-muted-foreground hover:text-foreground">
                  All Products
                </Link>
              </li>
              <li>
                <Link href="/halotherapy" className="text-muted-foreground hover:text-foreground">
                  Halotherapy
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Contact Info</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>info@drabdulphs.com</li>
              <li>San Francisco, CA, USA</li>
              <li>USA: +1 925 448 7591</li>
              <li>Pakistan: +92 334 2228150</li>
            </ul>
          </div>
        </div>

        <div className="border-t mt-8 pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Dr Abdul PHS LLC. All rights reserved.</p>
          <p className="mt-2">Minerals for Wellness, Legacy for Generations</p>
        </div>
      </div>
    </footer>
  );
}
