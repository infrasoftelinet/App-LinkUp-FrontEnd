import axios from "axios";

type ServiceClientIpResponse = {
  error: null|string;
  ip: string;
}

const getClientIpService = async (): Promise<ServiceClientIpResponse> => {
  try {
    const response = await axios.get("https://api.ipify.org?format=json");
    return {
      error: null,
      ip: response.data.ip
    }
  } catch (error) {
    return {
      error: 'No se pudo optener la ip' + error,
      ip: "" 
    }
  }
};

export default getClientIpService