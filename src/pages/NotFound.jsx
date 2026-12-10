import Seo from '../components/Seo';
import { Button } from '../components/ui';

export default function NotFound() {
  return (
    <section className="container-x py-28 sm:py-40">
      <Seo title="Page Not Found | Softech Infocom Pvt. Ltd." />
      <p className="font-mono text-sm text-muted">Error 404</p>
      <h1 className="display mt-5 max-w-[16ch] text-[clamp(2.5rem,6.4vw,5.25rem)]">This page could not be found.</h1>
      <p className="mt-8 max-w-xl text-lg">The page you are looking for may have been moved or no longer exists.</p>
      <div className="mt-10 flex flex-wrap gap-3">
        <Button to="/">Back to Home</Button>
        <Button to="/contact" variant="outline">
          Contact Us
        </Button>
      </div>
    </section>
  );
}
