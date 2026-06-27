import { AxiosRequestConfig } from "axios";
import AxiosCommon from "./AxiosCommon";

export const getAllCategories = async (config: AxiosRequestConfig = {}) =>
  AxiosCommon.get("categories", config);
