import { useState } from "react";
import { useForm } from "react-hook-form";
import { motion } from "framer-motion";
import {
  FiUser,
  FiMail,
  FiMapPin,
  FiLock,
  FiHome,
} from "react-icons/fi";
import { FaStore, FaStar, FaUsers } from "react-icons/fa";
import { toast } from "react-toastify";

import Card from "../../components/ui/Card";
import Button from "../../components/common/Button";

const Profile = () => {
  const [profileLoading, setProfileLoading] = useState(false);
  const [passwordLoading, setPasswordLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      name: "Store Owner Example",
      email: "owner@storerating.com",
      address: "Pune, Maharashtra, India",
    },
  });

  const {
    register: passwordRegister,
    handleSubmit: handlePasswordSubmit,
    reset: resetPasswordForm,
    watch,
    formState: { errors: passwordErrors },
  } = useForm();

  const newPassword = watch("newPassword");

  const onProfileSubmit = async (data) => {
    try {
      setProfileLoading(true);

      await new Promise((resolve) =>
        setTimeout(resolve, 1200)
      );

      toast.success("Profile updated successfully");
    } catch (error) {
      toast.error(
        error?.message || "Failed to update profile"
      );
    } finally {
      setProfileLoading(false);
    }
  };

  const onPasswordSubmit = async () => {
    try {
      setPasswordLoading(true);

      await new Promise((resolve) =>
        setTimeout(resolve, 1200)
      );

      toast.success("Password changed successfully");

      resetPasswordForm();
    } catch (error) {
      toast.error(
        error?.message || "Failed to change password"
      );
    } finally {
      setPasswordLoading(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-6"
    >
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-slate-800 dark:text-white">
          Store Owner Profile
        </h1>

        <p className="mt-2 text-slate-500 dark:text-slate-400">
          Manage your profile, store information, and security settings.
        </p>
      </div>

      {/* Statistics */}
      <div className="grid gap-5 md:grid-cols-3">
        <Card>
          <div className="flex items-center gap-4">
            <div className="rounded-2xl bg-yellow-500/10 p-4">
              <FaStar className="text-2xl text-yellow-500" />
            </div>

            <div>
              <p className="text-sm text-slate-500">
                Average Rating
              </p>
              <h3 className="text-2xl font-bold dark:text-white">
                4.8
              </h3>
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center gap-4">
            <div className="rounded-2xl bg-cyan-500/10 p-4">
              <FaUsers className="text-2xl text-cyan-500" />
            </div>

            <div>
              <p className="text-sm text-slate-500">
                Total Reviews
              </p>
              <h3 className="text-2xl font-bold dark:text-white">
                325
              </h3>
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center gap-4">
            <div className="rounded-2xl bg-indigo-500/10 p-4">
              <FaStore className="text-2xl text-indigo-500" />
            </div>

            <div>
              <p className="text-sm text-slate-500">
                Users Rated
              </p>
              <h3 className="text-2xl font-bold dark:text-white">
                280
              </h3>
            </div>
          </div>
        </Card>
      </div>

      {/* Profile Form */}
      <Card title="Profile Information">
        <form
          onSubmit={handleSubmit(onProfileSubmit)}
          className="space-y-6"
        >
          <div className="grid gap-6 md:grid-cols-2">
            {/* Name */}
            <div>
              <label className="mb-2 block font-medium dark:text-slate-300">
                Full Name
              </label>

              <div className="relative">
                <FiUser className="absolute left-4 top-4 text-slate-400" />

                <input
                  type="text"
                  {...register("name", {
                    required: "Name is required",
                    minLength: {
                      value: 20,
                      message:
                        "Name must be at least 20 characters",
                    },
                    maxLength: {
                      value: 60,
                      message:
                        "Name cannot exceed 60 characters",
                    },
                  })}
                  className="w-full rounded-2xl border border-slate-200 bg-white/60 py-3 pl-12 pr-4 dark:border-slate-700 dark:bg-slate-900/50 dark:text-white"
                />
              </div>

              {errors.name && (
                <p className="mt-1 text-sm text-red-500">
                  {errors.name.message}
                </p>
              )}
            </div>

            {/* Email */}
            <div>
              <label className="mb-2 block font-medium dark:text-slate-300">
                Email Address
              </label>

              <div className="relative">
                <FiMail className="absolute left-4 top-4 text-slate-400" />

                <input
                  type="email"
                  {...register("email", {
                    required: "Email is required",
                  })}
                  className="w-full rounded-2xl border border-slate-200 bg-white/60 py-3 pl-12 pr-4 dark:border-slate-700 dark:bg-slate-900/50 dark:text-white"
                />
              </div>

              {errors.email && (
                <p className="mt-1 text-sm text-red-500">
                  {errors.email.message}
                </p>
              )}
            </div>
          </div>

          {/* Address */}
          <div>
            <label className="mb-2 block font-medium dark:text-slate-300">
              Address
            </label>

            <div className="relative">
              <FiMapPin className="absolute left-4 top-4 text-slate-400" />

              <textarea
                rows={4}
                {...register("address", {
                  required: "Address is required",
                  maxLength: {
                    value: 400,
                    message:
                      "Address cannot exceed 400 characters",
                  },
                })}
                className="w-full rounded-2xl border border-slate-200 bg-white/60 py-3 pl-12 pr-4 dark:border-slate-700 dark:bg-slate-900/50 dark:text-white"
              />
            </div>

            {errors.address && (
              <p className="mt-1 text-sm text-red-500">
                {errors.address.message}
              </p>
            )}
          </div>

          <div>
            <label className="mb-2 block font-medium dark:text-slate-300">
              Role
            </label>

            <div className="relative">
              <FiHome className="absolute left-4 top-4 text-slate-400" />

              <input
                value="STORE OWNER"
                disabled
                className="w-full rounded-2xl border border-slate-200 bg-slate-100 py-3 pl-12 pr-4 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
              />
            </div>
          </div>

          <div className="flex justify-end">
            <Button
              type="submit"
              loading={profileLoading}
            >
              Save Changes
            </Button>
          </div>
        </form>
      </Card>

      {/* Change Password */}
      <Card title="Change Password">
        <form
          onSubmit={handlePasswordSubmit(onPasswordSubmit)}
          className="space-y-5"
        >
          <div>
            <label className="mb-2 block font-medium dark:text-slate-300">
              Current Password
            </label>

            <div className="relative">
              <FiLock className="absolute left-4 top-4 text-slate-400" />

              <input
                type="password"
                {...passwordRegister("currentPassword", {
                  required: "Current password is required",
                })}
                className="w-full rounded-2xl border border-slate-200 bg-white/60 py-3 pl-12 pr-4 dark:border-slate-700 dark:bg-slate-900/50 dark:text-white"
              />
            </div>

            {passwordErrors.currentPassword && (
              <p className="mt-1 text-sm text-red-500">
                {passwordErrors.currentPassword.message}
              </p>
            )}
          </div>

          <div>
            <label className="mb-2 block font-medium dark:text-slate-300">
              New Password
            </label>

            <div className="relative">
              <FiLock className="absolute left-4 top-4 text-slate-400" />

              <input
                type="password"
                {...passwordRegister("newPassword", {
                  required: "New password is required",
                  pattern: {
                    value:
                      /^(?=.*[A-Z])(?=.*[!@#$%^&*]).{8,16}$/,
                    message:
                      "8-16 chars, 1 uppercase & 1 special character",
                  },
                })}
                className="w-full rounded-2xl border border-slate-200 bg-white/60 py-3 pl-12 pr-4 dark:border-slate-700 dark:bg-slate-900/50 dark:text-white"
              />
            </div>

            {passwordErrors.newPassword && (
              <p className="mt-1 text-sm text-red-500">
                {passwordErrors.newPassword.message}
              </p>
            )}
          </div>

          <div>
            <label className="mb-2 block font-medium dark:text-slate-300">
              Confirm Password
            </label>

            <div className="relative">
              <FiLock className="absolute left-4 top-4 text-slate-400" />

              <input
                type="password"
                {...passwordRegister("confirmPassword", {
                  required: "Confirm password is required",
                  validate: (value) =>
                    value === newPassword ||
                    "Passwords do not match",
                })}
                className="w-full rounded-2xl border border-slate-200 bg-white/60 py-3 pl-12 pr-4 dark:border-slate-700 dark:bg-slate-900/50 dark:text-white"
              />
            </div>

            {passwordErrors.confirmPassword && (
              <p className="mt-1 text-sm text-red-500">
                {passwordErrors.confirmPassword.message}
              </p>
            )}
          </div>

          <div className="flex justify-end">
            <Button
              type="submit"
              loading={passwordLoading}
            >
              Change Password
            </Button>
          </div>
        </form>
      </Card>
    </motion.div>
  );
};

export default Profile;