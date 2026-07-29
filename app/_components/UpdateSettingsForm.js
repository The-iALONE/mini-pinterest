"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function UpdateSettingsForm({ initialUser }) {
  const [fullName, setFullName] = useState(initialUser.fullName || "");
  const [username, setUsername] = useState(initialUser.username || "");
  const [avatarFile, setAvatarFile] = useState(null);
  const [avatarPreview, setAvatarPreview] = useState(initialUser.avatar || "");
  const [isUploading, setIsUploading] = useState(false);
  const router = useRouter();

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile && selectedFile.size > 5 * 1024 * 1024) {
      alert("The file size is larger than 5 MB!");
      return;
    }
    if (selectedFile && selectedFile.type.startsWith("image/")) {
      setAvatarFile(selectedFile);
      setAvatarPreview(URL.createObjectURL(selectedFile));
    } else {
      alert("Please select a valid image file.");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsUploading(true);

    let finalAvatarUrl = initialUser.avatar;

    if (avatarFile) {
      const urlRes = await fetch("/api/upload", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          filename: avatarFile.name,
          fileType: avatarFile.type,
          isAvatar: true
        }),
      });
      if (!urlRes.ok) {
        alert("Failed getting upload link");
        setIsUploading(false);
        return;
      }
      const { signedUrl, key } = await urlRes.json();

      const uploadRes = await fetch(signedUrl, {
        method: "PUT",
        body: avatarFile,
        headers: { "Content-Type": avatarFile.type },
      });
      if (!uploadRes.ok) {
        alert("Failed Uploading Avatar");
        setIsUploading(false);
        return;
      }
      finalAvatarUrl = `https://${process.env.NEXT_PUBLIC_ARVAN_BUCKET_NAME}.s3.ir-thr-at1.arvanstorage.ir/${key}`;
    }

    const res = await fetch("/api/user/settings", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        fullName: fullName,
        username: username,
        avatar: finalAvatarUrl,
      }),
    });

    if (res.ok) {
      router.push("/dashboard");
      router.refresh();
    } else {
      const error = await res.json();
      alert(error.error || "Failed saving settings");
    }
    setIsUploading(false);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-lg mx-auto p-4 space-y-4 bg-neutral-500/25 backdrop-blur-md rounded"
    >
      <div>
        <label className="block text-sm font-medium text-navy-50">
            Profile Pic
        </label>
        <input
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          className="mt-2 block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
        />
        {avatarPreview && (
          <img
            src={avatarPreview}
            alt="Preview"
            className="mt-2 w-24 h-24 object-cover rounded-full text-navy-50"
          />
        )}
      </div>

      <div>
        <label className="block text-sm font-medium text-navy-50">
        Display name 
        </label>
        <input
          type="text"
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
          className="mt-2 block w-full text-navy-50 rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
          placeholder="Display name"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-navy-50">
          Username
        </label>
        <input
          type="text"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className="mt-2 block w-full text-navy-50 rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
          placeholder="Username"
        />
      </div>

      <button
        type="submit"
        disabled={isUploading}
        className="w-full inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50"
      >
        {isUploading ? "Saving..." : "Save settings"}
      </button>
    </form>
  );
}