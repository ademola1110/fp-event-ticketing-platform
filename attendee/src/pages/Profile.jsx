import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useNotification } from "../context/NotificationContext";
import { updateProfile as updateProfileApi, changePassword as changePasswordApi } from "../services/authService";

const Profile = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { showNotification } = useNotification();

  const [activeTab, setActiveTab] = useState("info");

  const [profileData, setProfileData] = useState({
    firstName: user?.firstName || "",
    lastName: user?.lastName || "",
    phone: user?.phone || "",
  });

  const [passwordData, setPasswordData] = useState({
    currentPassword: "",
    newPassword: "",
    confirmNewPassword: "",
  });

  const [profileErrors, setProfileErrors] = useState({});
  const [passwordErrors, setPasswordErrors] = useState({});
  const [profileLoading, setProfileLoading] = useState(false);
  const [passwordLoading, setPasswordLoading] = useState(false);

  const validateProfile = () => {
    const errors = {};

    if (!profileData.firstName.trim()) {
      errors.firstName = "First name is required.";
    }

    if (!profileData.lastName.trim()) {
      errors.lastName = "Last name is required.";
    }

    if (profileData.phone && profileData.phone.length !== 11) {
      errors.phone = "Phone number must be exactly 11 digits.";
    }

    setProfileErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const validatePassword = () => {
    const errors = {};

    if (!passwordData.currentPassword) {
      errors.currentPassword = "Current password is required.";
    }

    if (passwordData.newPassword.length < 9) {
      errors.newPassword = "New password must be at least 9 characters.";
    }

    if (passwordData.newPassword !== passwordData.confirmNewPassword) {
      errors.confirmNewPassword = "New passwords do not match.";
    }

    setPasswordErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handlePasswordChange = (e) => {
    const { name, value } = e.target;

    setPasswordData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setPasswordErrors((prev) => ({
      ...prev,
      [name]: "",
    }));
  };

  const handleProfileChange = (e) => {
    const { name, value } = e.target;

    setProfileData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setProfileErrors((prev) => ({
      ...prev,
      [name]: "",
    }));
  };

  const handleProfileUpdate = async (e) => {
    e.preventDefault();

    if (!validateProfile()) return;

    setProfileLoading(true);

    try {
      const response = await updateProfileApi(profileData);

      localStorage.setItem("user", JSON.stringify(response.user));

      showNotification(response.message);

      setTimeout(() => {
        switch (user.role) {
          case "admin":
            navigate("/admin-dashboard");
            break;

          case "organizer":
            navigate("/organizer-dashboard");
            break;

          case "attendee":
            navigate("/attendee-dashboard");
            break;

          default:
            navigate("/");
        }
      }, 1000);
    } catch (error) {
      console.error("Profile update error:", error);

      showNotification(
        error.response?.data?.message || "Profile update failed.",
        "error",
      );
    } finally {
      setProfileLoading(false);
    }
  };

  const handlePasswordUpdate = async (e) => {
    e.preventDefault();

    if (!validatePassword()) return;

    setPasswordLoading(true);

    try {
      const data = await changePasswordApi({
        currentPassword: passwordData.currentPassword,
        newPassword: passwordData.newPassword,
      });

      showNotification(data.message);

      setPasswordData({
        currentPassword: "",
        newPassword: "",
        confirmNewPassword: "",
      });
    } catch (error) {
      showNotification(
        error.response?.data?.message || "Password change failed.",
        "error",
      );
    } finally {
      setPasswordLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-4">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-3xl font-bold text-blue-700">Profile Settings</h1>

        <p className="text-gray-500 mt-2">
          Manage your account information and security settings.
        </p>

        <div className="mt-8 bg-white rounded-xl shadow-md overflow-hidden">
          <div className="flex border-b">
            <button
              type="button"
              onClick={() => setActiveTab("info")}
              className={`flex-1 py-4 text-center font-semibold transition duration-200 ${
                activeTab === "info"
                  ? "text-blue-700 border-b-2 border-blue-700"
                  : "text-gray-500 hover:text-gray-700"
              }`}
            >
              Personal Info
            </button>

            <button
              type="button"
              onClick={() => setActiveTab("password")}
              className={`flex-1 py-4 text-center font-semibold transition duration-200 ${
                activeTab === "password"
                  ? "text-blue-700 border-b-2 border-blue-700"
                  : "text-gray-500 hover:text-gray-700"
              }`}
            >
              Change Password
            </button>
          </div>

          <div className="p-8">
            {activeTab === "info" ? (
              <form onSubmit={handleProfileUpdate} className="space-y-5">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block mb-2 font-medium">
                      First Name
                    </label>

                    <input
                      type="text"
                      name="firstName"
                      value={profileData.firstName}
                      onChange={handleProfileChange}
                      className={`w-full border rounded-lg px-4 py-3 outline-none focus:ring-2 ${
                        profileErrors.firstName
                          ? "border-red-500 focus:ring-red-500"
                          : "border-gray-300 focus:ring-blue-600"
                      }`}
                    />

                    {profileErrors.firstName && (
                      <p className="text-red-500 text-sm mt-1">
                        {profileErrors.firstName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block mb-2 font-medium">
                      Last Name
                    </label>

                    <input
                      type="text"
                      name="lastName"
                      value={profileData.lastName}
                      onChange={handleProfileChange}
                      className={`w-full border rounded-lg px-4 py-3 outline-none focus:ring-2 ${
                        profileErrors.lastName
                          ? "border-red-500 focus:ring-red-500"
                          : "border-gray-300 focus:ring-blue-600"
                      }`}
                    />

                    {profileErrors.lastName && (
                      <p className="text-red-500 text-sm mt-1">
                        {profileErrors.lastName}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label className="block mb-2 font-medium">Email</label>

                  <input
                    type="email"
                    value={user?.email || ""}
                    disabled
                    className="w-full border rounded-lg px-4 py-3 bg-gray-100 text-gray-500 outline-none"
                  />

                  <p className="text-xs text-gray-400 mt-1">
                    Email cannot be changed.
                  </p>
                </div>

                <div>
                  <label className="block mb-2 font-medium">Phone Number</label>

                  <input
                    type="text"
                    name="phone"
                    value={profileData.phone}
                    onChange={handleProfileChange}
                    maxLength={11}
                    inputMode="numeric"
                    className={`w-full border rounded-lg px-4 py-3 outline-none focus:ring-2 ${
                      profileErrors.phone
                        ? "border-red-500 focus:ring-red-500"
                        : "border-gray-300 focus:ring-blue-600"
                    }`}
                  />

                  {profileErrors.phone && (
                    <p className="text-red-500 text-sm mt-1">
                      {profileErrors.phone}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block mb-2 font-medium">Role</label>

                  <input
                    type="text"
                    value={user?.role || ""}
                    disabled
                    className="w-full border rounded-lg px-4 py-3 bg-gray-100 text-gray-500 outline-none capitalize"
                  />
                </div>

                <button
                  type="submit"
                  disabled={profileLoading}
                  className={`w-full py-3 rounded-lg text-white transition ${
                    profileLoading
                      ? "bg-gray-400 cursor-not-allowed"
                      : "bg-blue-700 hover:bg-blue-800"
                  }`}
                >
                  {profileLoading ? "Saving..." : "Save Changes"}
                </button>
              </form>
            ) : (
              <form onSubmit={handlePasswordUpdate} className="space-y-5">
                <div>
                  <label className="block mb-2 font-medium">
                    Current Password
                  </label>

                  <input
                    type="password"
                    name="currentPassword"
                    value={passwordData.currentPassword}
                    onChange={handlePasswordChange}
                    className={`w-full border rounded-lg px-4 py-3 outline-none focus:ring-2 ${
                      passwordErrors.currentPassword
                        ? "border-red-500 focus:ring-red-500"
                        : "border-gray-300 focus:ring-blue-600"
                    }`}
                  />

                  {passwordErrors.currentPassword && (
                    <p className="text-red-500 text-sm mt-1">
                      {passwordErrors.currentPassword}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block mb-2 font-medium">
                    New Password
                  </label>

                  <input
                    type="password"
                    name="newPassword"
                    value={passwordData.newPassword}
                    onChange={handlePasswordChange}
                    className={`w-full border rounded-lg px-4 py-3 outline-none focus:ring-2 ${
                      passwordErrors.newPassword
                        ? "border-red-500 focus:ring-red-500"
                        : "border-gray-300 focus:ring-blue-600"
                    }`}
                  />

                  {passwordErrors.newPassword && (
                    <p className="text-red-500 text-sm mt-1">
                      {passwordErrors.newPassword}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block mb-2 font-medium">
                    Confirm New Password
                  </label>

                  <input
                    type="password"
                    name="confirmNewPassword"
                    value={passwordData.confirmNewPassword}
                    onChange={handlePasswordChange}
                    className={`w-full border rounded-lg px-4 py-3 outline-none focus:ring-2 ${
                      passwordErrors.confirmNewPassword
                        ? "border-red-500 focus:ring-red-500"
                        : "border-gray-300 focus:ring-blue-600"
                    }`}
                  />

                  {passwordErrors.confirmNewPassword && (
                    <p className="text-red-500 text-sm mt-1">
                      {passwordErrors.confirmNewPassword}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={passwordLoading}
                  className={`w-full py-3 rounded-lg text-white transition ${
                    passwordLoading
                      ? "bg-gray-400 cursor-not-allowed"
                      : "bg-blue-700 hover:bg-blue-800"
                  }`}
                >
                  {passwordLoading ? "Updating..." : "Change Password"}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;