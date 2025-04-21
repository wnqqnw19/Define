"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import VerifiedInfo from "@/components/ui/VerifiedInfo";
import { UserFormData } from "@/types/user";
import countries from "@/data/contries";
import { RegisterUserSetup } from "@/lib/actions";

import Button from "@mui/material/Button";
import SaveIcon from "@mui/icons-material/Save";

const UserSetup = () => {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState<UserFormData>({
    firstName: "",
    middleName: "",
    lastName: "",
    birthDate: {
      month: "",
      day: "",
      year: "",
    },
    gender: "Male",
    address: {
      street: "",
      street2: "",
      city: "",
      state: "",
      zip: "",
      country: "",
    },
    phone: "",
    socials: {
      twitter: "",
      tiktok: "",
      instagram: "",
      facebook: "",
      youtube: "",
      linkedin: "",
      snapchat: "",
    },
  });
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  const validateForm = () => {
    const newErrors: { [key: string]: string } = {};

    if (!formData.firstName) newErrors.firstName = "First name is required.";
    if (!formData.lastName) newErrors.lastName = "Last name is required.";
    if (
      !formData.birthDate.month ||
      !formData.birthDate.day ||
      !formData.birthDate.year
    )
      newErrors.birthDate = "Complete birth date is required.";
    if (!formData.gender) newErrors.gender = "Gender is required.";
    if (!formData.address.street)
      newErrors.street = "Street address is required.";
    if (!formData.address.city) newErrors.city = "City is required.";
    if (!formData.address.state)
      newErrors.state = "State/Province is required.";
    if (!formData.address.zip) newErrors.zip = "ZIP/Postal code is required.";
    if (!formData.address.country) newErrors.country = "Country is required.";
    if (!formData.phone) newErrors.phone = "Phone number is required.";

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    const { name, value } = e.target;

    if (name.includes("birthDate.")) {
      const [_, field] = name.split(".");
      setFormData((prev) => ({
        ...prev,
        birthDate: { ...prev.birthDate, [field]: value },
      }));
    } else if (name.includes("address.")) {
      const [_, field] = name.split(".");
      setFormData((prev) => ({
        ...prev,
        address: { ...prev.address, [field]: value },
      }));
    } else if (name.includes("socials.")) {
      const [_, field] = name.split(".");
      setFormData((prev) => ({
        ...prev,
        socials: { ...prev.socials, [field]: value },
      }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = async (): Promise<boolean> => {
    if (!validateForm()) return false;

    try {
      const isSuccess = await RegisterUserSetup(formData);
      console.log("Is Success:", isSuccess);
      return isSuccess;
    } catch (error) {
      console.error("Error saving user data:", error);
      return false;
    }
  };

  const handleClickSignUp = async () => {
    setLoading(true);
    const isSuccess = await handleSubmit();
    setLoading(false);
    if (isSuccess) {
      router.push("/auction/create");
    }
  };

  return (
    <div className="container flex flex-col-reverse gap-2 pb-[70px] pt-[30px] sm:pb-[100px] md:flex-row ">
      <div className="mt-11 w-full md:w-1/2">
        <div className="max-w-[600px]">
          {" "}
          <form onSubmit={handleSubmit} className="flex flex-col gap-3">
            {/* Student Name */}
            <div className="mb-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  First Name <span className="text-red-600">*</span>
                </label>
                <input
                  type="text"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleChange}
                  className={`mt-1 block w-full border ${
                    errors.firstName ? "border-red-500" : "border-gray-300"
                  } rounded-md px-3 py-2 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-indigo-500`}
                  placeholder="First Name"
                />
                {errors.firstName && (
                  <p className="mt-1 text-sm text-red-500">
                    {errors.firstName}
                  </p>
                )}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Middle Name
                </label>
                <input
                  type="text"
                  name="middleName"
                  value={formData.middleName}
                  onChange={handleChange}
                  className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-indigo-500"
                  placeholder="Middle Name"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Last Name <span className="text-red-600">*</span>
                </label>
                <input
                  type="text"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleChange}
                  className={`mt-1 block w-full border ${
                    errors.lastName ? "border-red-500" : "border-gray-300"
                  } rounded-md px-3 py-2 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-indigo-500`}
                  placeholder="First Name"
                />
                {errors.lastName && (
                  <p className="mt-1 text-sm text-red-500">{errors.lastName}</p>
                )}
              </div>
            </div>

            {/* Birth Date and Gender */}
            <div className="gap- mb-4 flex flex-col justify-between sm:flex-row">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
                <div>
                  <label className="block text-sm font-medium text-gray-700">
                    Month <span className="text-red-600">*</span>
                  </label>
                  <select
                    name="birthDate.month"
                    value={formData.birthDate.month}
                    onChange={handleChange}
                    className={`mt-1 block w-full rounded-md border border-gray-300 px-5 py-2 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-indigo-500 ${
                      errors.month ? "border-red-500" : "border-gray-300"
                    }`}
                  >
                    <option value=""></option>
                    {Array.from({ length: 12 }, (_, i) => (
                      <option
                        key={i + 1}
                        value={String(i + 1).padStart(2, "0")}
                      >
                        {String(i + 1).padStart(2, "0")}
                      </option>
                    ))}
                  </select>
                  {errors.month && (
                    <p className="mt-1 text-sm text-red-500">{errors.month}</p>
                  )}
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">
                    Day <span className="text-red-600">*</span>
                  </label>
                  <select
                    name="birthDate.day"
                    value={formData.birthDate.day}
                    onChange={handleChange}
                    className={`mt-1 block w-full rounded-md border border-gray-300 px-5 py-2 shadow-sm ${
                      errors.day ? "border-red-500" : "border-gray-300"
                    }`}
                  >
                    <option value=""></option>
                    {Array.from({ length: 31 }, (_, i) => (
                      <option
                        key={i + 1}
                        value={String(i + 1).padStart(2, "0")}
                      >
                        {String(i + 1).padStart(2, "0")}
                      </option>
                    ))}
                  </select>
                  {errors.day && (
                    <p className="mt-1 text-sm text-red-500">{errors.day}</p>
                  )}
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">
                    Year <span className="text-red-600">*</span>
                  </label>
                  <select
                    name="birthDate.year"
                    value={formData.birthDate.year}
                    onChange={handleChange}
                    className={`mt-1 block w-full rounded-md border border-gray-300 px-5 py-2 shadow-sm ${
                      errors.year ? "border-red-500" : "border-gray-300"
                    }`}
                  >
                    <option value=""></option>
                    {Array.from({ length: 100 }, (_, i) => (
                      <option
                        key={i}
                        value={String(new Date().getFullYear() - i)}
                      >
                        {String(new Date().getFullYear() - i)}
                      </option>
                    ))}
                  </select>
                  {errors.year && (
                    <p className="mt-1 text-sm text-red-500">{errors.year}</p>
                  )}
                </div>
              </div>

              <div className="w-[150px]">
                <label className="block text-sm font-medium text-gray-700">
                  Gender <span className="text-red-600">*</span>
                </label>
                <select
                  name="gender"
                  value={formData.gender}
                  onChange={handleChange}
                  className={`mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm ${
                    errors.gender ? "border-red-500" : "border-gray-300"
                  }`}
                >
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                </select>
                {errors.gender && (
                  <p className="mt-1 text-sm text-red-500">{errors.gender}</p>
                )}
              </div>
            </div>

            {/* Address */}
            <div className="mb-4 flex flex-col gap-1">
              <div className="flex flex-col gap-1">
                <label className="block text-sm font-medium text-gray-700">
                  Address <span className="text-red-600">*</span>
                </label>
                <div className="flex flex-col gap-1">
                  <input
                    type="text"
                    name="address.street"
                    value={formData.address.street}
                    onChange={handleChange}
                    className={`mt-1 block w-full border ${
                      errors.street ? "border-red-500" : "border-gray-300"
                    } rounded-md px-3 py-2 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-indigo-500`}
                    placeholder="Street Address"
                  />
                  {errors.street && (
                    <p className="mt-1 text-sm text-red-500">{errors.street}</p>
                  )}
                </div>
                <input
                  type="text"
                  name="address.street2"
                  value={formData.address.street2}
                  onChange={handleChange}
                  className="mb-2 mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-indigo-500"
                  placeholder="Street Address Line 2"
                />
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div className="flex flex-col gap-1">
                  {" "}
                  <input
                    type="text"
                    name="address.city"
                    value={formData.address.city}
                    onChange={handleChange}
                    className={`mt-1 block w-full border ${
                      errors.city ? "border-red-500" : "border-gray-300"
                    } rounded-md px-3 py-2 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-indigo-500`}
                    placeholder="City"
                  />
                  {errors.city && (
                    <p className="mt-1 text-sm text-red-500">{errors.city}</p>
                  )}
                </div>
                <div className="flex flex-col gap-1">
                  <input
                    type="text"
                    name="address.state"
                    value={formData.address.state}
                    onChange={handleChange}
                    className={`mt-1 block w-full border ${
                      errors.state ? "border-red-500" : "border-gray-300"
                    } rounded-md px-3 py-2 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-indigo-500`}
                    placeholder="State"
                  />
                  {errors.state && (
                    <p className="mt-1 text-sm text-red-500">{errors.state}</p>
                  )}
                </div>
                <div className="flex flex-col gap-1">
                  <input
                    type="text"
                    name="address.zip"
                    value={formData.address.zip}
                    onChange={handleChange}
                    className={`mt-1 block w-full border ${
                      errors.zip ? "border-red-500" : "border-gray-300"
                    } rounded-md px-3 py-2 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-indigo-500`}
                    placeholder="Postal / Zip Code"
                  />
                  {errors.zip && (
                    <p className="mt-1 text-sm text-red-500">{errors.zip}</p>
                  )}
                </div>
              </div>
              {/* Countries */}
              <div className="mt-1 w-full">
                <label
                  htmlFor="country-select"
                  className="mb-1 block text-sm font-medium text-gray-700"
                >
                  Country <span className="text-red-600">*</span>
                </label>
                <select
                  name="address.country"
                  value={formData.address.country}
                  onChange={handleChange}
                  className={`block w-full rounded-md border border-gray-300 bg-white px-3 py-2 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-indigo-500 sm:text-sm ${
                    errors.country ? "border-red-500" : "border-gray-300"
                  } `}
                >
                  {countries.map((country, index) => (
                    <option
                      key={index}
                      value={country.toLowerCase().replace(/\s+/g, "-")}
                    >
                      {country}
                    </option>
                  ))}
                </select>
                {errors.country && (
                  <p className="mt-1 text-sm text-red-500">{errors.country}</p>
                )}
              </div>
            </div>

            {/* Email and Phone */}
            <div className="mb-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Phone Number <span className="text-red-600">*</span>
                </label>
                <input
                  type="text"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className={`mt-1 block w-full border ${
                    errors.phone ? "border-red-500" : "border-gray-300"
                  } rounded-md px-3 py-2 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-indigo-500`}
                  placeholder="Phone Number"
                />
                {errors.phone && (
                  <p className="mt-1 text-sm text-red-500">{errors.phone}</p>
                )}
              </div>
            </div>

            {/* Social */}
            <div className="mt-5 flex flex-col gap-3">
              <h3 className="text-sm font-medium text-gray-700">
                Socials (Optional)
              </h3>
              <div className="mb-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-sm font-medium text-gray-700">
                    Twitter
                  </label>
                  <input
                    type="text"
                    name="socials.twitter"
                    value={formData.socials.twitter}
                    onChange={handleChange}
                    className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-indigo-500"
                    placeholder="Twitter"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">
                    TikTok
                  </label>
                  <input
                    type="text"
                    name="socials.tiktok"
                    value={formData.socials.tiktok}
                    onChange={handleChange}
                    className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-indigo-500"
                    placeholder="TikTok"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">
                    Instagram
                  </label>
                  <input
                    type="text"
                    name="socials.instagram"
                    value={formData.socials.instagram}
                    onChange={handleChange}
                    className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-indigo-500"
                    placeholder="Instagram"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">
                    Facebook
                  </label>
                  <input
                    type="text"
                    name="socials.facebook"
                    value={formData.socials.facebook}
                    onChange={handleChange}
                    className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-indigo-500"
                    placeholder="Facebook"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">
                    LinkedIn
                  </label>
                  <input
                    type="text"
                    name="socials.linkedin"
                    value={formData.socials.linkedin}
                    onChange={handleChange}
                    className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-indigo-500"
                    placeholder="LinkedIn"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">
                    YouTube
                  </label>
                  <input
                    type="text"
                    name="socials.youtube"
                    value={formData.socials.youtube}
                    onChange={handleChange}
                    className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-indigo-500"
                    placeholder="YouTube"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">
                    SnapChat
                  </label>
                  <input
                    type="text"
                    name="socials.snapchat"
                    value={formData.socials.snapchat}
                    onChange={handleChange}
                    className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-indigo-500"
                    placeholder="SnapChat"
                  />
                </div>
              </div>
            </div>
          </form>
          <Button
            color="primary"
            onClick={handleClickSignUp}
            loading={loading}
            loadingPosition="start"
            startIcon={<SaveIcon />}
            variant="contained"
            style={{marginTop: 40}}
          >
            Register
          </Button>
        </div>
      </div>
      <div className="w-full md:w-1/2">
        <VerifiedInfo />
      </div>
    </div>
  );
};

export default UserSetup;
