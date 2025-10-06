//ui-service/src/app/upload/page.tsx

'use client';

import { useState } from 'react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { UploadCloud } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function UploadPage() {
  const [file, setFile] = useState<File | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const router = useRouter(); 

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0] || null;
    setFile(selectedFile);
  };

  const handleUpload = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!file) {
      toast.error('Please Select File');
      return;
    }

    const formData = new FormData();
    formData.append('file', file);

    setIsUploading(true);

    try {
      const uploadUrl = process.env.NEXT_PUBLIC_API_URL?.replace('/graphql', '/upload');

      const response = await fetch(uploadUrl || '', {
        method: 'POST',
        body: formData,
      });

      const result = await response.json();

      if (response.ok) {
        toast.success('File Upload Success', {
          description: result.message || 'Upload completed.',
        });
      } else {
        toast.error('File Upload Fail', {
          description: result.message || 'Server error',
        });
      }
    } catch (error) {
      toast.error('Server unreachable');
    } finally {
      setIsUploading(false);
      setFile(null);
    }
  };

  return (
    <main className="container mx-auto py-8 px-4 md:px-6">
      <h1 className="text-3xl font-bold mb-6">Upload Vehicle Data File</h1>

      <form onSubmit={handleUpload} className="space-y-4">
        <Input
          type="file"
          accept=".csv,.xlsx"
          onChange={handleFileChange}
        />

        <Button type="submit" disabled={isUploading || !file}>
          {isUploading ? 'Uploading...' : (
            <>
              <UploadCloud className="mr-2 h-4 w-4" />
              Upload File
            </>
          )}
        </Button>
      </form>
    </main>
  );
}
