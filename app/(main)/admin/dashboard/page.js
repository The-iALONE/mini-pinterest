"use client";
import { useState, useEffect } from "react";
import { useSearchParams, useRouter } from "next/navigation";

export default function AdminDashboard() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const activeTab = searchParams.get("tab") || "users";
  const [data, setData] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);

  const fetchData = async () => {
    setLoading(true);
    try {
      let url = "";
      if (activeTab === "users") {
        url = `/api/admin/users?search=${encodeURIComponent(search)}`;
      } else {
        url = `/api/admin/posts?search=${encodeURIComponent(search)}`;
      }
      const res = await fetch(url);
      if (res.ok) {
        const json = await res.json();
        setData(json);
      } else {
        console.error("Failed to fetch");
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [activeTab, search]);

  const handleDelete = async (id, type) => {
    if (!confirm(`Are you sure you want to delete this ${type === 'user' ? 'User' : 'Post'} ?`)) return;
    const res = await fetch(`/api/admin/${type}s/${id}`, { method: "DELETE" });
    if (res.ok) {
      fetchData();
    } else {
      alert("Error while deleting");
    }
  };

  const changeTab = (tab) => {
    router.push(`/admin/dashboard?tab=${tab}`);
  };

  return (
    <div className="container mx-auto p-4">
      <div className="flex gap-4 mb-6">
        <button
          onClick={() => changeTab("users")}
          className={`px-4 py-2 rounded ${activeTab === "users" ? "bg-indigo-600 text-white" : "bg-gray-200"}`}
        >
          Users
        </button>
        <button
          onClick={() => changeTab("posts")}
          className={`px-4 py-2 rounded ${activeTab === "posts" ? "bg-indigo-600 text-white" : "bg-gray-200"}`}
        >
          Posts
        </button>
        <input
          type="text"
          placeholder="Search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="text-navy-100 border p-2 rounded w-full md:w-1/3"
        />
      </div>

      {loading && <p className="text-navy-50">Loading data...</p>}

      {!loading && activeTab === "users" && (
        <div className="overflow-x-auto">
          <table className="min-w-full bg-neutral-500/25 rounded border-navy-50 border text-white/50">
            <thead>
              <tr className="">
                <th className="p-2 border border-navy-50/50 text-navy-50">ID</th>
                <th className="p-2 border border-navy-50/50 text-navy-50">User Name</th>
                <th className="p-2 border border-navy-50/50 text-navy-50">Full name</th>
                <th className="p-2 border border-navy-50/50 text-navy-50">Role</th>
                <th className="p-2 border border-navy-50/50 text-navy-50">Date of membership</th>
                <th className="p-2 border border-navy-50/50 text-navy-50">Delete</th>
              </tr>
            </thead>
            <tbody>
              {data.map((user) => (
                <tr key={user.id} className="border-t bg-navy-300/50">
                  <td className="p-2 border border-navy-50/50 text-navy-50">{user.id}</td>
                  <td className="p-2 border border-navy-50/50 text-navy-50">{user.username}</td>
                  <td className="p-2 border border-navy-50/50 text-navy-50">{user.fullName || "-"}</td>
                  <td className="p-2 border border-navy-50/50 text-navy-50">{user.Role}</td>
                  <td className="p-2 border border-navy-50/50 text-navy-50">{new Date(user.createdAt).toLocaleDateString("fa-IR")}</td>
                  <td className="p-2 border border-navy-50/50 text-navy-50">
                    {user.isDeleted ? <span className="text-shadow-indigo-50 text-shadow-2xs">User is deleted</span> : <button
                      onClick={() => handleDelete(user.id, "user")}
                      className="bg-red-500 text-white px-2 py-1 rounded text-sm"
                    >
                      Delete
                    </button>}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {!loading && activeTab === "posts" && (
        <div className="overflow-x-auto">
          <table className="min-w-full bg-neutral-500/25 rounded border-navy-50 border text-white/50">
            <thead>
              <tr className="">
                <th className="p-2 border border-navy-50/50 text-navy-50">ID</th>
                <th className="p-2 border border-navy-50/50 text-navy-50">Image</th>
                <th className="p-2 border border-navy-50/50 text-navy-50">Caption</th>
                <th className="p-2 border border-navy-50/50 text-navy-50">User</th>
                <th className="p-2 border border-navy-50/50 text-navy-50">Like</th>
                <th className="p-2 border border-navy-50/50 text-navy-50">Date</th>
                <th className="p-2 border border-navy-50/50 text-navy-50">Delete</th>
              </tr>
            </thead>
            <tbody>
              {data.map((post) => (
                <tr key={post.id} className="border-t bg-navy-300/50">
                  <td className="p-2 border border-navy-50/50 text-navy-50">{post.id}</td>
                  <td className="p-2 border border-navy-50/50 text-navy-50">
                    <img src={post.imageUrl} alt="post" className="w-12 h-12 object-cover rounded" />
                  </td>
                  <td className="p-2 border border-navy-50/50 text-navy-50">{post.caption || "-"}</td>
                  <td className="p-2 border border-navy-50/50 text-navy-50">{post.username}</td>
                  <td className="p-2 border border-navy-50/50 text-navy-50">{post.likesCount}</td>
                  <td className="p-2 border border-navy-50/50 text-navy-50">{new Date(post.createdAt).toLocaleDateString("fa-IR")}</td>
                  <td className="p-2 border border-navy-50/50 text-navy-50">
                    {post.isDeleted ? <span className="text-shadow-indigo-50 text-shadow-2xs">Post is deleted</span> : <button
                      onClick={() => handleDelete(post.id, "post")}
                      className="bg-red-500 text-white px-2 py-1 rounded text-sm"
                    >
                      Delete
                    </button> }
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}