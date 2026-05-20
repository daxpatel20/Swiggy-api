// SecurityPage.jsx  (was: ChangePassword.jsx)
import NavSidebar from "../components/common/NavSidebar";
import PageHeader from "../components/common/PageHeader";

export default function SecurityPage() {
  const handlePasswordUpdate = (e) => {
    e.preventDefault();
    alert("Coming Soon");
  };

// SecurityPage.jsx
// ONLY UI UPDATED

return (
  <div className="min-h-screen bg-[#0b0d14] flex">

    <NavSidebar />

    <div className="flex-1 overflow-y-auto">

      <PageHeader
        heading="Security"
        description="Update your account password"
      />

      <div className="p-8 flex items-center justify-center">

        <form
          onSubmit={handlePasswordUpdate}
          className="w-full max-w-2xl bg-[#151822] border border-white/5 rounded-[32px] p-10 relative overflow-hidden"
        >

          <div className="absolute top-0 right-0 w-72 h-72 bg-orange-500/10 blur-[120px] rounded-full"></div>

          <div className="relative z-10">

            <div className="mb-8">
              <h2 className="text-3xl font-black text-white">
                Change Password
              </h2>

              <p className="text-gray-500 mt-2">
                Secure your account with a strong password
              </p>
            </div>

            <div className="space-y-5">

              <div>
                <label className="text-sm text-gray-400 mb-2 block">
                  Current Password
                </label>

                <input
                  type="password"
                  placeholder="••••••••"
                  className="w-full bg-[#1d2232] border border-white/10 rounded-2xl px-5 py-4 text-white outline-none focus:border-orange-500 transition"
                />
              </div>

              <div>
                <label className="text-sm text-gray-400 mb-2 block">
                  New Password
                </label>

                <input
                  type="password"
                  placeholder="••••••••"
                  className="w-full bg-[#1d2232] border border-white/10 rounded-2xl px-5 py-4 text-white outline-none focus:border-orange-500 transition"
                />
              </div>

              <div>
                <label className="text-sm text-gray-400 mb-2 block">
                  Confirm Password
                </label>

                <input
                  type="password"
                  placeholder="••••••••"
                  className="w-full bg-[#1d2232] border border-white/10 rounded-2xl px-5 py-4 text-white outline-none focus:border-orange-500 transition"
                />
              </div>
            </div>

            <button
              type="submit"
              className="mt-8 w-full bg-gradient-to-r from-orange-500 to-red-500 hover:opacity-90 transition py-4 rounded-2xl font-bold text-white"
            >
              Update Password
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
);

}
