import Navbar from "~/components/Navbar";
import type { Route } from "./+types/home";
import ResumeCard from "~/components/ResumeCard";
import { resumes } from "constants";
import { usePuterStore } from "~/lib/puter";
import { useLocation, useNavigate } from "react-router";
import { useEffect } from "react";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Resumeai" },
    {
      name: "description",
      content:
        "Resumeai is an intelligent resume analysis tool that reviews resumes and provides actionable feedback to help users improve their chances of landing job interviews. Powered by modern AI.",
    },
  ];
}

export default function Home() {
  const auth = usePuterStore((store) => store?.auth);
  const navigate = useNavigate();

  useEffect(() => {
    if (!auth?.isAuthenticated) {
      navigate("/auth?next=/");
    }
  }, [auth?.isAuthenticated]);

  return (
    <main className="bg-[url('/images/bg-main.svg')] bg-cover">
      <Navbar />
      <section className="main-section">
        <div className="page-heading py-16">
          <h1>Track Your Applications & Resume Ratings</h1>
          <h2>Review Your Submissions and check AI-powered feedback.</h2>
        </div>

        {resumes?.length > 0 && (
          <div className="resumes-section">
            {resumes?.map((resume: Resume) => (
              <ResumeCard key={resume.id} resume={resume} />
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
