import React, { useState } from 'react';
import axios from 'axios';

function TwitterDownloader() {
  const [videoUrl, setVideoUrl] = useState('');
  const [type, setType] = useState('video');
  const [response, setResponse] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleDownload = async () => {
    setLoading(true);
    setResponse(null);

    try {
      const res = await axios.post('http://localhost:9999/video/api/download', {
        videoUrl,
        type,
      });

      const data = res.data;
      setResponse(data);

      if (data.downloadUrl) {
        // Auto download logic
        const link = document.createElement('a');
        link.href = data.downloadUrl;

        // Set default filename based on type
        const filename = type === 'audio' ? 'twitter_audio.mp3' : 'twitter_video.mp4';
        link.download = filename;

        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      }
    } catch (error) {
      setResponse({ status: 'error', message: 'Request failed' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: '600px', margin: '50px auto', padding: '20px', border: '1px solid #ccc', borderRadius: '12px' }}>
      <h2>All video downloader</h2>

      <div style={{ marginBottom: '10px' }}>
        <label>Video URL:</label>
        <input
          type="text"
          value={videoUrl}
          onChange={(e) => setVideoUrl(e.target.value)}
          placeholder="Paste Twitter/X URL here..."
          style={{ width: '100%', padding: '8px', marginTop: '5px' }}
        />
      </div>

      <div style={{ marginBottom: '10px' }}>
        <label>Select Type:</label><br />
        <label>
          <input
            type="radio"
            name="type"
            value="video"
            checked={type === 'video'}
            onChange={() => setType('video')}
          /> Video
        </label>{' '}
        <label style={{ marginLeft: '10px' }}>
          <input
            type="radio"
            name="type"
            value="audio"
            checked={type === 'audio'}
            onChange={() => setType('audio')}
          /> Audio
        </label>
      </div>

      <button onClick={handleDownload} disabled={loading} style={{ padding: '10px 20px' }}>
        {loading ? 'Processing...' : 'Download'}
      </button>

      {response && (
  <div style={{ marginTop: '20px' }}>
    <p><strong>Status:</strong> {response.status}</p>
    <p>{response.message}</p>
    {response.downloadUrl && (
      <p>
        Path :{' '}
        <a 
          href={response.downloadUrl} 
          target="_blank"    
          rel="noopener noreferrer"
          style={{ color: 'blue', textDecoration: 'underline', cursor: 'pointer' }}
        >
          {response.downloadUrl}
        </a>
      </p>
    )}
  </div>
)}

    </div>
  );
}

export default TwitterDownloader;
