const API_URL = process.env.NEXT_PUBLIC_API_URL;

// path = "/api/jobs", method = "GET" / "POST" / "PUT" / "DELETE", body = data to send
export function apiRequest(path, method = "GET", body = null) {
  const headers = { "Content-Type": "application/json" };

  // if the user is logged in, send the token with the request
  const token = localStorage.getItem("token");
  if (token) {
    headers["Authorization"] = "Bearer " + token;
  }

  return fetch(API_URL + path, {
    method: method,
    headers: headers,
    body: body ? JSON.stringify(body) : null,
  }).then((res) => res.json());
}
// same as apiRequest, but for sending files (FormData)
export function apiUpload(path, formData) {
  const headers = {};
  const token = localStorage.getItem("token");
  if (token) {
    headers["Authorization"] = "Bearer " + token;
  }
  // no Content-Type here: the browser sets it for files

  return fetch(API_URL + path, {
    method: "POST",
    headers: headers,
    body: formData,
  }).then((res) => res.json());
}
