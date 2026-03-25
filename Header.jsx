import React from 'react';

export default function Header() {
  return (
    <div className="fixed top-0 left-0 w-full h-[60px] bg-wa-dark z-50 flex items-center px-4 shadow-sm text-white select-none">
      <div className="flex items-center gap-3">
        <img 
          src="https://i.pravatar.cc/150?img=47" 
          alt="Avatar" 
          className="w-10 h-10 rounded-full object-cover"
        />
        <div className="flex flex-col">
          <span className="font-medium text-[16px]">Atendimento WhatsApp</span>
          <span className="text-[12px] opacity-90">Online</span>
        </div>
      </div>
      <div className="ml-auto flex items-center gap-4">
        <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M15.9 14.3H15l-.3-.3c1-1.1 1.6-2.7 1.6-4.3 0-3.7-3-6.7-6.7-6.7S3 6 3 9.7s3 6.7 6.7 6.7c1.6 0 3.2-.6 4.3-1.6l.3.3v.8l5.1 5.1 1.5-1.5-5-5.2zm-6.2 0c-2.6 0-4.6-2.1-4.6-4.6s2.1-4.6 4.6-4.6 4.6 2.1 4.6 4.6-2 4.6-4.6 4.6z"></path></svg>
        <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M12 7a2 2 0 1 0-.001-4.001A2 2 0 0 0 12 7zm0 2a2 2 0 1 0-.001 3.999A2 2 0 0 0 12 9zm0 6a2 2 0 1 0-.001 3.999A2 2 0 0 0 12 15z"></path></svg>
      </div>
    </div>
  );
}
