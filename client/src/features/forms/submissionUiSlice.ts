import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export type SubmissionUiState = {
  formId: string | null;
  status: "idle" | "success" | "error";
  message: string;
};

const initialState: SubmissionUiState = {
  formId: null,
  status: "idle",
  message: "",
};

export const submissionUiSlice = createSlice({
  name: "submissionUi",
  initialState,
  reducers: {
    resetSubmissionUi: () => initialState,
    setSubmissionResult(
      state,
      action: PayloadAction<{
        formId: string;
        status: "success" | "error";
        message: string;
      }>
    ) {
      state.formId = action.payload.formId;
      state.status = action.payload.status;
      state.message = action.payload.message;
    },
  },
});

export const { resetSubmissionUi, setSubmissionResult } =
  submissionUiSlice.actions;
