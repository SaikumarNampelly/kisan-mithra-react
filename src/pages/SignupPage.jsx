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
import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, Check, KeyRound } from "lucide-react";
import { cn } from "@/lib/utils";
import AppwriteAccount from "../Appwrite/Account.Services";
import AppwriteTablesDB from "../Appwrite/TableDB.services";
import AppwriteStorage from "../Appwrite/Storage.Services";
import {
  APPWRITE_USERPROFILES_TABLE_ID,
  APPWRITE_KISAN_MITRA_IMAGES_BUCKET_ID,
} from "../Utils/Appwrite/constants.js";
import toast from "react-hot-toast";
import AuthSplitLayout from "../components/auth/AuthSplitLayout";
import RoleExplainerCard from "../components/auth/RoleExplainerCard";
import { SIGNUP_ROLES_BY_KEY } from "../components/auth/signupRoles";
import { ROLE_ICONS } from "../components/auth/roleIcons";
import PasswordInput from "../components/auth/PasswordInput";
import BlurText from "../components/ui/BlurText";

const VALID_SIGNUP_ROLES = new Set(["FARMER", "CUSTOMER", "AGRI_EXPERT"]);
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const appwriteAccount = new AppwriteAccount();
const appwriteTablesDb = new AppwriteTablesDB();

function PipelineStepNode({
  stepLabel,
  icon,
  active,
  completed,
  disabled,
  onClick,
}) {
  return (
    <button
      type="button"
      role="tab"
      aria-selected={active}
      disabled={disabled}
      onClick={onClick}
      className="group relative z-10 flex flex-col items-center gap-1.5 rounded-xl px-2 py-1 text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600"
    >
      <span
        className={cn(
          "inline-flex h-9 w-9 items-center justify-center rounded-full transition-all duration-200",
          active
            ? "bg-emerald-700 text-white ring-4 ring-emerald-100 shadow-sm"
            : completed
              ? "bg-emerald-600 text-white shadow-xs group-hover:bg-emerald-700"
              : "border-[1.5px] border-emerald-300 bg-white text-emerald-700 shadow-2xs group-hover:border-emerald-600 group-hover:bg-emerald-50"
        )}
      >
        {completed && !active ? (
          <Check className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
        ) : (
          icon
        )}
      </span>

      <span
        className={cn(
          "text-xs font-semibold leading-tight transition-colors duration-200",
          active
            ? "text-emerald-950"
            : "text-emerald-800/80 group-hover:text-emerald-950"
        )}
      >
        {stepLabel}
      </span>
    </button>
  );
}

