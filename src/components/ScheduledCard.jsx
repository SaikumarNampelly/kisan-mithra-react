import AppwriteStorage from "@/src/Appwrite/Storage.Services";
import { APPWRITE_KISAN_MITRA_IMAGES_BUCKET_ID } from "@/src/Utils/Appwrite/constants.js";

const ScheduledCard = ({
  farmerName,
  participantLabel = "👨‍🌾",
  issue,
  appointmentDate,
  imageIds = [],
  audioId = null,
  onChat,
}) => {
  const audioUrl =
    audioId && APPWRITE_KISAN_MITRA_IMAGES_BUCKET_ID
      ? AppwriteStorage.getFileView(
          APPWRITE_KISAN_MITRA_IMAGES_BUCKET_ID,
          audioId
        )
      : null;

  return (
    <div className="mt-4 p-4 border rounded-xl bg-white shadow-sm hover:shadow-md transition">
      {/* Header */}
      <div className="flex justify-between items-center mb-2">
        <h3 className="text-lg font-semibold text-gray-800">
          {participantLabel} {farmerName || "Participant"}
        </h3>

        <span className="text-sm text-gray-500">
          📅{" "}
          {appointmentDate
            ? new Date(appointmentDate).toLocaleDateString()
            : "Date not set"}
        </span>
      </div>

      {/* Issue */}
      <p className="text-gray-700">
        <strong>Issue:</strong> {issue}
      </p>

      {/* Images */}
      {imageIds?.length > 0 && APPWRITE_KISAN_MITRA_IMAGES_BUCKET_ID && (
        <div className="mt-3 flex gap-2 overflow-x-auto">
          {imageIds.map((fileId) => (
            <img
              key={fileId}
              src={AppwriteStorage.getFileView(
                APPWRITE_KISAN_MITRA_IMAGES_BUCKET_ID,
                fileId
              )}
              alt="Crop issue"
              className="h-20 w-20 object-cover rounded-lg border"
            />
          ))}
        </div>
      )}

      {/* Voice Message */}
      {audioUrl && (
        <div className="mt-3">
          <p className="text-xs font-medium text-gray-500 mb-1">
            🎤 Voice Message:
          </p>
          <audio controls src={audioUrl} className="w-full" />
        </div>
      )}

      {/* Footer */}
      <div className="mt-4 flex items-center justify-between">
        <span className="inline-block px-3 py-1 text-sm rounded-full bg-emerald-100 text-emerald-700">
          Accepted
        </span>

        <button
          onClick={onChat}
          className="px-4 py-2 text-sm bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition"
        >
          💬 Chat
        </button>
      </div>
    </div>
  );
};

export default ScheduledCard;
