import axios from "axios";

import { Buffer } from "buffer";

const username = "ouedraogoaris@gmail.com";
const password = "2885351";
// ...
let authorization =
  "Basic " + new Buffer(username + ":" + password).toString("base64");

//var btoa = require('btoa');

//const token=`Basic ${btoa(''+':'+'')}`
//http://196.13.207.88/api/authenticate
const AXIOS_INSTANCE = axios.create({
  baseURL: 'http://192.168.10.201:8080/',
  //baseURL: "https://sig.rsu.gov.bf/",
  timeout: 180000,
  headers: { "X-Custom-Header": "foobar", "Content-Type": "application/json" },
});
//AXIOS_INSTANCE.defaults.headers.common.Authorization = authorization;
AXIOS_INSTANCE.interceptors.request.use(
  function (config) {
    // Do something before request is sent
    //config.headers.authorization = `Basic `+;
    return config;
  },
  function (error) {
    // Do something with request error
    return Promise.reject(error);
  }
);

// Add a response interceptor
axios.interceptors.response.use(
  function (response) {
    // Any status code that lie within the range of 2xx cause this function to trigger
    // Do something with response data
    return response;
  },
  function (error) {
    // Any status codes that falls outside the range of 2xx cause this function to trigger
    // Do something with response error
    const { response } = error;
    if (response && response.status === 401) {
      //action
    }
    return Promise.reject(error);
  }
);
export default AXIOS_INSTANCE;
