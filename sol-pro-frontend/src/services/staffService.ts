import { STAFF_API } from "../config/api.js";

interface Staff {
  id: string | number;
  name: string;
  role: string;
  image: string;
  [key: string]: any;
}

interface StaffApiResponse {
  success: boolean;
  message?: string;
  data: Staff[];
}

export const getAllStaff = async (): Promise<Staff[]> => {
  try {
    const response = await fetch(STAFF_API);
    const data: StaffApiResponse = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to fetch staff");
    }

    const staffWithFullImageUrl = data.data.map((staff) => ({
      ...staff,
      image: `${STAFF_API.replace("/staff", "")}/uploads/staffImages/${staff.image}`,
    }));

    return staffWithFullImageUrl;
  } catch (error) {
    console.error("Error fetching staff:", error);
    throw error;
  }
};
