import React from "react";
import { Edit, Save, X, User, Mail, Phone, MapPin } from "lucide-react";
import Sidebar from "../components/common/Sidebar";
import Header from "../components/common/Header";
import { DashboardProvider, useDashboard } from "../components/dashboard/DashboardContext";

const ProfileContent: React.FC = () => {
  const {
    profileData,
    isEditingProfile,
    isUpdatingProfile,
    editingProfileData,
    setEditingProfileData,
    handleSaveProfile,
    handleEditProfile,
    handleCancelEdit,
  } = useDashboard();

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      {/* Header Section */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900">Profile</h2>
        <p className="text-gray-600 mt-1">
          Kelola informasi akun dan preferensi Anda.
        </p>
      </div>

      {/* Card → dibuat full width */}
      <div className="w-full bg-white rounded-xl shadow p-6">
        {/* Card Header */}
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-lg font-semibold text-gray-900">
            Profile Admin
          </h3>

          {!isEditingProfile ? (
            <button
              onClick={handleEditProfile}
              className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              <Edit className="w-4 h-4" />
              <span>Edit Profile</span>
            </button>
          ) : (
            <div className="flex space-x-2">
              <button
                onClick={handleSaveProfile}
                disabled={isUpdatingProfile}
                className="flex items-center space-x-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors disabled:opacity-50"
              >
                <Save className="w-4 h-4" />
                <span>{isUpdatingProfile ? "Saving..." : "Save"}</span>
              </button>
              <button
                onClick={handleCancelEdit}
                className="flex items-center space-x-2 px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
              >
                <X className="w-4 h-4" />
                <span>Cancel</span>
              </button>
            </div>
          )}
        </div>

        {/* Form Fields */}
        <div className="space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* First Name */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Nama depan <span className="text-red-500">*</span>
              </label>
              {isEditingProfile ? (
                <input
                  type="text"
                  value={editingProfileData.firstName}
                  onChange={(e) =>
                    setEditingProfileData({
                      ...editingProfileData,
                      firstName: e.target.value,
                    })
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              ) : (
                <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                  <User className="w-5 h-5 text-gray-400" />
                  <span className="text-gray-900">
                    {profileData.firstName || "Not set"}
                  </span>
                </div>
              )}
            </div>

            {/* Last Name */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Nama Belakang <span className="text-red-500">*</span>
              </label>
              {isEditingProfile ? (
                <input
                  type="text"
                  value={editingProfileData.lastName}
                  onChange={(e) =>
                    setEditingProfileData({
                      ...editingProfileData,
                      lastName: e.target.value,
                    })
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              ) : (
                <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                  <User className="w-5 h-5 text-gray-400" />
                  <span className="text-gray-900">
                    {profileData.lastName || "Not set"}
                  </span>
                </div>
              )}
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Email
              </label>
              {isEditingProfile ? (
                <input
                  type="email"
                  value={editingProfileData.email}
                  onChange={(e) =>
                    setEditingProfileData({
                      ...editingProfileData,
                      email: e.target.value,
                    })
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              ) : (
                <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                  <Mail className="w-5 h-5 text-gray-400" />
                  <span className="text-gray-900">
                    {profileData.email || "Not set"}
                  </span>
                </div>
              )}
            </div>

            {/* Phone */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                No telfon
              </label>
              {isEditingProfile ? (
                <input
                  type="tel"
                  value={editingProfileData.phone}
                  onChange={(e) =>
                    setEditingProfileData({
                      ...editingProfileData,
                      phone: e.target.value,
                    })
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              ) : (
                <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                  <Phone className="w-5 h-5 text-gray-400" />
                  <span className="text-gray-900">
                    {profileData.phone || "Not set"}
                  </span>
                </div>
              )}
            </div>

            {/* Gender */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Jenis kelamin
              </label>
              {isEditingProfile ? (
                <div className="flex space-x-6">
                  <label className="flex items-center">
                    <input
                      type="radio"
                      name="gender"
                      value="male"
                      checked={editingProfileData.gender === "male"}
                      onChange={() =>
                        setEditingProfileData({
                          ...editingProfileData,
                          gender: "male",
                        })
                      }
                      className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 focus:ring-blue-500"
                    />
                    <span className="ml-2 text-gray-900">Male</span>
                  </label>
                  <label className="flex items-center">
                    <input
                      type="radio"
                      name="gender"
                      value="female"
                      checked={editingProfileData.gender === "female"}
                      onChange={() =>
                        setEditingProfileData({
                          ...editingProfileData,
                          gender: "female",
                        })
                      }
                      className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 focus:ring-blue-500"
                    />
                    <span className="ml-2 text-gray-900">Female</span>
                  </label>
                </div>
              ) : (
                <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                  <User className="w-5 h-5 text-gray-400" />
                  <span className="text-gray-900 capitalize">
                    {profileData.gender || "Not set"}
                  </span>
                </div>
              )}
            </div>

            {/* ID */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                ID
              </label>
              <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                <User className="w-5 h-5 text-gray-400" />
                <span className="text-gray-900">
                  {profileData.id || "Not set"}
                </span>
              </div>
            </div>
          </div>

          {/* Address */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Alamat
            </label>
            {isEditingProfile ? (
              <textarea
                value={editingProfileData.address}
                onChange={(e) =>
                  setEditingProfileData({
                    ...editingProfileData,
                    address: e.target.value,
                  })
                }
                rows={3}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
              />
            ) : (
              <div className="flex items-start space-x-3 p-3 bg-gray-50 rounded-lg">
                <MapPin className="w-5 h-5 text-gray-400 mt-1" />
                <span className="text-gray-900">
                  {profileData.address || "Not set"}
                </span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

const ProfilePage: React.FC = () => {
  return (
    <DashboardProvider>
      <div className="flex h-screen bg-gray-100">
        <Sidebar />
        <div className="flex-1 flex flex-col overflow-hidden">
          <Header />
          <main className="flex-1 overflow-y-auto">
            <ProfileContent />
          </main>
        </div>
      </div>
    </DashboardProvider>
  );
};

export default ProfilePage;
