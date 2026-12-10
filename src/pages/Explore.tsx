import { Suspense, lazy, useEffect } from "react";

// Three.js is large, so the office loads only on this page, never on the landing page.
const Site = lazy(() => import("@/site/Site"));

const Explore = () => {
  useEffect(() => {
    document.title = "Vincent Damato · The office";
    // The office is a full-screen canvas, so the page itself must not scroll here.
    document.body.classList.add("vd-explore");
    return () => document.body.classList.remove("vd-explore");
  }, []);

  return (
    <Suspense fallback={<div style={{ position: "fixed", inset: 0, background: "#07130f" }} />}>
      <Site />
    </Suspense>
  );
};

export default Explore;
