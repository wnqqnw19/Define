"use server";

import { UserFormData } from "@/types/user";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function RegisterUserSetup(formData: UserFormData) {
  try {
    const session = await getServerSession(authOptions);
    console.log("session:", session)
    if (!session?.user?.id) {
      throw new Error("User not authenticated");
    }

    const userId = session.user.id;
    console.log("User Id:", userId);

    // Parse birth date from form data
    const birthDate = new Date(
      parseInt(formData.birthDate.year),
      parseInt(formData.birthDate.month) - 1,
      parseInt(formData.birthDate.day),
    );

    // Create address
    const address = await prisma.address.create({
      data: {
        street: formData.address.street,
        street2: formData.address.street2,
        city: formData.address.city,
        state: formData.address.state,
        zip: formData.address.zip,
        country: formData.address.country,
        userId: userId,
      },
    });

    // Create socials
    const socials = await prisma.socials.create({
      data: {
        twitter: formData.socials.twitter,
        tiktok: formData.socials.tiktok,
        instagram: formData.socials.instagram,
        facebook: formData.socials.facebook,
        youtube: formData.socials.youtube,
        linkedin: formData.socials.linkedin,
        snapchat: formData.socials.snapchat,
        userId: userId,
      },
    });

    // Create user
    await prisma.user.create({
      data: {
        first_name: formData.firstName,
        middle_name: formData.middleName,
        last_name: formData.lastName,
        birth_date: birthDate,
        gender: formData.gender,
        phone: formData.phone,
        address: {
          connect: { id: address.id },
        },
        socials: {
          connect: { id: socials.id },
        },
      },
    });

    return true;
  } catch (error) {
    console.error("Error saving user data:", error);
    return false;
  }
}
