import { AxiosRequestConfig } from "axios";
import AxiosCommon from "./AxiosCommon";

export const getAllStatus = async (config: AxiosRequestConfig = {}) =>
  AxiosCommon.get("status", config);
