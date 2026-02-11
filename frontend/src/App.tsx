import React, { useState, useEffect } from 'react';

// Mock data to show UI before backend is deployed
const MOCK_IMAGES = [
    { ImageID: '1', ThumbnailPath: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=300', OriginalPath: '#', Timestamp: new Date().toISOString() },
    { ImageID: '2', ThumbnailPath: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&q=80&w=300', OriginalPath: '#', Timestamp: new Date().toISOString() },
    { ImageID: '3', ThumbnailPath: 'https://images.unsplash.com/photo-1433086966358-54859d0ed716?auto=format&fit=crop&q=80&w=300', OriginalPath: '#', Timestamp: new Date().toISOString() },
];

function App() {
    const [images, setImages] = useState(MOCK_IMAGES);
    const [isUploading, setIsUploading] = useState(false);

    const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            setIsUploading(true);
            // Simulating upload for demo
            setTimeout(() => {
                setIsUploading(false);
                alert('Image uploaded! Content will appear after cloud processing.');
            }, 1500);
        }
    };

    return (
        <div className="min-h-screen bg-[#0a0a0a] text-white p-8">
            <header className="max-w-6xl mx-auto mb-12 flex justify-between items-center">
                <div>
                    <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-400 to-emerald-400 bg-clip-text text-transparent">
                        CloudGallery
                    </h1>
                    <p className="text-gray-400 mt-2">Serverless Image Processing Showcase</p>
                </div>

                <label className="bg-white text-black px-6 py-3 rounded-full font-semibold cursor-pointer hover:bg-gray-200 transition-all flex items-center gap-2">
                    {isUploading ? 'Uploading...' : 'Upload Image'}
                    <input type="file" className="hidden" onChange={handleUpload} disabled={isUploading} />
                    {!isUploading && (
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v4" /><polyline points="17 8 12 3 7 8" /><line x1="12" y1="3" x2="12" y2="15" /></svg>
                    )}
                </label>
            </header>

            <main className="max-w-6xl mx-auto">
                <section className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                    {images.map((img) => (
                        <div key={img.ImageID} className="group relative aspect-square rounded-2xl overflow-hidden bg-gray-900 border border-gray-800 hover:border-blue-500/50 transition-all cursor-pointer">
                            <img
                                src={img.ThumbnailPath}
                                alt="Cloud upload"
                                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 opacity-80 group-hover:opacity-100"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity p-4 flex flex-col justify-end">
                                <span className="text-xs text-gray-300">{new Date(img.Timestamp).toLocaleDateString()}</span>
                            </div>
                        </div>
                    ))}
                </section>
            </main>

            <footer className="max-w-6xl mx-auto mt-20 border-t border-gray-800 pt-8 text-center text-gray-500 text-sm">
                <p>Built as a Cloud Computing Portfolio Piece</p>
                <div className="mt-4 flex justify-center gap-4">
                    <span className="bg-gray-900 px-3 py-1 rounded border border-gray-800">AWS Lambda</span>
                    <span className="bg-gray-900 px-3 py-1 rounded border border-gray-800">S3</span>
                    <span className="bg-gray-900 px-3 py-1 rounded border border-gray-800">DynamoDB</span>
                    <span className="bg-gray-900 px-3 py-1 rounded border border-gray-800">Terraform</span>
                </div>
            </footer>
        </div>
    );
}

export default App;
