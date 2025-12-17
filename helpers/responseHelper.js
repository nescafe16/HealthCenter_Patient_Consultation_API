export const successResponse = (res, data, message) => {
  res.status(200).json({ success: true, message, data });
};

export const errorResponse = (res, message) => {
  res.status(400).json({ success: false, message });
};
