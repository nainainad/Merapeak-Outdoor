import React, {
  createContext,
  useContext,
  useState,
  useEffect,
} from "react";
import type { ReactNode } from "react";
import { useNavigate } from "react-router-dom";
import api, {
  getDashboardData,
  getBestSellerProducts,
} from "../../api/axios";
import {
  getNotifications,
  getUnreadCount,
  markAsRead,
} from "../../api/notifikasi";
import type { Notifikasi } from "../../api/notifikasi";

interface AdminUser {
  id: string;
  username: string;
  name: string;
  role: string;
  loginTime: string;
}

interface ProfileData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  gender:
    | "male"
    | "female";
  id: string;
  address: string;
}

interface DashboardStats {
  totalProducts: number;
  activeRentals: number;
  totalCustomers: number;
  pendingOrders: number;
  totalOrders: number;
}

interface DashboardContextType {
  user: AdminUser | null;
  profileData: ProfileData;
  dashboardStats: DashboardStats;
  unreadCount: number;
  notifications: Notifikasi[];
  showNotificationDropdown: boolean;
  setShowNotificationDropdown: (
    value: boolean
  ) => void;
  handleNotificationClick: (
    notif: Notifikasi
  ) => Promise<void>;
  handleLogout: () => void;
  isLoading: boolean;
  isEditingProfile: boolean;
  setIsEditingProfile: (
    value: boolean
  ) => void;
  isUpdatingProfile: boolean;
  editingProfileData: ProfileData;
  setEditingProfileData: (
    data: ProfileData
  ) => void;
  handleSaveProfile: () => Promise<void>;
  handleEditProfile: () => void;
  handleCancelEdit: () => void;
  bestSellerProducts: any[];
}

const DashboardContext =
  createContext<
    | DashboardContextType
    | undefined
  >(undefined);

export const useDashboard =
  () => {
    const context =
      useContext(
        DashboardContext
      );
    if (
      context ===
      undefined
    ) {
      throw new Error(
        "useDashboard must be used within a DashboardProvider"
      );
    }
    return context;
  };

interface DashboardProviderProps {
  children: ReactNode;
}

export const DashboardProvider: React.FC<
  DashboardProviderProps
