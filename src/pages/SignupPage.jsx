import { Button } from "@/components/ui/button";
import CircleButton from "@/components/ui/circle-button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import AppwriteAccount from "../Appwrite/Account.Services";
import AppwriteTablesDB from "../Appwrite/TableDB.services";
import AppwriteStorage from "../Appwrite/Storage.Services";

import {
  APPWRITE_USERPROFILES_TABLE_ID,
  APPWRITE_KISAN_MITRA_IMAGES_BUCKET_ID,
} from "../Utils/Appwrite/constants.js";

import toast from "react-hot-toast";

const VALID_SIGNUP_ROLES = new Set(["FARMER", "CUSTOMER", "AGRI_EXPERT"]);
const appwriteAccount = new AppwriteAccount();
const appwriteTablesDb = new AppwriteTablesDB();

function SignupPage() {
  const navigate = useNavigate();
  const location = useLocation();

  const role = location.state?.role;

  const [fullname, setFullname] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [profileImage, setProfileImage] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [locationField, setLocationField] = useState("");
  const [landSize, setLandSize] = useState("");
  const [crops, setCrops] = useState("");

  const [address, setAddress] = useState("");
  const [phone, setPhone] = useState("");

  const [qualification, setQualification] = useState("");
  const [experience, setExperience] = useState("");
  const [specialization, setSpecialization] = useState("");

  useEffect(() => {
    if (!role || !VALID_SIGNUP_ROLES.has(role)) {
      navigate("/loginSelection", { replace: true });
    }
  }, [role, navigate]);

  function handleNavigatelogin() {
    navigate("/login");
  }

  async function handleRegister(e) {
    e.preventDefault();

    if (!fullname.trim() || !email.trim() || password.length < 8) {
      toast.error("Please fill required fields (password must be at least 8 characters)");
      return;
    }

    setIsSubmitting(true);
    let sessionActive = false;

    try {
      const result = await appwriteAccount.createAppwriteAccount(
        email.trim(),
        password,
        fullname.trim(),
        role,
        true // keep session active while uploading image & creating profile row
      );

      sessionActive = true;

      if (!result?.$id) {
        toast.error("Account creation failed");
        return;
      }

      let imageId = "";

      if (profileImage) {
        if (!APPWRITE_KISAN_MITRA_IMAGES_BUCKET_ID) {
          throw new Error("Image storage bucket ID is not configured");
        }
        const uploaded = await AppwriteStorage.uploadFile(
          APPWRITE_KISAN_MITRA_IMAGES_BUCKET_ID,
          profileImage
        );
        imageId = uploaded.$id;
      }

      const profileData = {
        userId: result.$id,
        fullName: fullname.trim(),
        email: email.trim(),
        role,
        imageId,
      };

      if (role === "FARMER") {
        profileData.location = locationField.trim();
        profileData.landSize = landSize.trim();
        profileData.crops = crops.trim();
      }

      if (role === "CUSTOMER") {
        profileData.address = address.trim();
        profileData.phone = phone.trim();
      }

      if (role === "AGRI_EXPERT") {
        profileData.qualification = qualification.trim();
        profileData.experience = experience.trim();
        profileData.specialization = specialization.trim();
      }

      await appwriteTablesDb.createRow(
        APPWRITE_USERPROFILES_TABLE_ID,
        profileData
      );

      toast.success("Account created successfully! Please log in.");
      navigate("/login");
    } catch (error) {
      console.error("REGISTER ERROR:", error);
      toast.error(error?.message || "Registration failed");
    } finally {
      if (sessionActive) {
        try {
          await appwriteAccount.logout();
        } catch {
          // ignore cleanup failure
        }
      }
      setIsSubmitting(false);
    }
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-linear-to-b from-green-50 via-white to-emerald-100 p-6">
      <div className="w-full max-w-md mb-4">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700 hover:underline"
        >
          ← Back to Home
        </Link>
      </div>
      <Card className="w-full max-w-md rounded-3xl border border-emerald-200 bg-white shadow-xl">
        <CardHeader className="space-y-3">
          <div className="flex items-center justify-between">
            <CardTitle className="text-2xl font-bold text-emerald-800">
              Register as{" "}
              <span className="capitalize text-emerald-600">
                {role?.toLowerCase().replace("_", " ")}
              </span>
            </CardTitle>

            <Button
              type="button"
              variant="ghost"
              onClick={handleNavigatelogin}
              className="text-sm text-emerald-700 hover:bg-emerald-50 rounded-full px-4"
            >
              Log In
            </Button>
          </div>

          <CardDescription>
            Enter your details to create your account
          </CardDescription>
        </CardHeader>

        <form onSubmit={handleRegister}>
          <CardContent>
            <div className="flex flex-col gap-4">
              <div className="grid gap-1.5">
                <Label htmlFor="fullname">
                  Full Name <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="fullname"
                  required
                  value={fullname}
                  placeholder="Your full name"
                  className="bg-white"
                  onChange={(e) => setFullname(e.target.value)}
                />
              </div>

              <div className="grid gap-1.5">
                <Label htmlFor="email">
                  Email <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="email"
                  type="email"
                  required
                  value={email}
                  placeholder="you@example.com"
                  className="bg-white"
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>

              <div className="grid gap-1.5">
                <Label htmlFor="password">
                  Password <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="password"
                  type="password"
                  required
                  minLength={8}
                  value={password}
                  placeholder="Min. 8 characters"
                  className="bg-white"
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>

              <div className="grid gap-1.5">
                <Label htmlFor="profileImage">Profile Image</Label>
                <Input
                  id="profileImage"
                  type="file"
                  accept="image/*"
                  className="bg-white"
                  onChange={(e) => setProfileImage(e.target.files?.[0] || null)}
                />
              </div>

              {role === "FARMER" && (
                <>
                  <div className="grid gap-1.5">
                    <Label htmlFor="location">
                      Location <span className="text-red-500">*</span>
                    </Label>
                    <Input
                      id="location"
                      required
                      placeholder="Village / District"
                      value={locationField}
                      className="bg-white"
                      onChange={(e) => setLocationField(e.target.value)}
                    />
                  </div>
                  <div className="grid gap-1.5">
                    <Label htmlFor="landSize">
                      Land Size <span className="text-red-500">*</span>
                    </Label>
                    <Input
                      id="landSize"
                      required
                      placeholder="e.g. 5 acres"
                      value={landSize}
                      className="bg-white"
                      onChange={(e) => setLandSize(e.target.value)}
                    />
                  </div>
                  <div className="grid gap-1.5">
                    <Label htmlFor="crops">
                      Crops <span className="text-red-500">*</span>
                    </Label>
                    <Input
                      id="crops"
                      required
                      placeholder="e.g. Rice, Tomato"
                      value={crops}
                      className="bg-white"
                      onChange={(e) => setCrops(e.target.value)}
                    />
                  </div>
                </>
              )}

              {role === "CUSTOMER" && (
                <>
                  <div className="grid gap-1.5">
                    <Label htmlFor="address">
                      Address <span className="text-red-500">*</span>
                    </Label>
                    <Input
                      id="address"
                      required
                      placeholder="Delivery address"
                      value={address}
                      className="bg-white"
                      onChange={(e) => setAddress(e.target.value)}
                    />
                  </div>
                  <div className="grid gap-1.5">
                    <Label htmlFor="phone">
                      Phone <span className="text-red-500">*</span>
                    </Label>
                    <Input
                      id="phone"
                      required
                      type="tel"
                      placeholder="Phone number"
                      value={phone}
                      className="bg-white"
                      onChange={(e) => setPhone(e.target.value)}
                    />
                  </div>
                </>
              )}

              {role === "AGRI_EXPERT" && (
                <>
                  <div className="grid gap-1.5">
                    <Label htmlFor="qualification">
                      Qualification <span className="text-red-500">*</span>
                    </Label>
                    <Input
                      id="qualification"
                      required
                      placeholder="e.g. B.Sc Agriculture"
                      value={qualification}
                      className="bg-white"
                      onChange={(e) => setQualification(e.target.value)}
                    />
                  </div>
                  <div className="grid gap-1.5">
                    <Label htmlFor="experience">
                      Experience (Years) <span className="text-red-500">*</span>
                    </Label>
                    <Input
                      id="experience"
                      required
                      type="number"
                      min="0"
                      placeholder="e.g. 5"
                      value={experience}
                      className="bg-white"
                      onChange={(e) => setExperience(e.target.value)}
                    />
                  </div>
                  <div className="grid gap-1.5">
                    <Label htmlFor="specialization">
                      Specialization <span className="text-red-500">*</span>
                    </Label>
                    <Input
                      id="specialization"
                      required
                      placeholder="e.g. Crop Pathology"
                      value={specialization}
                      className="bg-white"
                      onChange={(e) => setSpecialization(e.target.value)}
                    />
                  </div>
                </>
              )}
            </div>
          </CardContent>

          <CardFooter className="mt-4">
            <CircleButton
              type="submit"
              variant="primary"
              size="md"
              fullWidth
              loading={isSubmitting}
              loadingText="Creating account..."
            >
              Register
            </CircleButton>
          </CardFooter>
        </form>
      </Card>
    </div>
  );
}

export default SignupPage;
