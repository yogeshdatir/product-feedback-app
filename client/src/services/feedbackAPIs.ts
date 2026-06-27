import { AxiosRequestConfig } from "axios";
import {
  IFeedback,
  IFeedbackFormState,
  ICommentFormState,
  IReplyFormState,
} from "../utils/types";
import AxiosCommon from "./AxiosCommon";

export const getAllFeedbacks = async (config: AxiosRequestConfig = {}) =>
  AxiosCommon.get("feedbacks", config);

export const addFeedback = async (data: IFeedbackFormState) =>
  AxiosCommon.post("feedbacks", data);

export const getFeedback = async (
  id: IFeedback["id"],
  config: AxiosRequestConfig = {}
) => AxiosCommon.get(`feedbacks/${id}`, config);

export const updateFeedback = async (data: IFeedbackFormState) =>
  AxiosCommon.put("feedbacks", data);

export const deleteFeedback = async (id: IFeedback["id"]) =>
  AxiosCommon.delete("feedbacks", { data: { id } });

export const getCommentsForFeedback = async (
  feedbackId: IFeedback["id"],
  config: AxiosRequestConfig = {}
) => AxiosCommon.get(`comments/feedback/${feedbackId}`, config);

export const addCommentForFeedback = async (data: ICommentFormState) =>
  AxiosCommon.post("comments", data);

export const addReply = async (data: IReplyFormState) =>
  AxiosCommon.post("replies", data);
