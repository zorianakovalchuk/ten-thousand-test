import type {
  GetFormQuery,
  GetFormQueryVariables,
  GetResponsesQueryVariables,
  DeleteFormMutationVariables,
  UpdateFormMutationVariables,
} from "./generated/graphql";
import { api as generatedApi } from "./generated/graphql";

export const graphqlApi = generatedApi.enhanceEndpoints({
  endpoints: {
    GetForms: {
      providesTags: () => [{ type: "Form" as const, id: "LIST" }],
    },
    GetForm: {
      providesTags: (
        _result: GetFormQuery | undefined,
        _err,
        arg: GetFormQueryVariables
      ) => [{ type: "Form" as const, id: arg.id }],
    },
    GetResponses: {
      providesTags: (
        _result: unknown,
        _err,
        arg: GetResponsesQueryVariables
      ) => [{ type: "Response" as const, id: arg.formId }],
    },
    CreateForm: {
      invalidatesTags: [{ type: "Form", id: "LIST" }],
    },
    UpdateForm: {
      invalidatesTags: (
        _result: unknown,
        _err,
        arg: UpdateFormMutationVariables
      ) => [
        { type: "Form", id: "LIST" },
        { type: "Form", id: arg.id },
      ],
    },
    DeleteForm: {
      invalidatesTags: (
        _result: unknown,
        _err,
        arg: DeleteFormMutationVariables
      ) => [
        { type: "Form", id: "LIST" },
        { type: "Form", id: arg.id },
        { type: "Response", id: arg.id },
      ],
    },
    SubmitResponse: {
      invalidatesTags: (_result, _err, arg) => [
        { type: "Response", id: arg.formId },
      ],
    },
  },
});

export const {
  useGetFormsQuery,
  useGetFormQuery,
  useGetResponsesQuery,
  useCreateFormMutation,
  useUpdateFormMutation,
  useDeleteFormMutation,
  useSubmitResponseMutation,
} = graphqlApi;
