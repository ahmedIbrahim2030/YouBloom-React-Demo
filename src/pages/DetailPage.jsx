import { useCallback, useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { fetchUserById } from "../services/api";
import { useAuth } from "../context/AuthContext";

export default function DetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { logout } = useAuth();

  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [reloadToken, setReloadToken] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    async function loadUserDetails() {
      setIsLoading(true);
      setError("");

      try {
        const data = await fetchUserById(id, controller.signal);
        setUser(data);
      } catch (err) {
        if (err.name === "AbortError") return;
        setError(err.message || "Failed to load item details.");
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    }

    loadUserDetails();

    return () => controller.abort();
  }, [id, reloadToken]);

  const handleRetry = useCallback(() => {
    setReloadToken((prev) => prev + 1);
  }, []);

  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true });
  };

  const formattedAddress = user?.address
    ? [
        user.address.suite,
        user.address.street,
        user.address.city,
        user.address.zipcode,
      ]
        .filter(Boolean)
        .join(", ")
    : "—";

  return (
    <div className="min-h-screen bg-slate-100">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-4xl items-center justify-between gap-3 px-4 py-4">
          <Link
            to="/items"
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-3 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            &larr; Back to Main Page
          </Link>

          <button
            type="button"
            onClick={handleLogout}
            className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            Logout
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-4 py-6">
        {isLoading && (
          <div className="rounded-xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-600">
            Loading details...
          </div>
        )}

        {!isLoading && error && (
          <div
            role="alert"
            className="rounded-xl border border-red-200 bg-red-50 p-6 text-center"
          >
            <p className="text-sm font-medium text-red-700">{error}</p>
            <div className="mt-4 flex items-center justify-center gap-3">
              <button
                type="button"
                onClick={handleRetry}
                className="rounded-lg bg-red-600 px-4 py-2 text-xs font-medium text-white hover:bg-red-700"
              >
                Retry
              </button>
              <Link
                to="/items"
                className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50"
              >
                Return to List
              </Link>
            </div>
          </div>
        )}

        {!isLoading && !error && user && (
          <article className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="border-b border-slate-200 pb-4">
              <span className="inline-block rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-600">
                ID #{user.id}
              </span>
              <h1 className="mt-2 text-2xl font-bold text-slate-900">
                {user.name}
              </h1>
              <p className="text-sm text-slate-500">@{user.username}</p>
            </div>

            <dl className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 text-sm">
              <div>
                <dt className="font-medium text-slate-500">Email</dt>
                <dd className="mt-0.5 text-slate-900">{user.email}</dd>
              </div>

              <div>
                <dt className="font-medium text-slate-500">Phone</dt>
                <dd className="mt-0.5 text-slate-900">{user.phone}</dd>
              </div>

              <div>
                <dt className="font-medium text-slate-500">Website</dt>
                <dd className="mt-0.5 text-slate-900">{user.website}</dd>
              </div>

              <div>
                <dt className="font-medium text-slate-500">Address</dt>
                <dd className="mt-0.5 text-slate-900">{formattedAddress}</dd>
              </div>

              <div className="sm:col-span-2">
                <dt className="font-medium text-slate-500">Company</dt>
                <dd className="mt-0.5 text-slate-900">
                  {user.company?.name}
                  {user.company?.catchPhrase && (
                    <span className="block text-xs text-slate-500 mt-0.5">
                      &ldquo;{user.company.catchPhrase}&rdquo;
                    </span>
                  )}
                </dd>
              </div>
            </dl>

            <div className="mt-6 pt-4 border-t border-slate-200">
              <Link
                to="/items"
                className="inline-flex items-center rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800"
              >
                Back to Main Page
              </Link>
            </div>
          </article>
        )}
      </main>
    </div>
  );
}
