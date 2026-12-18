import useAuthStore from "@/store/authStore";
import { useState, useRef } from "react";
import AppwriteStorage from "@/src/Appwrite/Storage.Services";
import {
  APPWRITE_KISAN_MITRA_IMAGES_BUCKET_ID,
  APPWRITE_APPOINTMENTS_TABLE_ID,
  functionId,
} from "@/src/Utils/Appwrite/constants.js";
import toast from "react-hot-toast";
import AppwriteTablesDB from "@/src/Appwrite/TableDB.services";
import { functions } from "@/src/Appwrite/index.js";

const AppointmentCard = ({ doctorId, doctorName = "", onClose }) => {
  const currentUser = useAuthStore((state) => state.currentUser);

  const [issue, setIssue] = useState("");
  const [appointmentDate, setAppointmentDate] = useState("");
  const [images, setImages] = useState([]);
  const [audioBlob, setAudioBlob] = useState(null);
  const [recording, setRecording] = useState(false);
  const [loading, setLoading] = useState(false);
  const [converting, setConverting] = useState(false);

  const mediaRecorderRef = useRef(null);
  const audioChunks = useRef([]);

  const appwriteTablesDB = new AppwriteTablesDB();
  const today = new Date().toISOString().split("T")[0];

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const recorder = new MediaRecorder(stream);
      mediaRecorderRef.current = recorder;

      recorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          audioChunks.current.push(event.data);
        }
      };

      recorder.onstop = async () => {
        const mimeType = recorder.mimeType || "audio/webm";
        const blob = new Blob(audioChunks.current, { type: mimeType });
        audioChunks.current = [];
        setAudioBlob(blob);

        await convertVoiceToText(blob);
      };

      recorder.start();
      setRecording(true);
    } catch {
      toast.error("Microphone permission denied ❌");
    }
  };

  const stopRecording = () => {
    if (
      mediaRecorderRef.current &&
      mediaRecorderRef.current.state !== "inactive"
    ) {
      mediaRecorderRef.current.stop();
      mediaRecorderRef.current.stream
        .getTracks()
        .forEach((track) => track.stop());
    }
    setRecording(false);
  };

  const convertVoiceToText = async (blob) => {
    if (!functionId) {
      toast("Voice recorded. Please describe your issue in text if needed.");
      return;
    }

    try {
      setConverting(true);

      const base64String = await new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.readAsDataURL(blob);
        reader.onloadend = () => {
          const result = reader.result;
          resolve(typeof result === "string" ? result.split(",")[1] : "");
        };
        reader.onerror = reject;
      });

      const execution = await functions.createExecution({
        functionId,
        body: JSON.stringify({ audioBase64: base64String }),
        async: false,
      });

      if (!execution.responseBody) {
        toast.error("Voice transcription unavailable; you can type your issue directly.");
        return;
      }

      const result = JSON.parse(execution.responseBody);

      if (result.success && result.transcriptEnglish) {
        setIssue(result.transcriptEnglish);
        toast.success("Voice converted to text ✅");
      } else {
        toast.error(result.error || "Voice conversion returned no text ❌");
      }
    } catch (err) {
      console.error(err);
      toast.error("AI transcription unavailable right now");
    } finally {
      setConverting(false);
    }
  };

  const handleImageChange = (e) => {
    setImages(Array.from(e.target.files || []));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!issue.trim()) {
      toast.error("Please describe the issue ❌");
      return;
    }

    if (!currentUser?.$id) {
      toast.error("Please log in to book an appointment");
      return;
    }

    try {
      setLoading(true);

      const imageIds = [];
      let audioId = null;

      for (const file of images) {
        const uploaded = await AppwriteStorage.uploadFile(
          APPWRITE_KISAN_MITRA_IMAGES_BUCKET_ID,
          file
        );
        imageIds.push(uploaded.$id);
      }

      if (audioBlob) {
        const ext = audioBlob.type?.includes("wav") ? "wav" : "webm";
        const audioFile = new File([audioBlob], `voice.${ext}`, {
          type: audioBlob.type || "audio/webm",
        });
        const uploaded = await AppwriteStorage.uploadFile(
          APPWRITE_KISAN_MITRA_IMAGES_BUCKET_ID,
          audioFile
        );
        audioId = uploaded.$id;
      }

      await appwriteTablesDB.createRow(APPWRITE_APPOINTMENTS_TABLE_ID, {
        farmerId: currentUser.$id,
        farmerName: currentUser.name,
        doctorId,
        doctorName: doctorName || "",
        issue: issue.trim(),
        appointmentDate,
        imageIds,
        audioId,
        status: "pending",
      });

      toast.success("Appointment requested successfully ✅");
      onClose();
    } catch (err) {
      console.error(err);
      toast.error(err?.message || "Submission failed ❌");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-4 sm:p-6 bg-white rounded-xl">
      <h2 className="text-2xl font-semibold mb-6">
        Book Doctor Appointment{doctorName ? ` — ${doctorName}` : ""}
      </h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        <textarea
          value={issue}
          onChange={(e) => setIssue(e.target.value)}
          rows={4}
          placeholder="Describe crop issue..."
          className="w-full border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
        />

        <input
          type="date"
          min={today}
          value={appointmentDate}
          onChange={(e) => setAppointmentDate(e.target.value)}
          required
          className="w-full border p-2.5 rounded-lg"
        />

        <input
          type="file"
          multiple
          accept="image/*"
          onChange={handleImageChange}
          className="w-full border p-2 rounded-lg"
        />

        <div className="flex flex-col gap-2">
          {!recording ? (
            <button
              type="button"
              onClick={startRecording}
              className="bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg transition"
            >
              🎤 Start Recording
            </button>
          ) : (
            <button
              type="button"
              onClick={stopRecording}
              className="bg-red-600 hover:bg-red-700 text-white py-2 rounded-lg transition"
            >
              ⏹ Stop Recording
            </button>
          )}

          {converting && (
            <p className="text-yellow-600 text-sm">Converting voice...</p>
          )}
        </div>

        <div className="flex gap-3">
          <button
            type="submit"
            disabled={loading || converting}
            className="flex-1 bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white py-3 rounded-lg font-medium transition"
          >
            {loading ? "Submitting..." : "Confirm Booking"}
          </button>

          <button
            type="button"
            onClick={onClose}
            className="flex-1 border rounded-lg py-3 hover:bg-gray-50 transition"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default AppointmentCard;
