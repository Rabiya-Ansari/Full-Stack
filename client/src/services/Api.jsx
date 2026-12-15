import axios from 'axios'

const myServer = import.meta.env.VITE_BASE_URL;

const api = axios.create({
  baseURL: myServer,
});

api.interceptors.request.use(
  function (config) {
    console.log(config);
    return config;
  },
  function (error) {
   
    return Promise.reject(error);
  }
);


instance.interceptors.response.use(
  function (response) {
    
    return response;
  },
  function (error) {
    return Promise.reject(error);
  }
);

export default api

