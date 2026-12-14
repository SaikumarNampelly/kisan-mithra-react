import { useEffect, useState } from "react";
import useAuthStore from "@/store/authStore";
import Logout from "./Logout";
import { Skeleton } from "@/components/ui/skeleton";
import {
  APPWRITE_KISAN_MITRA_IMAGES_BUCKET_ID,
  APPWRITE_USERPROFILES_TABLE_ID,
} from "../Utils/Appwrite/constants";
import AppwriteStorage from "../Appwrite/Storage.Services";
import AppwriteTablesDB from "../Appwrite/TableDB.services";
import { Query } from "appwrite";

const UserProfile = () => {
  const currentUser = useAuthStore((state) => state.currentUser);
  const [profile, setProfile] = useState(null);
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    if (!currentUser) return;
    let cancelled = false;
    const tablesDB = new AppwriteTablesDB();

    const fetchProfile = async () => {
      try {
        const result = await tablesDB.listRows(
          APPWRITE_USERPROFILES_TABLE_ID,
          [Query.equal("userId", currentUser.$id)]
        );

        if (!cancelled && result.rows.length > 0) {
          setProfile(result.rows[0]);
          setImgFailed(false);
        }
      } catch (error) {
        console.error("Profile fetch error:", error);
      }
    };

    fetchProfile();
    return () => {
      cancelled = true;
    };
  }, [currentUser]);

  if (!currentUser) {
    return (
      <div className="flex items-center justify-center py-6">
        <div className="w-full max-w-md bg-white rounded-3xl shadow-xl p-7 space-y-6">
          <div className="flex items-center gap-4">
            <Skeleton className="h-14 w-14 rounded-full" />
            <div className="space-y-2">
              <Skeleton className="h-5 w-40" />
              <Skeleton className="h-4 w-56" />
            </div>
          </div>

          <div className="space-y-4">
            <Skeleton className="h-10 w-full rounded-xl" />
            <Skeleton className="h-10 w-full rounded-xl" />
            <Skeleton className="h-10 w-full rounded-xl" />
          </div>

          <Skeleton className="h-12 w-full rounded-xl" />
        </div>
      </div>
    );
  }

  const { name, email, prefs, $id } = currentUser;
  const role = prefs?.role || profile?.role || "User";
  const profileImageId = profile?.imageId;

  const extraFields = [
    profile?.location && { label: "Location", value: profile.location },
    profile?.landSize && { label: "Land Size", value: profile.landSize },
    profile?.crops && { label: "Crops", value: profile.crops },
    profile?.address && { label: "Address", value: profile.address },
    profile?.phone && { label: "Phone", value: profile.phone },
    profile?.qualification && {
      label: "Qualification",
      value: profile.qualification,
    },
    profile?.specialization && {
      label: "Specialization",
      value: profile.specialization,
    },
    profile?.experience && {
      label: "Experience",
      value: `${profile.experience} years`,
    },
  ].filter(Boolean);

  return (
    <div className="flex items-center justify-center px-4 py-4">
      <div className="w-full max-w-sm rounded-3xl bg-white shadow-xl border border-emerald-100 p-6">
        <div className="flex flex-col items-center text-center space-y-3">
          {profileImageId && APPWRITE_KISAN_MITRA_IMAGES_BUCKET_ID && !imgFailed ? (
            <div className="h-20 w-20 rounded-full overflow-hidden border-2 border-emerald-600 shadow">
              <img
                src={AppwriteStorage.getFileView(
                  APPWRITE_KISAN_MITRA_IMAGES_BUCKET_ID,
                  profileImageId
                )}
                alt={name}
                onError={() => setImgFailed(true)}
                className="h-full w-full object-cover"
              />
            </div>
          ) : (
            <div className="h-20 w-20 rounded-full bg-emerald-600 text-white flex items-center justify-center text-2xl font-bold shadow">
              {name?.charAt(0).toUpperCase()}
            </div>
          )}

          <div>
            <h2 className="text-lg font-semibold text-gray-800">{name}</h2>
            <p className="text-sm text-gray-500">{email}</p>
          </div>

          <span className="inline-block px-4 py-1 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-700">
            {role.toUpperCase()}
          </span>
        </div>

        <div className="mt-6 space-y-3 text-sm">
          <div className="flex justify-between items-center bg-gray-50 rounded-xl px-4 py-3">
            <span className="text-gray-500">Email</span>
            <span className="font-medium text-gray-800 truncate max-w-[180px]">
              {email}
            </span>
          </div>

          <div className="flex justify-between items-center bg-gray-50 rounded-xl px-4 py-3">
            <span className="text-gray-500">User ID</span>
            <span className="font-medium text-gray-800 truncate max-w-[160px]">
              {$id}
            </span>
          </div>

          {extraFields.map((field) => (
            <div
              key={field.label}
              className="flex justify-between items-center bg-gray-50 rounded-xl px-4 py-3 gap-3"
            >
              <span className="text-gray-500">{field.label}</span>
              <span className="font-medium text-gray-800 text-right truncate max-w-[180px]">
                {field.value}
              </span>
            </div>
          ))}

          <div className="flex justify-between items-center bg-gray-50 rounded-xl px-4 py-3">
            <span className="text-gray-500">Account Status</span>
            <span className="font-semibold text-emerald-600">Active</span>
          </div>
        </div>

        <div className="border-t mt-4">
          <Logout />
        </div>
      </div>
    </div>
  );
};

export default UserProfile;
