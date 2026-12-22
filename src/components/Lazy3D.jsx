import { Component, Suspense, useEffect, useRef, useState } from "react";

// A missing WebGL context or a failed download must not take the whole page down
class Boundary extends Component {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

/**
 * Mounts a 3D scene only once it is close to the viewport.
 * children(frameloop) gets "never" while off screen, so the scene stops using the GPU.
 */
const Lazy3D = ({ children, fallback = null }) => {
  const ref = useRef(null);
  const [isNear, setIsNear] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsNear(entry.isIntersecting);
        if (entry.isIntersecting) setIsMounted(true);
      },
      { rootMargin: "300px" }
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className="lazy-3d w-full h-full flex-center">
      {isMounted && (
        <Boundary fallback={fallback}>
          <Suspense fallback={null}>
            {children(isNear ? "always" : "never")}
          </Suspense>
        </Boundary>
      )}
    </div>
  );
};

export default Lazy3D;
