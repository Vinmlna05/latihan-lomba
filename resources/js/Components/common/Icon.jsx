// components/common/Icon.jsx
import React from 'react';

const Icon = ({ name, size = 18, style }) => {
  const iconProps = { width: size, height: size, fill: "none", stroke: "currentColor", strokeWidth: "2", style };
  
  // Dashboard Icons
  if (name === 'dashboard' || name === 'ringkasan') 
    return <svg {...iconProps} viewBox="0 0 20 20">
      <path d="M5 10v3H2V10h3zm0-7v3H2V3h3zm7 0v3H9V3h3zm7 0v3h-3V3h3zm0 7v3h-3V10h3zm-7-7v3H9v-3h3zm7 7v3h-3v-3h3zm-7-7v3H9V3h3z"></path>
    </svg>;
  
  if (name === 'kelola') 
    return <svg {...iconProps} viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4M6 20v-2" />
    </svg>;
  
  if (name === 'history' || name === 'riwayat') 
    return <svg {...iconProps} viewBox="0 0 20 20">
      <path d="M10 2a8 8 0 1 0 0 16 8 8 0 0 0 0-16zm2 4v4H7V8h3V6h2zM2.05 4.05a.5.5 0 0 1 .7.7L1.65 5.85a.5.5 0 0 1-.7-.7L1.65 4.05z"></path>
    </svg>;
  
  if (name === 'bell') 
    return <svg {...iconProps} viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
    </svg>;
  
  if (name === 'settings') 
    return <svg {...iconProps} viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>;
  
  if (name === 'flask') 
    return <svg fill="currentColor" {...iconProps} viewBox="0 0 20 20">
      <path d="M10 2l-1 2h2l-1-2zm1.67 4L11 8H9l.67-2H9.33L8 10h1.33L8 12h1.33L10 18l.67-6H12l-.67-2H12l-1.33-4h.34zM10 16L11 14H9l1 2zm0-6L11 8H9l1 2zM10 6L11 4H9l1 2z"></path>
    </svg>;
  
  if (name === 'dial') 
    return <svg fill="currentColor" {...iconProps} viewBox="0 0 20 20">
      <path d="M10 18a8 8 0 1 1 0-16 8 8 0 0 1 0 16zM10 2a6 6 0 1 0 0 12 6 6 0 0 0 0-12zm-3 8a3 3 0 1 1 6 0 3 3 0 0 1-6 0z"></path>
    </svg>;
  
  if (name === 'temp') 
    return <svg fill="currentColor" {...iconProps} viewBox="0 0 20 20">
      <path d="M8 3a2 2 0 0 0-2 2v6a4 4 0 1 0 4 0V5a2 2 0 0 0-2-2zM8 1a4 4 0 0 1 4 4v5.3a6 6 0 1 1-8 0V5a4 4 0 0 1 4-4zm1 14a1 1 0 1 0 0-2 1 1 0 0 0 0 2zm-1-8V6h2v1H8zm1.5 0h.5v-1h-.5v1z"></path>
    </svg>;
  
  if (name === 'plus') 
    return <svg {...iconProps} strokeWidth="2.5" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
    </svg>;
  
  if (name === 'save') 
    return <svg {...iconProps} viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4" />
    </svg>;
  
  if (name === 'user') 
    return <svg {...iconProps} viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
    </svg>;
  
  if (name === 'filter') 
    return <svg {...iconProps} viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
    </svg>;
    if (name === 'download') 
  return <svg width={size} height={size} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
  </svg>;

if (name === 'filter') 
  return <svg width={size} height={size} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
  </svg>;
  
  if (name === 'trash' || name === 'delete') 
    return <svg {...iconProps} viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
    </svg>;

  if (name === 'edit')
    return <svg {...iconProps} viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L6.832 19.82a4.5 4.5 0 01-1.897 1.13l-2.685.8.8-2.685a4.5 4.5 0 011.13-1.897L16.863 4.487zm0 0L19.5 7.125" />
    </svg>;
  
  return null;
};

export default Icon;