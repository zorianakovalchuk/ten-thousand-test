export const typeDefs = `
  enum QuestionType {
    TEXT
    MULTIPLE_CHOICE
    CHECKBOX
    DATE
  }

  type Question {
    id: ID!
    type: QuestionType!
    text: String!
    options: [String!]
  }

  type Form {
    id: ID!
    title: String!
    description: String
    questions: [Question!]!
    responseCount: Int!
    updatedAt: String!
  }

  type Answer {
    id: ID!
    questionId: ID!
    textValue: String
    selectedOptions: [String!]
  }

  type Response {
    id: ID!
    formId: ID!
    answers: [Answer!]!
  }

  input QuestionInput {
    id: ID
    type: QuestionType!
    text: String!
    options: [String!]
  }

  input AnswerInput {
    questionId: ID!
    textValue: String
    selectedOptions: [String!]
  }

  type Query {
    forms: [Form!]!
    form(id: ID!): Form
    responses(formId: ID!): [Response!]!
  }

  type Mutation {
    createForm(
      title: String!
      description: String
      questions: [QuestionInput!]
    ): Form!
    updateForm(
      id: ID!
      title: String!
      description: String
      questions: [QuestionInput!]
    ): Form!
    deleteForm(id: ID!): Boolean!
    submitResponse(formId: ID!, answers: [AnswerInput!]): Response!
  }
`;
