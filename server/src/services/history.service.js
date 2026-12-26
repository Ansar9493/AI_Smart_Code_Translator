import History from "../models/History.model.js";

export const createHistoryEntry = async (data) => {
  return await History.create(data);
};

export const getUserHistory = async (userId, page = 1, limit = 10) => {
  const skip = (page - 1) * limit;

  const [history, total] = await Promise.all([
    History.find({ userId })
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit),
    History.countDocuments({ userId }),
  ]);

  return {
    history,
    pagination: {
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    },
  };
};

export const getHistoryEntry = async (id, userId) => {
  const entry = await History.findOne({ _id: id, userId });

  if (!entry) {
    const error = new Error("History entry not found");
    error.statusCode = 404;
    throw error;
  }

  return entry;
};

export const deleteHistoryEntry = async (id, userId) => {
  const entry = await History.findOneAndDelete({ _id: id, userId });

  if (!entry) {
    const error = new Error("History entry not found");
    error.statusCode = 404;
    throw error;
  }

  return entry;
};

export const clearUserHistory = async (userId) => {
  return await History.deleteMany({ userId });
};
