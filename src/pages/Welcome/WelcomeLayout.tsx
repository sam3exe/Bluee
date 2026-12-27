import { useRef, type ReactNode } from "react";
import Bluee from "../../components/mascot/Bluee";
import gsap from "gsap";

type WelcomeLayoutProps = {
  children: ReactNode;
  header: ReactNode;
};

export default function WelcomeLayout({
  children,
  header,
}: WelcomeLayoutProps) {
  const blueeRef = useRef<SVGSVGElement>(null);

  function handleMouseEnter() {
    gsap.to(blueeRef.current, {
      y: -5,
      duration: 0.4,
    });
  }

  function handleMouseLeave() {
    gsap.to(blueeRef.current, {
      y: 0,
      duration: 0.4,
    });
  }

  return (
    <main className="pt-5">
      <Bluee
        ref={blueeRef}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      />

      {header}
      {children}
    </main>
  );
}