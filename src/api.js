import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5000/api",
});

export const signUp = async (email, password, role, name) => {
  const res = await api.post("/auth/signup", { email, password, role, name });
  return res.data;
};

export const signIn = async (email, password, role) => {
  const res = await api.post("/auth/signin", { email, password, role });
  return res.data;
};


export const getAppointments = async () => {
  const res = await api.get("/appointments");
  return res.data;
};

export const createAppointment = async (data) => {
  const res = await api.post("/appointments", data);
  return res.data;
};

export const sendPatientMessage = async (fromEmail, body) => {
  const res = await api.post("/messages", { fromEmail, body });
  return res.data;
};

export const getDoctorMessages = async () => {
  const res = await api.get("/messages");
  return res.data;
};

