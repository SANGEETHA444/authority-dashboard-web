import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Upload, Image, AlertCircle } from "lucide-react";

const Post = () => {
  const [title, setTitle] = useState("");
  const [message, setMessage] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0] || null;
    setFile(selectedFile);
    if (selectedFile) {
      const reader = new FileReader();
      reader.onloadend = () => setPreview(reader.result as string);
      reader.readAsDataURL(selectedFile);
    } else {
      setPreview(null);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !message) {
      alert("Please fill all required fields.");
      return;
    }

    console.log({
      title,
      message,
      file,
    });

    alert("Post submitted successfully!");
    setTitle("");
    setMessage("");
    setFile(null);
    setPreview(null);
  };

  return (
    <div className="min-h-screen bg-gradient-subtle p-8 flex justify-center">
      <Card className="w-full max-w-2xl shadow-lg border border-border">
        <CardHeader>
          <CardTitle className="text-2xl font-bold flex items-center gap-2">
            <AlertCircle className="h-6 w-6 text-warning" />
            Post Coastal Warning / News
          </CardTitle>
          <p className="text-muted-foreground">
            Authorized personnel can post warnings, alerts, or regional updates.
          </p>
        </CardHeader>

        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Title */}
            <div>
              <label className="block text-sm font-medium mb-2">Title</label>
              <Input
                type="text"
                placeholder="Enter title (e.g., Cyclone Alert in Chennai)"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
              />
            </div>

            {/* Message */}
            <div>
              <label className="block text-sm font-medium mb-2">
                Warning Message / Description
              </label>
              <Textarea
                placeholder="Enter warning message or details"
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                required
              />
            </div>

            {/* File Upload */}
            <div>
              <label className="block text-sm font-medium mb-2 flex items-center gap-2">
                <Upload className="h-4 w-4" /> Upload Image (optional)
              </label>
              <Input type="file" accept="image/*" onChange={handleFileChange} />
              {preview && (
                <div className="mt-4 flex justify-center">
                  <img
                    src={preview}
                    alt="Preview"
                    className="rounded-lg w-full max-h-64 object-cover shadow-md"
                  />
                </div>
              )}
            </div>

            {/* Submit Button */}
            <Button
              type="submit"
              className="w-full bg-gradient-to-r from-orange-500 to-red-500 text-white hover:opacity-90"
            >
              Post Warning
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default Post;