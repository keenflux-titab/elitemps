import { Link } from "react-router-dom";
import { Cube } from "@/components/ui/Graphics";

export function NotFound() {
  return (
    <div className="container-x flex min-h-[80vh] flex-col items-center justify-center pt-28 text-center">
      <div className="relative h-24 w-24">
        <Cube type="stone" size={70} duration={10} className="left-3 top-3" />
      </div>
      <p className="mt-10 font-pixel text-6xl text-accent">404</p>
      <h1 className="mt-3 font-display text-2xl font-extrabold">This chunk hasn't been generated yet</h1>
      <p className="mt-2 text-muted">The page you're looking for doesn't exist.</p>
      <div className="mt-6 flex gap-3">
        <Link to="/" className="btn btn-primary">Back Home</Link>
        <Link to="/store" className="btn btn-ghost">Visit Store</Link>
      </div>
    </div>
  );
}
