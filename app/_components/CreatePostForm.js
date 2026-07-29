"use client";
import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function CreatePostForm() {
  const [file, setFile] = useState(null);
  const [caption, setCaption] = useState('');
  const [preview, setPreview] = useState(null);
  const [isUploading, setIsUploading] = useState(false);
  const router = useRouter();

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if(selectedFile.size > 5 * 1024 * 1024) {
      alert("The file must be smaller than 5 MB.");
      return;
    }
    if (selectedFile && selectedFile.type.startsWith('image/')) {
      setFile(selectedFile);
      setPreview(URL.createObjectURL(selectedFile));
    } else {
      alert("Please select a valid image file.");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!file) return;

    setIsUploading(true);

    // get a upload link
    const urlRes = await fetch('/api/upload', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ filename: file.name, fileType: file.type, isAvatar: false }),
    });

    if (!urlRes.ok) {
      alert("Failed to get upload link.");
      setIsUploading(false);
      return;
    }

    const { signedUrl, key } = await urlRes.json();

    // ۲. upload to arvan cloud
    const uploadRes = await fetch(signedUrl, {
      method: 'PUT',
      body: file,
      headers: { 'Content-Type': file.type },
    });

    if (!uploadRes.ok) {
      alert("Image upload failed.");
      setIsUploading(false);
      return;
    }

    const finalImageUrl = `https://${process.env.NEXT_PUBLIC_ARVAN_BUCKET_NAME}.s3.ir-thr-at1.arvanstorage.ir/${key}`;

    const postRes = await fetch('/api/posts', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ imageUrl: finalImageUrl, caption }),
    });

    if (postRes.ok) {
      router.push('/dashboard');
      router.refresh();
    } else {
      alert("Failed to save post.");
    }
    setIsUploading(false);
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-lg mx-auto p-4 space-y-4 bg-neutral-500/25 backdrop-blur-md rounded">
      <div>
        <label className="block text-sm font-medium text-navy-50">Chose a photo</label>
        <input
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          className="mt-2 block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
          required
        />
        {preview && <img src={preview} alt="Preview" className="mt-2 w-32 h-32 object-cover rounded-md" />}
      </div>
      <div>
        <label className="block text-sm font-medium text-navy-50">Caption</label>
        <textarea
          value={caption}
          onChange={(e) => setCaption(e.target.value)}
          rows="3"
          className="mt-2 block w-full text-navy-50 rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
          placeholder="Photo caption"
        />
      </div>
      <button
        type="submit"
        disabled={isUploading}
        className="w-full inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50"
      >
        {isUploading ? 'Uploading...' : 'Add post'}
      </button>
    </form>
  );
}