const sendRes = (res, statusCode, message = "", data) => {
  const isSuccess = statusCode >= 200 && statusCode < 300;

  if (!message) {
    if (isSuccess) message = "Success";
    else if (statusCode >= 300 && statusCode < 400)
      message = "Redirection occurred";
    else if (statusCode >= 400 && statusCode < 500) message = "Client error";
    else if (statusCode >= 500) message = "Server error";
    else message = "Unknown status";
  }

  const responseBody = {
    success: isSuccess,
    statusCode,
    message,
  };

  if (data !== undefined && data !== null) responseBody.data = data;

  return res.status(statusCode).json(responseBody);
};

export default sendRes;
