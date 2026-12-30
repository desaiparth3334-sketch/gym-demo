import React from 'react';
import { ArrowLeft } from 'lucide-react';
import PageTransition from '../components/layout/PageTransition';
import SEOHead from '../components/ui/SEOHead';
import Button from '../components/ui/Button';

export default function NotFoundPage() {
  return (
    <PageTransition>
      <SEOHead title="Page Not Found" />
      <section className="flex min-h-[75vh] items-center justify-center bg-obsidian px-6 pt-28 text-center">
        <div className="max-w-lg">
          <span className="font-display text-8xl font-bold text-accent sm:text-9xl">404</span>
          <h1 className="display-md mt-4">Page Not Found</h1>
          <p className="mt-3 text-sm leading-relaxed text-text-secondary sm:text-base">
            The page you are looking for doesn&apos;t exist or has been moved. Let&apos;s get you back to the main floor.
          </p>
          <div className="mt-8">
            <Button to="/" variant="primary" icon={ArrowLeft} iconPosition="left">
              Back To Home
            </Button>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
