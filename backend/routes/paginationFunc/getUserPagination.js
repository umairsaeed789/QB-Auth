import User from "../../schemas/userSchema.js";
import sendRes from "../../utils/responseHandler.js";

async function getUserPagination(req, res) {
  try {
    const page = Number(req.query.page || 1);
    const limit = Number(req.query.limit || 5);
    const search = (req.query.search || "").trim();
    const skip = (page - 1) * limit;

    const filter = search
      ? {
          $or: [
            { firstName: new RegExp(`^${search}`, "i") }, // starts with
            { lastName: new RegExp(`^${search}`, "i") },
            { email: new RegExp(`^${search}`, "i") },
          ],
        }
      : {};

    const [users, total] = await Promise.all([
      User.find(filter).skip(skip).limit(limit).select("-password"),
      User.countDocuments(filter),
    ]);

    return sendRes(res, 200, "Users fetched successfully", {
      total,
      page,
      totalPages: Math.ceil(total / limit),
      limit,
      users,
    });
  } catch (error) {
    sendRes(res, 500, "Server Error", error);
  }
}

export default getUserPagination;
