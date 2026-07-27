import React from 'react';
import { Link } from 'react-router-dom';
import { Container } from '../components/ui/Container';
import { Button } from '../components/ui/Button';

export const NotFoundPage = () => {
  return (
    <div className="py-32 text-center">
      <Container>
        <h1 className="font-heading text-6xl font-extrabold text-amber-500 mb-4">404</h1>
        <h2 className="text-xl font-bold text-neutral-200 mb-2">Page Not Found</h2>
        <p className="text-neutral-400 text-sm mb-8">The architectural page you are searching for does not exist.</p>
        <Link to="/">
          <Button variant="primary">Return Home</Button>
        </Link>
      </Container>
    </div>
  );
};
