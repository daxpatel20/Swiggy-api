// SpinnerOverlay.jsx

export default function SpinnerOverlay() {

  return (
    <div className="flex justify-center items-center py-20">

      <div className="relative">

        <div className="w-16 h-16 border-4 border-orange-500/20 rounded-full"></div>

        <div className="absolute inset-0 w-16 h-16 border-4 border-orange-500 border-t-transparent rounded-full animate-spin"></div>
      </div>
    </div>
  );
}
