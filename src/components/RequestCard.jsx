import AppwriteStorage from "@/src/Appwrite/Storage.Services";
import { APPWRITE_KISAN_MITRA_IMAGES_BUCKET_ID } from "../Utils/Appwrite/constants";

const RequestCard = ({
  farmerId,
  farmerName,
  issue,
  imageIds = [],
  audioId = null,
  onAccept,
  onReject,
}) => {
  const audioUrl =
    audioId && APPWRITE_KISAN_MITRA_IMAGES_BUCKET_ID
      ? AppwriteStorage.getFileView(
          APPWRITE_KISAN_MITRA_IMAGES_BUCKET_ID,
          audioId
        )
      : null;

  return (
    <div className="mt-4 p-4 border rounded-lg bg-gray-50">
      <p>
        <strong>Farmer:</strong> {farmerName || "Farmer"}
      </p>

      <p className="text-xs text-gray-500 mt-0.5">
        <strong>Farmer ID:</strong> {farmerId}
      </p>

      <p className="mt-2">
        <strong>Issue:</strong> {issue}
      </p>

      {/* Images */}
      {imageIds?.length > 0 && APPWRITE_KISAN_MITRA_IMAGES_BUCKET_ID && (
        <div className="mt-3 grid grid-cols-3 gap-2">
          {imageIds.map((fileId) => (
            <img
              key={fileId}
              src={AppwriteStorage.getFileView(
                APPWRITE_KISAN_MITRA_IMAGES_BUCKET_ID,
                fileId
              )}
              alt="Crop issue"
              className="h-24 w-full object-cover rounded border"
            />
          ))}
        </div>
      )}

      {/* Audio */}
      {audioUrl && (
        <div className="mt-4">
          <p className="text-sm font-medium mb-1">
            🎤 Farmer Voice Message:
          </p>
          <audio controls src={audioUrl} className="w-full" />
        </div>
      )}

      {/* Actions */}
      <div className="mt-4 flex gap-2">
        <button
          onClick={onAccept}
          className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg transition"
        >
          Accept
        </button>
        <button
          onClick={onReject}
          className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition"
        >
          Reject
        </button>
      </div>
    </div>
  );
};

export default RequestCard;