function SignupPage() {
  const navigate = useNavigate();
  const location = useLocation();

  const role = VALID_SIGNUP_ROLES.has(location.state?.role)
    ? location.state.role
    : null;

  const [formStep, setFormStep] = useState(1);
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
    if (!role) {
      navigate("/loginSelection", { replace: true });
    }
  }, [role, navigate]);

  if (!role) return null;

  const roleInfo = SIGNUP_ROLES_BY_KEY[role] ?? SIGNUP_ROLES_BY_KEY.FARMER;
  const RoleIcon = ROLE_ICONS[role] ?? ROLE_ICONS.FARMER;
  const isValidEmail = EMAIL_PATTERN.test(email.trim());
  const stepOneComplete = Boolean(
    fullname.trim() && isValidEmail && password.length >= 8
  );
  const stepTwoComplete =
    role === "FARMER"
      ? Boolean(locationField.trim() && landSize.trim() && crops.trim())
      : role === "CUSTOMER"
        ? Boolean(address.trim() && phone.trim())
        : role === "AGRI_EXPERT"
          ? Boolean(
              qualification.trim() &&
                experience.toString().trim() &&
                specialization.trim()
            )
          : false;

  function handleStepOneNext(e) {
    e.preventDefault();
    setFormStep(2);
  }

  async function handleRegister(e) {
    e.preventDefault();

    if (!stepOneComplete) {
      setFormStep(1);
      toast.error(
        "Please complete Step 1: full name, valid email, and a password of at least 8 characters"
      );
      return;
    }

    if (!stepTwoComplete) {
      toast.error("Please fill all required profile details");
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
    <AuthSplitLayout
      leftOverlay={<RoleExplainerCard roleInfo={roleInfo} />}
      mobileBannerOverlay={<RoleExplainerCard roleInfo={roleInfo} compact />}
    >
      <Card className="w-full rounded-3xl border border-emerald-200/80 bg-white py-7 shadow-xl shadow-emerald-950/5">
        <CardHeader className="space-y-3 border-b-0 pb-0">
          {/* Locked Role Badge + Quick Navigation */}
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 border border-emerald-200/80 px-3 py-0.5 text-xs font-semibold text-emerald-900">
                <span
                  aria-hidden="true"
                  className={`h-1.5 w-1.5 rounded-full ${roleInfo.dotClass}`}
                />
                {roleInfo.label} Account
              </span>
              <Link
                to="/loginSelection"
                state={{ role }}
                className="text-[11px] font-medium text-emerald-700 hover:text-emerald-900 hover:underline rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
              >
                Change
              </Link>
            </div>

            <Link
              to="/login"
              className="text-xs sm:text-sm font-semibold text-emerald-700 hover:text-emerald-800 hover:underline rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
            >
              Log In
            </Link>
          </div>

          {/* Freely Clickable 2-Step Connected Icon Pipeline */}
          <div
            role="tablist"
            aria-label="Registration steps"
            className="relative grid grid-cols-2 items-start pt-0.5"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-[calc(25%+1.5rem)] right-[calc(25%+1.5rem)] top-[24px] -translate-y-1/2 h-[2px] rounded-full bg-emerald-100 overflow-hidden"
            >
              <span
                className={cn(
                  "block h-full w-full origin-left bg-emerald-600 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
                  formStep === 2 || stepOneComplete ? "scale-x-100" : "scale-x-0"
                )}
              />
            </div>

            <PipelineStepNode
              stepLabel="1. Credentials"
              icon={<KeyRound className="h-4 w-4" aria-hidden="true" />}
              active={formStep === 1}
              completed={stepOneComplete}
              disabled={isSubmitting}
              onClick={() => setFormStep(1)}
            />
            <PipelineStepNode
              stepLabel={`2. ${roleInfo.label} Details`}
              icon={<RoleIcon className="h-4 w-4" aria-hidden="true" />}
              active={formStep === 2}
              completed={stepTwoComplete}
              disabled={isSubmitting}
              onClick={() => setFormStep(2)}
            />
          </div>

          <div className="pt-0.5">
            <CardTitle className="text-2xl font-bold tracking-tight text-emerald-900">
              <BlurText
                key={`reg-title-${role}-${formStep}`}
                as="span"
                text={
                  formStep === 1
                    ? "Create your account"
                    : `${roleInfo.label} profile details`
                }
                effect="blur"
                animateBy="words"
                direction="top"
                trigger="load"
                delay={70}
                stepDuration={0.32}
                blur={6}
                distance={16}
              />
            </CardTitle>
            <CardDescription className="text-xs sm:text-sm font-normal text-gray-500 leading-relaxed mt-0.5">
              {formStep === 1
                ? `Enter your credentials to set up your ${roleInfo.label.toLowerCase()} login.`
                : `Review or complete these details to finish your ${roleInfo.label.toLowerCase()} setup.`}
            </CardDescription>
          </div>
        </CardHeader>

        <form
          onSubmit={formStep === 1 ? handleStepOneNext : handleRegister}
          noValidate={formStep === 1}
          className="flex flex-col gap-6"
        >
          <CardContent>
            {formStep === 1 ? (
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
                    className="h-10 bg-white rounded-xl"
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
                    autoComplete="email"
                    required
                    value={email}
                    placeholder="you@example.com"
                    className="h-10 bg-white rounded-xl"
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>

                <div className="grid gap-1.5">
                  <Label htmlFor="password">
                    Password <span className="text-red-500">*</span>
                  </Label>
                  <PasswordInput
                    id="password"
                    autoComplete="new-password"
                    required
                    minLength={8}
                    value={password}
                    placeholder="Min. 8 characters"
                    className="h-10 bg-white rounded-xl"
                    onChange={(e) => setPassword(e.target.value)}
                  />
                </div>
              </div>
            ) : (
              <div className="flex flex-col gap-3.5">
                {!stepOneComplete && (
                  <div className="flex items-center justify-between gap-2 rounded-xl border border-emerald-200 bg-emerald-50/75 px-3 py-2 text-xs text-emerald-900">
                    <span>Finish Step 1 credentials before submitting.</span>
                    <button
                      type="button"
                      onClick={() => setFormStep(1)}
                      className="shrink-0 font-semibold text-emerald-700 hover:text-emerald-900 hover:underline rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600"
                    >
                      Go to Step 1
                    </button>
                  </div>
                )}

                <div className="grid gap-1.5">
                  <Label htmlFor="profileImage">Profile Image (Optional)</Label>
                  <Input
                    id="profileImage"
                    type="file"
                    accept="image/*"
                    className="bg-white rounded-xl file:mr-3 file:rounded-lg file:border-0 file:bg-emerald-50 file:px-2.5 file:py-0.5 file:text-xs file:font-semibold file:text-emerald-700 hover:file:bg-emerald-100"
                    onChange={(e) =>
                      setProfileImage(e.target.files?.[0] || null)
                    }
                  />
                  {profileImage && (
                    <p className="text-[11px] font-medium text-emerald-700 truncate">
                      Attached: {profileImage.name}
                    </p>
                  )}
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
                        className="h-10 bg-white rounded-xl"
                        onChange={(e) => setLocationField(e.target.value)}
                      />
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      <div className="grid gap-1.5">
                        <Label htmlFor="landSize">
                          Land Size <span className="text-red-500">*</span>
                        </Label>
                        <Input
                          id="landSize"
                          required
                          placeholder="e.g. 5 acres"
                          value={landSize}
                          className="h-10 bg-white rounded-xl"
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
                          className="h-10 bg-white rounded-xl"
                          onChange={(e) => setCrops(e.target.value)}
                        />
                      </div>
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
                        className="h-10 bg-white rounded-xl"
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
                        className="h-10 bg-white rounded-xl"
                        onChange={(e) => setPhone(e.target.value)}
                      />
                    </div>
                  </>
                )}

                {role === "AGRI_EXPERT" && (
                  <>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      <div className="grid gap-1.5">
                        <Label htmlFor="qualification">
                          Qualification <span className="text-red-500">*</span>
                        </Label>
                        <Input
                          id="qualification"
                          required
                          placeholder="e.g. B.Sc Agriculture"
                          value={qualification}
                          className="h-10 bg-white rounded-xl"
                          onChange={(e) => setQualification(e.target.value)}
                        />
                      </div>
                      <div className="grid gap-1.5">
                        <Label htmlFor="experience">
                          Experience (Years){" "}
                          <span className="text-red-500">*</span>
                        </Label>
                        <Input
                          id="experience"
                          required
                          type="number"
                          min="0"
                          placeholder="e.g. 5"
                          value={experience}
                          className="h-10 bg-white rounded-xl"
                          onChange={(e) => setExperience(e.target.value)}
                        />
                      </div>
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
                        className="h-10 bg-white rounded-xl"
                        onChange={(e) => setSpecialization(e.target.value)}
                      />
                    </div>
                  </>
                )}
              </div>
            )}
          </CardContent>

          <CardFooter className="border-t-0 pt-0">
            {formStep === 1 ? (
              <CircleButton
                type="button"
                variant="primary"
                size="md"
                fullWidth
                onClick={() => setFormStep(2)}
                rightIcon={
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                }
              >
                Next
              </CircleButton>
            ) : (
              <div className="flex w-full items-center gap-3">
                <CircleButton
                  type="button"
                  variant="outline"
                  size="md"
                  disabled={isSubmitting}
                  onClick={() => setFormStep(1)}
                  leftIcon={
                    <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                  }
                >
                  Back
                </CircleButton>

                <CircleButton
                  type="submit"
                  variant="primary"
                  size="md"
                  className="flex-1"
                  loading={isSubmitting}
                  loadingText="Creating account..."
                >
                  Create Account
                </CircleButton>
              </div>
            )}
          </CardFooter>
        </form>
      </Card>
    </AuthSplitLayout>
  );
}

export default SignupPage;