> = ({ children }) => {
  const navigate =
    useNavigate();
  const [
    unreadCount,
    setUnreadCount,
  ] = useState(0);
  const [
    notifications,
    setNotifications,
  ] = useState<
    Notifikasi[]
  >([]);
  const [
    showNotificationDropdown,
    setShowNotificationDropdown,
  ] = useState(false);
  const token =
    localStorage.getItem(
      "adminToken"
    ) ||
    localStorage.getItem(
      "token"
    );
  const [
    user,
    setUser,
  ] =
    useState<AdminUser | null>(
      null
    );
  const [
    isLoading,
    setIsLoading,
  ] = useState(true);
  const [
    isEditingProfile,
    setIsEditingProfile,
  ] = useState(false);
  const [
    isUpdatingProfile,
    setIsUpdatingProfile,
  ] = useState(false);
  const [
    profileData,
    setProfileData,
  ] =
    useState<ProfileData>(
      {
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        gender: "male",
        id: "",
        address: "",
      }
    );
  const [
    editingProfileData,
    setEditingProfileData,
  ] =
    useState<ProfileData>(
      { ...profileData }
    );
  const [
    dashboardStats,
    setDashboardStats,
  ] =
    useState<DashboardStats>(
      {
        totalProducts: 0,
        activeRentals: 0,
        totalCustomers: 0,
        pendingOrders: 0,
        totalOrders: 0,
      }
    );
  const [
    bestSellerProducts,
    setBestSellerProducts,
  ] = useState<any[]>(
    []
  );
  const [
    isLoadingProducts,
    setIsLoadingProducts,
  ] = useState(false);

  const fetchNotifications =
    async () => {
      try {
        if (!token)
          return;
        const unread =
          await getUnreadCount(
            token
          );
        setUnreadCount(
          unread
        );

        const notifList =
          await getNotifications(
            token
          );
        setNotifications(
          notifList
        );
      } catch (err) {
        console.error(
          "Gagal ambil notifikasi:",
          err
        );
      }
    };

  const handleNotificationClick =
    async (
      notif: Notifikasi
    ) => {
      try {
        if (!token)
          return;
        await markAsRead(
          notif.id,
          token
        );
        await fetchNotifications();

        // Navigate to orders page with penyewaanId if available
        if (
          notif.penyewaanId
        ) {
          navigate(
            `/admin/orders?penyewaanId=${notif.penyewaanId}`
          );
        } else {
          navigate(
            "/admin/orders"
          );
        }

        // Close notification dropdown
        setShowNotificationDropdown(
          false
        );
      } catch (err) {
        console.error(
          "Gagal mark as read:",
          err
        );
      }
    };

  useEffect(() => {
    fetchNotifications();
    const interval =
      setInterval(
        fetchNotifications,
        10000
      );
    return () =>
      clearInterval(
        interval
      );
  }, [token]);

  useEffect(() => {
    const handleClickOutside =
      (
        event: MouseEvent
      ) => {
        const target =
          event.target as Element;
        if (
          showNotificationDropdown &&
          !target.closest(
            ".notification-dropdown"
          )
        ) {
          setShowNotificationDropdown(
            false
          );
        }
      };

    document.addEventListener(
      "mousedown",
      handleClickOutside
    );
    return () =>
      document.removeEventListener(
        "mousedown",
        handleClickOutside
      );
  }, [
    showNotificationDropdown,
  ]);

  useEffect(() => {
    console.log(
      "Unread notifications count:",
      unreadCount
    );
  }, [unreadCount]);

  useEffect(() => {
    const token =
      localStorage.getItem(
        "adminToken"
      );
    const userData =
      localStorage.getItem(
        "adminUser"
      );

    console.log(
      "Token:",
      token
    );
    console.log(
      "UserData:",
      userData
    );
    console.log(
      "UserData type:",
      typeof userData
    );

    if (
      !token ||
      !userData ||
      userData ===
        "undefined" ||
      userData === null
    ) {
      console.log(
        "Redirecting to login - missing or invalid auth data"
      );
      navigate(
        "/admin"
      );
      setIsLoading(
        false
      );
      return;
    }

    try {
      const parsedUser =
        JSON.parse(
          userData
        );
      console.log(
        "Parsed user:",
        parsedUser
      );
      setUser(
        parsedUser
      );

      fetchDashboardStats(
        token
      );
      fetchProfileData(
        token
      );
      fetchBestSellerProducts(
        token
      );
    } catch (error) {
      console.error(
        "Error parsing user data:",
        error
      );
      console.error(
        "Raw userData:",
        userData
      );
      localStorage.removeItem(
        "adminToken"
      );
      localStorage.removeItem(
        "adminUser"
      );
      navigate(
        "/admin"
      );
    } finally {
      setIsLoading(
        false
      );
    }
  }, [navigate]);

  const fetchDashboardStats =
    async (
      token: string
    ) => {
      try {
        const stats =
          (await getDashboardData(
            token
          )) as DashboardStats;
        setDashboardStats(
          stats
        );
      } catch (error) {
        console.error(
          "Error fetching dashboard stats:",
          error
        );
      }
    };

  const fetchProfileData =
    async (
      token: string
    ) => {
      try {
        api.defaults.headers.common[
          "Authorization"
        ] = `Bearer ${token}`;
        const response =
          await api.get(
            "/admin/profile"
          );
        const profile =
          response.data as {
            adminId: number;
            nama: string;
            email: string;
            firstName?: string;
            lastName?: string;
            phone?: string;
            gender?: string;
            address?: string;
            role: string;
          };

        setProfileData({
          firstName:
            profile.firstName ??
            profile.nama ??
            "",
          lastName:
            profile.lastName ??
            "",
          email:
            profile.email,
          phone:
            profile.phone ??
            "",
          gender:
            (profile.gender as
              | "male"
              | "female") ??
            "male",
          id: profile.adminId.toString(),
          address:
            profile.address ??
            "",
        });
      } catch (error) {
        console.error(
          "Error fetching profile data:",
          error
        );
      }
    };

  const fetchBestSellerProducts =
    async (
      token: string
    ) => {
      try {
        setIsLoadingProducts(
          true
        );
        const products =
          (await getBestSellerProducts(
            token
          )) as any[];

        const mappedProducts =
          products.map(
            (
              product: any
            ) => ({
              name: product.name,
              sales: product.sales,
              image:
                product.image && product.image !== '📦'
                  ? `http://localhost:3000/uploads/${product.image}`
                  : "🏕️",
            })
          );

        setBestSellerProducts(
          mappedProducts
        );
      } catch (error) {
        console.error(
          "Error fetching best seller products:",
          error
        );
        setBestSellerProducts(
          [
            {
              name: "Camping Tent",
              sales: 161,
              image:
                "🏕️",
            },
            {
              name: "Portable Stove",
              sales: 150,
              image:
                "🔥",
            },
            {
              name: "Sleeping Bag",
              sales: 142,
              image:
                "🛌",
            },
          ]
        );
      } finally {
        setIsLoadingProducts(
          false
        );
      }
    };

  const handleLogout =
    () => {
      localStorage.removeItem(
        "adminToken"
      );
      localStorage.removeItem(
        "adminUser"
      );
      localStorage.clear();
      window.dispatchEvent(
        new Event(
          "authChange"
        )
      );
      setUser(null);
      setIsLoading(
        false
      );
      navigate(
        "/admin",
        {
          replace: true,
        }
      );
    };

  const handleEditProfile =
    () => {
      setEditingProfileData(
        {
          ...profileData,
        }
      );
      setIsEditingProfile(
        true
      );
    };

  const handleSaveProfile =
    async () => {
      const token =
        localStorage.getItem(
          "adminToken"
        );
      if (!token) {
        alert(
          "Authentication token not found. Please login again."
        );
        return;
      }

      setIsUpdatingProfile(
        true
      );

      try {
        const updateData =
          {
            firstName:
              editingProfileData.firstName,
            lastName:
              editingProfileData.lastName,
            email:
              editingProfileData.email,
            phone:
              editingProfileData.phone,
            gender:
              editingProfileData.gender,
            address:
              editingProfileData.address,
          };

        api.defaults.headers.common[
          "Authorization"
        ] = `Bearer ${token}`;
        const response =
          await api.patch(
            "/admin/profile",
            updateData
          );

        const updatedProfile =
          response.data as {
            adminId: number;
            nama: string;
            email: string;
            firstName?: string;
            lastName?: string;
            phone?: string;
            gender?: string;
            address?: string;
            role: string;
          };
        setProfileData({
          firstName:
            updatedProfile.firstName ??
            updatedProfile.nama ??
            "",
          lastName:
            updatedProfile.lastName ??
            "",
          email:
            updatedProfile.email,
          phone:
            updatedProfile.phone ??
            "",
          gender:
            (updatedProfile.gender as
              | "male"
              | "female") ??
            "male",
          id: updatedProfile.adminId.toString(),
          address:
            updatedProfile.address ??
            "",
        });

        if (user) {
          const updatedUser =
            {
              ...user,
              name: `${
                updatedProfile.firstName ??
                ""
              } ${
                updatedProfile.lastName ??
                ""
              }`.trim(),
            };
          setUser(
            updatedUser
          );
          localStorage.setItem(
            "adminUser",
            JSON.stringify(
              updatedUser
            )
          );
        }

        setIsEditingProfile(
          false
        );
        alert(
          "Profile berhasil diupdate!"
        );
      } catch (error: any) {
        console.error(
          "Error updating profile:",
          error
        );
        const errorMessage =
          error.response
            ?.data
            ?.message ||
          "Gagal mengupdate profile. Silakan coba lagi.";
        alert(
          errorMessage
        );
      } finally {
        setIsUpdatingProfile(
          false
        );
      }
    };

  const handleCancelEdit =
    () => {
      setEditingProfileData(
        {
          ...profileData,
        }
      );
      setIsEditingProfile(
        false
      );
    };

  const value: DashboardContextType =
    {
      user,
      profileData,
      dashboardStats,
      unreadCount,
      notifications,
      showNotificationDropdown,
      setShowNotificationDropdown,
      handleNotificationClick,
      handleLogout,
      isLoading,
      isEditingProfile,
      setIsEditingProfile,
      isUpdatingProfile,
      editingProfileData,
      setEditingProfileData,
      handleSaveProfile,
      handleEditProfile,
      handleCancelEdit,
      bestSellerProducts,
    };

  return (
    <DashboardContext.Provider
      value={value}
    >
      {children}
    </DashboardContext.Provider>
  );
};
