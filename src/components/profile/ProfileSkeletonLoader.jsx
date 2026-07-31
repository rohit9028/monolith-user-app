const ProfileSkeletonLoader = () => {
  return (
    <div className="space-y-8 animate-pulse max-w-4xl mx-auto py-6">
      {/* Header Skeleton */}
      <div className="h-8 w-48 bg-slate-800 rounded-lg"></div>

      {/* Avatar Skeleton */}
      <div className="p-6 bg-slate-900/60 border border-slate-800 rounded-2xl flex flex-col sm:flex-row items-center gap-6">
        <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-full bg-slate-800"></div>
        <div className="space-y-3 flex-1 w-full text-center sm:text-left">
          <div className="h-5 w-36 bg-slate-800 rounded mx-auto sm:mx-0"></div>
          <div className="h-3 w-64 bg-slate-800/60 rounded mx-auto sm:mx-0"></div>
          <div className="h-8 w-32 bg-slate-800 rounded mx-auto sm:mx-0"></div>
        </div>
      </div>

      {/* Profile Card Skeleton */}
      <div className="p-6 bg-slate-900/60 border border-slate-800 rounded-2xl space-y-4">
        <div className="h-6 w-1/3 bg-slate-800 rounded"></div>
        <div className="h-3 w-full bg-slate-800/60 rounded"></div>
        <div className="grid grid-cols-2 gap-4 pt-4">
          <div className="h-4 w-32 bg-slate-800 rounded"></div>
          <div className="h-4 w-32 bg-slate-800 rounded"></div>
        </div>
      </div>

      {/* Form Skeleton */}
      <div className="p-6 bg-slate-900/60 border border-slate-800 rounded-2xl grid grid-cols-1 sm:grid-cols-2 gap-6">
        {[...Array(8)].map((_, i) => (
          <div key={i} className="space-y-2">
            <div className="h-4 w-24 bg-slate-800 rounded"></div>
            <div className="h-10 w-full bg-slate-800/80 rounded-xl"></div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProfileSkeletonLoader;
