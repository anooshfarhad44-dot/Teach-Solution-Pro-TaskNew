import { APPOINTMENT_API } from "../config/api.ts";

interface AppointmentData {
  [key: string]: any;
}

interface ApiResponse {
  success: boolean;
  message?: string;
  [key: string]: any;
}

export const bookAppointment = async (
  data: AppointmentData
): Promise<ApiResponse> => {
  try {
    const res = await fetch(`${APPOINTMENT_API}/add`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    return await res.json();
  } catch (error) {
    console.log("Error posting appointment:", error);
    return { success: false, message: "Network error" };
  }
};
