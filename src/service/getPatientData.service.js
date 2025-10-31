import axiosJson from "./axiosJson";


export const getPatientData = () => {
  const apiEndPoint = "https://fedskillstest.coalitiontechnologies.workers.dev";
  const username = "coalition";
  const password = "skills-test";
  const basicAuth = "Basic " + btoa(`${username}:${password}`);

  return axiosJson.get(apiEndPoint, {
    headers: {
      Authorization: basicAuth,
    },
  });
};
