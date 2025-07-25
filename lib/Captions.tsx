'use client';

import React from 'react';
import { useTranscriptions } from '@livekit/components-react';

export function Captions() {
  const transcriptions = useTranscriptions();

  if (transcriptions.length === 0) {
    return null;
  }

  return (
    <div className="lk-captions-overlay">
      {transcriptions.map((transcription, index) => (
        <div key={index} className="lk-caption">
          <span className="lk-caption-text">
            {transcription.text}
          </span>
        </div>
      ))}
    </div>
  );
}