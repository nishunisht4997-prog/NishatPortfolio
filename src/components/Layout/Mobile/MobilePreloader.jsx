import { memo } from 'react';

const MobilePreloader = memo(() => {
  return (
    <div className="fixed inset-0 bg-[#faf8ff] flex items-center justify-center z-50">
      <div className="text-center">
        <div className="w-9 h-9 border-3 border-purple-200 border-t-violet-600 rounded-full animate-spin mx-auto mb-2.5"></div>
        <p className="text-violet-700 font-medium text-sm">Loading...</p>
      </div>
    </div>
  );
});

MobilePreloader.displayName = 'MobilePreloader';

export default MobilePreloader;
