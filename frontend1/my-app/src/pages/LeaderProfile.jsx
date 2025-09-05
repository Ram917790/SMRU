// src/pages/LeaderProfile.jsx
import React, { useEffect, useState, useMemo } from "react";
import { useParams, Link } from "react-router-dom";
import { LeadershipAPI } from "../services/api";

export default function LeaderProfile() {
  const { slug } = useParams();
  const [leader, setLeader] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let mounted = true;
    setLoading(true);
    setError("");
    (async () => {
      try {
        const data = await LeadershipAPI.getLeader(slug);
        if (mounted) setLeader(data || null);
      } catch (e) {
        if (mounted) setError(e?.message || "Failed to load profile");
      } finally {
        if (mounted) setLoading(false);
      }
    })();
    return () => { mounted = false; };
  }, [slug]);

  const title = useMemo(() => leader?.designation || leader?.role || "" , [leader]);
  const image = useMemo(() => leader?.image || leader?.photo_url || "", [leader]);

  if (loading) {
    return (
      <section className="relative w-full min-h-[36vh] bg-[linear-gradient(135deg,#0d315c_0%,#0b3a7a_50%,#019e6e_100%)]">
        <div className="container max-w-screen-xl mx-auto px-4 pt-28 pb-10">
          <div className="h-6 w-40 rounded bg-white/20 animate-pulse" />
          <div className="mt-3 h-4 w-64 rounded bg-white/10 animate-pulse" />
        </div>
      </section>
    );
  }

  if (error || !leader) {
    return (
      <div className="container max-w-screen-xl mx-auto px-4 py-24">
        <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center">
          <h1 className="text-2xl font-bold text-[#0d315c]">Profile not found</h1>
          <p className="mt-2 text-slate-600 text-sm">{String(error || "The requested profile does not exist.")}</p>
          <Link
            to="/about#leadership"
            className="mt-4 inline-block text-[#0f6a5a] font-semibold hover:underline"
          >
            Back to Leadership
          </Link>
        </div>
      </div>
    );
  }

  return (
    <>
      {/* Banner */}
      <section className="relative w-full min-h-[36vh] bg-[linear-gradient(135deg,#0d315c_0%,#0b3a7a_50%,#019e6e_100%)]">
        <div className="container max-w-screen-xl mx-auto px-4 pt-28 pb-10">
          <Link
            to="/about#leadership"
            className="inline-flex items-center gap-2 text-white/90 hover:text-white font-semibold"
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current -scale-x-100">
              <path d="M13.172 12 8.222 7.05l1.415-1.414L16 12l-6.364 6.364-1.414-1.414z" />
            </svg>
            Back to Leadership
          </Link>
          <h1 className="mt-4 text-white text-3xl md:text-4xl font-extrabold">{leader.name}</h1>
          {title && <p className="mt-2 text-white/90 text-lg">{title}</p>}
        </div>
      </section>

      {/* Main */}
      <main className="py-12 bg-slate-50">
        <div className="container max-w-screen-xl mx-auto px-4 grid lg:grid-cols-3 gap-8">
          {/* Sidebar */}
          <aside className="lg:col-span-1">
            <div className="rounded-2xl overflow-hidden bg-white ring-1 ring-slate-200 shadow-sm">
              {image ? (
                <img
                  src={image}
                  alt={`${leader.name} profile`}
                  className="w-full h-[420px] object-cover"
                  loading="eager"
                  decoding="async"
                />
              ) : (
                <div className="w-full h-[420px] bg-slate-100 animate-pulse" />
              )}
            </div>

            <div className="mt-6 rounded-2xl bg-white ring-1 ring-slate-200 p-5">
              <h3 className="text-[#0d315c] font-bold">Quick Facts</h3>
              <ul className="mt-3 space-y-2 text-slate-700 text-sm">
                {title && (
                  <li>
                    <strong>Role:</strong> {title}
                  </li>
                )}
                {leader.email && (
                  <li>
                    <strong>Email:</strong> {leader.email}
                  </li>
                )}
                {leader.phone && (
                  <li>
                    <strong>Phone:</strong> {leader.phone}
                  </li>
                )}
              </ul>
            </div>
          </aside>

          {/* Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Bio */}
            {(leader.bio || leader.about) && (
              <article className="rounded-2xl bg-white ring-1 ring-slate-200 p-6 shadow-sm">
                <h2 className="text-xl font-bold text-[#0d315c]">Profile</h2>
                <p className="mt-2 text-slate-700 leading-relaxed whitespace-pre-line">
                  {leader.bio || leader.about}
                </p>
              </article>
            )}

            {/* CTA */}
            {leader.can_view_profile && (
              <div className="rounded-2xl bg-white ring-1 ring-slate-200 p-6 shadow-sm">
                <a
                  href="#"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#0d315c] text-white font-semibold hover:bg-[#0f6a5a] transition-colors"
                >
                  Visit Official Profile
                  <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current">
                    <path d="M13.172 12 8.222 7.05l1.415-1.414L16 12l-6.364 6.364-1.414-1.414z" />
                  </svg>
                </a>
              </div>
            )}
          </div>
        </div>
      </main>
    </>
  );
}
