import { useEffect, useState } from "react";
import AppwriteTablesDB from "@/src/Appwrite/TableDB.services";
import AppwriteStorage from "@/src/Appwrite/Storage.Services";
import {
  APPWRITE_USERPROFILES_TABLE_ID,
  APPWRITE_KISAN_MITRA_IMAGES_BUCKET_ID,
} from "@/src/Utils/Appwrite/constants";
import { Query } from "appwrite";
import { Skeleton } from "@/components/ui/skeleton";
import toast from "react-hot-toast";

const roles = ["ALL", "FARMER", "AGRI_EXPERT", "CUSTOMER"];

const ManageUsers = () => {
  const [users, setUsers] = useState([]);
  const [activeRole, setActiveRole] = useState("ALL");
  const [loading, setLoading] = useState(true);
  const [selectedUser, setSelectedUser] = useState(null);

  useEffect(() => {
    let cancelled = false;
    const appwriteTablesDB = new AppwriteTablesDB();

    const fetchUsers = async () => {
      try {
        setLoading(true);

        const queries =
          activeRole === "ALL" ? [] : [Query.equal("role", activeRole)];

        const result = await appwriteTablesDB.listRows(
          APPWRITE_USERPROFILES_TABLE_ID,
          queries
        );

        if (!cancelled) {
          setUsers(result.rows || []);
        }
      } catch (error) {
        console.error("Failed to fetch users", error);
        if (!cancelled) toast.error("Failed to fetch users");
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    fetchUsers();
    return () => {
      cancelled = true;
    };
  }, [activeRole]);

  return (
    <div className="p-6 space-y-6">
      <div>
        <h2 className="text-2xl font-semibold">👥 Manage Users</h2>
        <p className="text-gray-600">
          View and manage farmers, customers, and agri experts
        </p>
      </div>

      {/* Role Filters */}
      <div className="flex flex-wrap gap-2">
        {roles.map((role) => (
          <button
            key={role}
            onClick={() => setActiveRole(role)}
            className={`px-4 py-2 rounded-full text-sm border transition ${
              activeRole === role
                ? "bg-emerald-600 text-white border-emerald-600"
                : "bg-white hover:bg-emerald-50"
            }`}
          >
            {role.replace("_", " ")}
          </button>
        ))}
      </div>

      {/* Users Table */}
      {loading ? (
        <div className="space-y-4">
          <div className="bg-white rounded-xl border shadow-sm overflow-hidden">
            <div className="grid grid-cols-4 gap-4 px-6 py-4 bg-gray-50">
              <Skeleton className="h-4 w-20" />
              <Skeleton className="h-4 w-28" />
              <Skeleton className="h-4 w-16" />
              <Skeleton className="h-4 w-16" />
            </div>

            {Array.from({ length: 5 }).map((_, i) => (
              <div
                key={i}
                className="grid grid-cols-4 gap-4 px-6 py-4 border-t"
              >
                <Skeleton className="h-4 w-24" />
                <Skeleton className="h-4 w-40" />
                <Skeleton className="h-6 w-24 rounded-full" />
                <Skeleton className="h-4 w-16" />
              </div>
            ))}
          </div>
        </div>
      ) : users.length === 0 ? (
        <p className="text-gray-500">No users found.</p>
      ) : (
        <div className="overflow-x-auto bg-white border rounded-lg">
          <table className="min-w-full text-sm">
            <thead className="bg-gray-100">
              <tr>
                <th className="p-3 text-left">Name</th>
                <th className="p-3 text-left">Email</th>
                <th className="p-3 text-left">Role</th>
                <th className="p-3 text-left">Actions</th>
              </tr>
            </thead>

            <tbody>
              {users.map((user) => (
                <tr key={user.$id} className="border-t hover:bg-gray-50">
                  <td className="p-3 font-medium">{user.fullName}</td>
                  <td className="p-3 text-gray-600">{user.email}</td>
                  <td className="p-3">
                    <span className="px-2 py-1 rounded text-xs bg-emerald-100 text-emerald-700">
                      {(user.role || "USER").replace("_", " ")}
                    </span>
                  </td>
                  <td className="p-3">
                    <button
                      onClick={() => setSelectedUser(user)}
                      className="text-emerald-600 hover:underline font-medium"
                    >
                      View
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* User Details Modal */}
      {selectedUser && (
        <div
          className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedUser(null)}
        >
          <div
            className="bg-white rounded-2xl shadow-xl max-w-md w-full p-6 relative space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedUser(null)}
              className="absolute top-4 right-4 text-gray-500 hover:text-black"
            >
              ✕
            </button>

            <div className="flex items-center gap-4">
              {selectedUser.imageId && APPWRITE_KISAN_MITRA_IMAGES_BUCKET_ID ? (
                <img
                  src={AppwriteStorage.getFileView(
                    APPWRITE_KISAN_MITRA_IMAGES_BUCKET_ID,
                    selectedUser.imageId
                  )}
                  alt={selectedUser.fullName}
                  className="h-16 w-16 rounded-full object-cover border-2 border-emerald-500"
                />
              ) : (
                <div className="h-16 w-16 rounded-full bg-emerald-600 text-white flex items-center justify-center text-xl font-bold">
                  {selectedUser.fullName?.charAt(0)?.toUpperCase() || "U"}
                </div>
              )}

              <div>
                <h3 className="text-lg font-bold text-gray-800">
                  {selectedUser.fullName}
                </h3>
                <p className="text-sm text-gray-500">{selectedUser.email}</p>
                <span className="inline-block mt-1 px-2.5 py-0.5 rounded-full text-xs bg-emerald-100 text-emerald-700 font-medium">
                  {(selectedUser.role || "USER").replace("_", " ")}
                </span>
              </div>
            </div>

            <div className="space-y-2 text-sm border-t pt-4">
              {selectedUser.location && (
                <p>
                  <strong>Location:</strong> {selectedUser.location}
                </p>
              )}
              {selectedUser.landSize && (
                <p>
                  <strong>Land Size:</strong> {selectedUser.landSize}
                </p>
              )}
              {selectedUser.crops && (
                <p>
                  <strong>Crops:</strong> {selectedUser.crops}
                </p>
              )}
              {selectedUser.address && (
                <p>
                  <strong>Address:</strong> {selectedUser.address}
                </p>
              )}
              {selectedUser.phone && (
                <p>
                  <strong>Phone:</strong> {selectedUser.phone}
                </p>
              )}
              {selectedUser.qualification && (
                <p>
                  <strong>Qualification:</strong> {selectedUser.qualification}
                </p>
              )}
              {selectedUser.specialization && (
                <p>
                  <strong>Specialization:</strong> {selectedUser.specialization}
                </p>
              )}
              {selectedUser.experience && (
                <p>
                  <strong>Experience:</strong> {selectedUser.experience} years
                </p>
              )}
              <p className="text-xs text-gray-400">
                User ID: {selectedUser.userId}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ManageUsers;
