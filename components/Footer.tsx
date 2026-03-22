import { Coffee } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto max-w-7xl px-6 py-12">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Coffee className="h-5 w-5 text-accent" />
              <span className="text-lg font-bold">Cafe Delight</span>
            </div>
            <p className="text-sm text-muted leading-relaxed">
              Serving the finest coffee and fresh meals since 2024. Every cup tells a story, every plate is a masterpiece.
            </p>
          </div>
          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider">Hours</h4>
            <div className="space-y-2 text-sm text-muted">
              <p>Monday - Friday: 7AM - 9PM</p>
              <p>Saturday: 8AM - 10PM</p>
              <p>Sunday: 8AM - 8PM</p>
            </div>
          </div>
          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider">Contact</h4>
            <div className="space-y-2 text-sm text-muted">
              <p>123 Coffee Street</p>
              <p>hello@cafedelight.com</p>
              <p>+1 (555) 123-4567</p>
            </div>
          </div>
        </div>
        <div className="mt-10 border-t border-border pt-6 text-center text-xs text-muted">
          &copy; {new Date().getFullYear()} Cafe Delight. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
