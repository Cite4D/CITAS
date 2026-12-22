import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { internationalConferenceData } from './data/internationalConferenceData';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App baseData={internationalConferenceData} storageKey="CITAS_2027_INTL_CONFIG_V1" />
  </React.StrictMode>
);
