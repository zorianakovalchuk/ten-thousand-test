import { useParams } from "react-router-dom";
import { downloadResponsesCsv } from "../lib/exportResponsesCsv";
import { useGetFormQuery, useGetResponsesQuery } from "../store/graphqlApi";

export function useFormResponsesPage() {
  const { id = "" } = useParams<{ id: string }>();

  const formQuery = useGetFormQuery({ id }, { skip: !id });
  const responsesQuery = useGetResponsesQuery({ formId: id }, { skip: !id });

  const form = formQuery.data?.form;
  const responses = responsesQuery.data?.responses;

  const qList = form?.questions ?? [];
  const total = responses?.length ?? 0;

  function exportCsv() {
    if (!form || !responses?.length) return;
    downloadResponsesCsv(form.title, qList, responses);
  }

  return {
    id,
    form,
    responses,
    formQuery,
    responsesQuery,
    qList,
    total,
    exportCsv,
  };
}
