import axios from "axios";

const axiosClobal = axios.create({
    baseURL : "http://localhost:1337/api"
})
const getCategory = () => axiosClobal.get("/cartegories?populate=*")
const getDoctors = () => axiosClobal.get("/doctors?populate=*")
const getDoctorsSearch = (Category) => axiosClobal.get(`/doctors?populate=*&filters[cartegory][Name][$contains]=${Category}`);
const getDoctorsDetails = (Id) => axiosClobal.get(`/doctors/${Id}?populate=*`)
const setAppiontment = (data) =>
  axiosClobal.post("/appointments", data)

const getMyBooking = (email) => axiosClobal.get(`/appointments?filters[Email][$eq]=${email}&populate=*`);
const DeleteBooking = (id) => axiosClobal.delete("/appointments/"+id)
export default {
    getCategory,getDoctors,getDoctorsSearch,getDoctorsDetails,setAppiontment,getMyBooking,DeleteBooking
 }
 
