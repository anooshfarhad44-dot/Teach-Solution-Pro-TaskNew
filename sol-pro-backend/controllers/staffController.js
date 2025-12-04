import staffModel from "../models/staffModel.js";

export const seedStaffData = async () => {
  try {
    const count = await staffModel.countDocuments();

    if (count === 0) {
      await staffModel.insertMany([
        {
          name: "John Carter",
          profession: "Senior Chef",
          age: 38,
          image: "user1.jpg" 
        },
        {
          name: "Emma Wilson",
          profession: "Receptionist",
          age: 26,
          image: "user2.jpg"
        },
        {
          name: "Michael Brown",
          profession: "Room Service Manager",
          age: 32,
          image: "user3.jpg"
        },
        {
          name: "Sophia Davis",
          profession: "Housekeeping Lead",
          age: 29,
          image: "user4.jpg"
        }
      ]);

      console.log("Default staff seeded successfully!");
    } else {
      console.log("Staff already exists — skipping seeding.");
    }

  } catch (error) {
    console.log("Error seeding staff:", error);
  }
};




export const getStaff = async (req, res) => {
  try {
    const staffList = await staffModel.find({});
    res.json({ success: true, data: staffList });
  } catch (error) {
    console.log(error);
    res.status(500).json({ success: false, message: "Error fetching staff members" });
  }
};



