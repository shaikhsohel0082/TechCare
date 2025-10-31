import { useQuery } from "@tanstack/react-query";
import { getPatientData } from "../../service/getPatientData.service";

export const usePatientData = () => {
 return useQuery({
    queryKey: ["patient-data"],
    queryFn: async () => {
      const response = await getPatientData();
      return response.data;
    },
  });

};
