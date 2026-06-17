import React from 'react';
import { Link } from 'react-router-dom';
import { Home } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-secondary p-6">
      <div className="text-center max-w-md">
        <h1 className="font-serif text-9xl font-bold text-primary mb-4">404</h1>
        <h2 className="text-3xl font-bold mb-6">Table Not Found</h2>
        <p className="text-muted-foreground mb-10">
          It seems the page you're looking for has been cleared from the table. Let's get you back to the main course.
        </p>
        <Link 
          to="/" 
          className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-8 py-4 rounded-full font-bold hover:scale-105 transition-all shadow-lg"
        >
          <Home size={20} /> Back to Home
        </Link>
      </div>
    </div>
  );
}