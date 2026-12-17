import { Link } from "react-router-dom";

export default function ItemCard({ user }) {
  return (
    <Link
      to={`/items/${user.id}`}
      className="block rounded-xl border border-slate-200 bg-white p-4 shadow-sm hover:border-slate-400 hover:shadow transition"
    >
      <div className="flex items-start justify-between gap-2">
        <div>
          <h2 className="text-base font-semibold text-slate-900">
            {user.name}
          </h2>
          <p className="text-xs text-slate-500">@{user.username}</p>
        </div>
        <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs text-slate-700">
          {user.address?.city}
        </span>
      </div>

      <div className="mt-3 space-y-1 text-sm text-slate-600">
        <p>{user.email}</p>
        <p className="text-xs text-slate-500">{user.company?.name}</p>
      </div>
    </Link>
  );
}
