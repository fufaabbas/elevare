import { useEffect } from 'react';

export default function DownloadChecklist() {
  useEffect(() => {
    // Redirecionar direto para o PDF no Google Drive
    const pdfUrl = 'https://drive.google.com/uc?export=download&id=148eOwbKmYPhjQyTObdqgzmkIoQjrNg7o';
    window.location.href = pdfUrl;
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
        <p className="text-foreground mb-4">Seu checklist está sendo baixado...</p>
        <a href="/" className="text-primary hover:underline">
          Voltar para o site
        </a>
      </div>
    </div>
  );
}
