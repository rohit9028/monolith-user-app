import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { FiSave, FiRotateCcw, FiShield, FiUserCheck, FiLock } from "react-icons/fi";
import SEO from "../components/common/SEO";
import Breadcrumb from "../components/ui/Breadcrumb";
import SettingsTabs from "../components/settings/SettingsTabs";
import Input from "../components/ui/Input";
import Button from "../components/ui/Button";
import AvatarUpload from "../components/profile/AvatarUpload";
import ProfileCard from "../components/profile/ProfileCard";
import ProfileSkeletonLoader from "../components/profile/ProfileSkeletonLoader";
import {
  fetchProfile,
  updateProfile,
  uploadAvatar,
  deleteAvatar,
  selectProfile,
  selectProfileLoading,
  selectProfileUpdating,
  selectAvatarUploading,
  selectAvatarDeleting,
} from "../redux/slices/profileSlice";
import { required, phonePattern } from "../utils/validators";

const formatDateForInput = (dateStr) => {
  if (!dateStr) return "";
  try {
    return new Date(dateStr).toISOString().split("T")[0];
  } catch {
    return "";
  }
};

const ProfilePage = () => {
  const dispatch = useDispatch();
  const profile = useSelector(selectProfile);
  const loading = useSelector(selectProfileLoading);
  const updating = useSelector(selectProfileUpdating);
  const avatarUploading = useSelector(selectAvatarUploading);
  const avatarDeleting = useSelector(selectAvatarDeleting);

  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors, isDirty },
  } = useForm();

  const bioValue = watch("bio", "");

  useEffect(() => {
    dispatch(fetchProfile());
  }, [dispatch]);

  useEffect(() => {
    if (profile) {
      const parts = (profile.name || "").split(" ");
      reset({
        firstName: profile.firstName || parts[0] || "",
        lastName: profile.lastName || parts.slice(1).join(" ") || "",
        username: profile.username || "",
        email: profile.email || "",
        phone: profile.phone || "",
        dob: formatDateForInput(profile.dob),
        gender: profile.gender || "",
        bio: profile.bio || "",
        country: profile.country || "",
        state: profile.state || "",
        city: profile.city || "",
        pincode: profile.pincode || profile.postalCode || "",
      });
    }
  }, [profile, reset]);

  const onSubmit = async (data) => {
    await dispatch(updateProfile(data));
  };

  const handleResetForm = () => {
    if (profile) {
      const parts = (profile.name || "").split(" ");
      reset({
        firstName: profile.firstName || parts[0] || "",
        lastName: profile.lastName || parts.slice(1).join(" ") || "",
        username: profile.username || "",
        email: profile.email || "",
        phone: profile.phone || "",
        dob: formatDateForInput(profile.dob),
        gender: profile.gender || "",
        bio: profile.bio || "",
        country: profile.country || "",
        state: profile.state || "",
        city: profile.city || "",
        pincode: profile.pincode || profile.postalCode || "",
      });
    }
  };

  const handleAvatarUpload = async (formData) => {
    await dispatch(uploadAvatar(formData));
  };

  const handleAvatarDelete = async () => {
    await dispatch(deleteAvatar());
  };

  if (loading && !profile) {
    return (
      <div className="container-app py-8">
        <SEO title="User Profile Settings" />
        <ProfileSkeletonLoader />
      </div>
    );
  }

  return (
    <div className="container-app py-8 space-y-8 max-w-5xl mx-auto font-sans">
      <SEO
        title="User Profile Settings — Monolith"
        description="Manage your user profile information, avatar, and personal preferences."
      />

      <Breadcrumb
        items={[
          { label: "Account Settings", to: "/profile" },
          { label: "User Profile", to: "/profile" },
        ]}
      />

      {/* Module Navigation Tabs */}
      <SettingsTabs />

      {/* Page Title & Badges */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-5">
        <div>
          <h1 className="text-3xl sm:text-4xl font-bold font-display tracking-tight text-white flex items-center gap-3">
            <FiUserCheck className="text-pink-500" /> Profile Settings
          </h1>
          <p className="text-slate-400 text-sm mt-1">
            Update your personal details, public info, and account avatar.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#121326] border border-white/10 text-slate-300 rounded-xl text-xs font-semibold shadow-sm">
            <FiShield size={14} className="text-pink-500" /> Encrypted & Secure
          </span>
        </div>
      </div>

      {/* Section 1: Avatar Upload Component */}
      <AvatarUpload
        avatarUrl={profile?.avatar?.url}
        onUpload={handleAvatarUpload}
        onDelete={handleAvatarDelete}
        uploading={avatarUploading}
        deleting={avatarDeleting}
      />

      {/* Section 2: Profile Overview Card */}
      <ProfileCard user={profile} />

      {/* Section 3: Editable Form */}
      <div className="bg-[#121326] border border-white/10 p-6 rounded-2xl shadow-xl space-y-6">
        <div className="border-b border-white/10 pb-4 flex justify-between items-center">
          <h2 className="text-lg font-bold font-display text-white tracking-tight">Personal Information</h2>
          <span className="text-xs text-slate-400">* Required fields</span>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6" noValidate>
          {/* Row 1: First Name & Last Name */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <Input
              label="First Name *"
              placeholder="e.g. John"
              {...register("firstName", {
                required: required("First name"),
                minLength: { value: 2, message: "First name must be at least 2 characters" },
              })}
              error={errors.firstName?.message}
            />

            <Input
              label="Last Name *"
              placeholder="e.g. Doe"
              {...register("lastName", {
                required: required("Last name"),
                minLength: { value: 1, message: "Last name is required" },
              })}
              error={errors.lastName?.message}
            />
          </div>

          {/* Row 2: Username & Read-only Email */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <Input
              label="Username (Optional)"
              placeholder="e.g. johndoe_99"
              {...register("username", {
                pattern: {
                  value: /^[a-zA-Z0-9_]+$/,
                  message: "Username can only contain letters, numbers, and underscores",
                },
                minLength: { value: 3, message: "Username must be at least 3 characters" },
              })}
              error={errors.username?.message}
            />

            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="label-caps block">
                  Email Address (Read-Only)
                </label>
                <span className="flex items-center gap-1 text-[11px] text-emerald-600 font-semibold">
                  <FiShield size={12} /> Verified
                </span>
              </div>
              <div className="relative">
                <input
                  type="email"
                  disabled
                  {...register("email")}
                  className="input-field opacity-60 cursor-not-allowed bg-paper border-line text-muted pr-10"
                />
                <FiLock className="absolute right-3 top-3.5 text-muted" size={16} />
              </div>
              <p className="text-[11px] text-muted mt-1">
                Email cannot be modified directly. Contact support to change your account email.
              </p>
            </div>
          </div>

          {/* Row 3: Phone Number & Date of Birth */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <Input
              label="Phone Number *"
              placeholder="e.g. +91 9876543210"
              {...register("phone", {
                required: required("Phone number"),
                pattern: phonePattern,
              })}
              error={errors.phone?.message}
            />

            <div>
              <label className="label-caps mb-2 block">
                Date of Birth
              </label>
              <input
                type="date"
                {...register("dob")}
                className="input-field"
              />
              {errors.dob && <p className="mt-1 text-xs text-rose-600 font-semibold">{errors.dob.message}</p>}
            </div>
          </div>

          {/* Row 4: Gender & Pincode */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="label-caps mb-2 block">
                Gender
              </label>
              <select
                {...register("gender")}
                className="input-field"
              >
                <option value="">Select Gender</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
                <option value="Prefer not to say">Prefer not to say</option>
              </select>
            </div>

            <Input
              label="Pincode / Postal Code"
              placeholder="e.g. 110001"
              {...register("pincode", {
                pattern: {
                  value: /^\d{5,6}$/,
                  message: "Pincode must be 5 or 6 digits",
                },
              })}
              error={errors.pincode?.message}
            />
          </div>

          {/* Row 5: Country, State, City */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            <Input
              label="City"
              placeholder="e.g. New Delhi"
              {...register("city")}
              error={errors.city?.message}
            />

            <Input
              label="State"
              placeholder="e.g. Delhi"
              {...register("state")}
              error={errors.state?.message}
            />

            <Input
              label="Country"
              placeholder="e.g. India"
              {...register("country")}
              error={errors.country?.message}
            />
          </div>

          {/* Row 6: Bio */}
          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="label-caps block">
                Bio (Optional)
              </label>
              <span className="text-[11px] text-muted">
                {bioValue.length}/300 characters
              </span>
            </div>
            <textarea
              rows={3}
              placeholder="Tell us a little about yourself..."
              {...register("bio", {
                maxLength: { value: 300, message: "Bio cannot exceed 300 characters" },
              })}
              className="input-field resize-none"
            />
            {errors.bio && <p className="mt-1 text-xs text-rose-600 font-semibold">{errors.bio.message}</p>}
          </div>

          {/* Form Actions Footer */}
          <div className="flex flex-wrap items-center justify-end gap-4 pt-4 border-t border-line">
            <button
              type="button"
              onClick={handleResetForm}
              disabled={!isDirty || updating}
              className="btn-outline text-xs py-2.5 px-5 disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <FiRotateCcw size={16} />
              Cancel Changes
            </button>

            <Button
              type="submit"
              isLoading={updating}
              disabled={!isDirty || updating}
              className="btn-primary text-xs py-2.5 px-6 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <FiSave size={16} />
              {updating ? "Saving Changes..." : "Save Changes"}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ProfilePage;
